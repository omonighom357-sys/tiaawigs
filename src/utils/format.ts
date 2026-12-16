export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}

export function calculateLengthAdjustedPrice(
  basePrice: number,
  defaultLength: number,
  selectedLength: number,
  selectedDensity: string,
  defaultDensity: string
): number {
  const lengthDiff = selectedLength - defaultLength;
  const lengthDelta = Math.round(lengthDiff / 2) * 4500;

  let densityDelta = 0;
  if (selectedDensity !== defaultDensity) {
    if (selectedDensity === '250%') densityDelta = 14000;
    else if (selectedDensity === '200%' && defaultDensity === '180%') densityDelta = 7000;
    else if (selectedDensity === '180%' && defaultDensity === '200%') densityDelta = -6000;
    else if (selectedDensity === '200%' && defaultDensity === '250%') densityDelta = -10000;
    else if (selectedDensity === '180%' && defaultDensity === '250%') densityDelta = -15000;
  }

  return Math.max(38000, basePrice + lengthDelta + densityDelta);
}

export function generateOrderNumber(): string {
  const num = Math.floor(1000 + Math.random() * 8999);
  return `TW-${num}`;
}
