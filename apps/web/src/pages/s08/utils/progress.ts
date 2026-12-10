export const progress = (current: number, total: number): number => {
  if (!current || !total) return 0

  return ((current + 1) / total) * 100
}
