import { onBeforeUnmount, ref } from 'vue';

export const LOTTERY_SPIN_PRIZE_COUNT = 9;
export const LOTTERY_SPIN_MIN_ROUNDS = 2;

/** 奖品序号 1–9 → 下标 0–8 */
export const prizeNoToIndex = (prizeNo: number): number => {
  const n = Math.round(prizeNo);
  if (n >= 1 && n <= LOTTERY_SPIN_PRIZE_COUNT) return n - 1;
  return 0;
};

/** 从 startIndex 起横向递推，至少 minRounds 圈，最后停在 targetIndex */
export const buildSpinHighlightSequence = (targetIndex: number, startIndex = 0, minRounds = LOTTERY_SPIN_MIN_ROUNDS): number[] => {
  const n = LOTTERY_SPIN_PRIZE_COUNT;
  const start = ((startIndex % n) + n) % n;
  const safeTarget = ((targetIndex % n) + n) % n;
  const minStepCount = minRounds * n;
  let lastStep = minStepCount;

  while ((start + lastStep) % n !== safeTarget) {
    lastStep += 1;
  }

  const sequence: number[] = [];
  for (let i = 0; i <= lastStep; i++) {
    sequence.push((start + i) % n);
  }
  return sequence;
};

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export const calcSpinDurationMs = (stepCount: number) => Math.min(5200, Math.max(3000, 2600 + stepCount * 72));

export const useLotterySpin = () => {
  const activeIndex = ref(-1);
  const isSpinning = ref(false);

  let rafId = 0;
  let runId = 0;

  const cancelSpin = () => {
    runId += 1;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    isSpinning.value = false;
  };

  const runSpin = (targetIndex: number) => {
    cancelSpin();
    const currentRunId = ++runId;
    const startIndex = activeIndex.value >= 0 ? activeIndex.value : 0;
    const sequence = buildSpinHighlightSequence(targetIndex, startIndex);
    const durationMs = calcSpinDurationMs(sequence.length);
    const finalIndex = sequence[sequence.length - 1];

    return new Promise<void>((resolve) => {
      isSpinning.value = true;
      activeIndex.value = startIndex;
      const startAt = performance.now();

      const tick = (now: number) => {
        if (currentRunId !== runId) return;

        const elapsed = now - startAt;
        const progress = Math.min(elapsed / durationMs, 1);
        const eased = easeOutCubic(progress);
        const seqIndex = Math.min(sequence.length - 1, Math.floor(eased * sequence.length));

        activeIndex.value = sequence[seqIndex];

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
          return;
        }

        activeIndex.value = finalIndex;
        rafId = 0;
        isSpinning.value = false;
        resolve();
      };

      rafId = requestAnimationFrame(tick);
    });
  };

  const resetHighlight = () => {
    activeIndex.value = -1;
  };

  onBeforeUnmount(cancelSpin);

  return {
    activeIndex,
    isSpinning,
    runSpin,
    cancelSpin,
    resetHighlight,
  };
};
