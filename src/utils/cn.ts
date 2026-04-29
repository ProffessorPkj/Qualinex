// Utility for className merging
export function cn(...args: any[]) {
  return args.filter(Boolean).join(" ");
}
