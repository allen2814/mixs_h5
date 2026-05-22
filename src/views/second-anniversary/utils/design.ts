export const DESIGN_WIDTH = 375;

export const pxToVw = (px: number) => `${(px / DESIGN_WIDTH) * 100}vw`;

export const getTodayDateKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
};
