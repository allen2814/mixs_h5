import { getPrizeDisplayCover } from '../constants/prize-display-covers';
import type { LotteryPrizeItem } from '../constants/prizes';
import { getPrizeDisplayTitle } from './prize-title';
import type { MyPrizeItem } from '../types/my-prize';
import type { AnniversaryLotteryPrizeUserData, AnniversaryLotteryPrizeUserItem } from '../types/lottery-prize-user-api';

const MOCK_DESC: Record<string, string> = {
  '1': '随机亲签，实物邮寄',
  '2': '3个周边，实物邮寄',
  '3': '苜蓿草奖励',
  '4': '金萝卜奖励',
  '5': '随机一套，实物邮寄',
  '6': '会员权益',
  '7': '超级会员权益',
  '8': '随机盲袋，实物邮寄',
  '9': '实体书，实物邮寄',
};

export function parseLotteryPrizeUserFromResponse(
  data: AnniversaryLotteryPrizeUserData | null | undefined,
): AnniversaryLotteryPrizeUserItem[] {
  if (!data) return [];
  if (Array.isArray(data)) return data;
  if (Array.isArray(data.list)) return data.list;
  if (Array.isArray(data.prizeList)) return data.prizeList;
  return [];
}

const findLocalPrize = (item: AnniversaryLotteryPrizeUserItem, pool: LotteryPrizeItem[]): LotteryPrizeItem | undefined => {
  const prizeId = Number(item.prizeId ?? item.id);
  if (Number.isFinite(prizeId)) {
    const byApiId = pool.find((p) => p.prizeId === prizeId);
    if (byApiId) return byApiId;
  }

  const name = String(item.name ?? item.title ?? item.shortName ?? '');
  if (name) {
    return pool.find((p) => p.label === name || name.includes(p.label) || p.label.includes(name));
  }

  return undefined;
};

const pad2 = (n: number) => String(n).padStart(2, '0');

const formatDateTime = (d: Date): string => {
  if (Number.isNaN(d.getTime())) return '';
  return `${d.getFullYear()}/${pad2(d.getMonth() + 1)}/${pad2(d.getDate())} ${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(
    d.getSeconds(),
  )}`;
};

const formatWonAt = (raw: unknown): string => {
  if (raw == null || raw === '') return '';
  if (typeof raw === 'number') {
    const ms = raw > 1e12 ? raw : raw * 1000;
    return formatDateTime(new Date(ms));
  }
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    const parsed = new Date(trimmed.includes('-') ? trimmed.replace(/-/g, '/') : trimmed);
    if (!Number.isNaN(parsed.getTime())) {
      return formatDateTime(parsed);
    }
    return trimmed;
  }
  return String(raw);
};

/** 我的奖品：文案用接口，封面用本地配置 */
export function mapLotteryPrizeUserToList(
  data: AnniversaryLotteryPrizeUserData | null | undefined,
  pool: LotteryPrizeItem[],
): MyPrizeItem[] {
  return parseLotteryPrizeUserFromResponse(data).map((item, index) => {
    const local = findLocalPrize(item, pool);
    const localId = local?.id ?? String((index % 9) + 1);
    const label = String(item.shortName ?? item.name ?? item.title ?? local?.label ?? '奖品');
    const prizeLike = local ?? { id: localId, label, image: '', imageWidth: 0, imageHeight: 0 };

    return {
      id: String(item.id ?? item.prizeId ?? `${index}-${localId}`),
      title: /\*/.test(label) ? label : getPrizeDisplayTitle(prizeLike),
      desc: String(item.desc ?? item.remark ?? item.description ?? MOCK_DESC[localId] ?? '实物邮寄'),
      wonAt: formatWonAt(item.wonAt ?? item.createTime ?? item.time ?? item.getTime),
      cover: getPrizeDisplayCover(localId),
    };
  });
}
