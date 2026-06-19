export function vibrate(pattern: number | number[] = 60) {
  navigator.vibrate?.(pattern)
}
