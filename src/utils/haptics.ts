export function tapFeedback(duration = 8): void {
  try {
    navigator.vibrate?.(duration);
  } catch {
    return;
  }
}
