export function calculatePosition(
  startMinutes: number,
  dayStartMinutes: number = 480,
  pixelsPerMinute: number = 2,
): number {
  return (startMinutes - dayStartMinutes) * pixelsPerMinute;
}

export function calculateWidth(
  durationMinutes: number,
  pixelsPerMinute: number = 2,
): number {
  return durationMinutes * pixelsPerMinute;
}
