export const weddingInstant = Date.parse('2027-04-16T16:00:00-04:00');

export function getCountdown(now = Date.now(), targetInstant = weddingInstant) {
  const remaining = Math.max(0, targetInstant - now);
  const totalMinutes = Math.floor(remaining / 60_000);
  return {
    days: Math.floor(totalMinutes / 1_440),
    hours: Math.floor((totalMinutes % 1_440) / 60),
    minutes: totalMinutes % 60,
  };
}
