export function formatPrice(num: number): string {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

export function parseDuration(duration: string): number {
  const hours = duration.match(/(\d+)\s*s\./);
  const mins = duration.match(/(\d+)\s*d\./);
  return (hours ? parseInt(hours[1], 10) * 60 : 0) + (mins ? parseInt(mins[1], 10) : 0);
}