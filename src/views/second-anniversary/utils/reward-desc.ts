import type { LevelRewardDesc } from '../types';

/** 将接口 rewardDesc 拆成高亮【】与后缀，供弹层样式复用 */
export function parseRewardDesc(rewardDesc: string): LevelRewardDesc {
  const text = rewardDesc.replace(/^解锁/, '');
  const match = text.match(/^【[^】]+】/);
  if (match) {
    return {
      highlight: match[0],
      suffix: text.slice(match[0].length),
    };
  }
  return { highlight: text, suffix: '' };
}
