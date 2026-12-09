import { dayKey } from './dates';

// SAMPLE DATA FOR ACTIVITY MAP
export function sampleActivity() {
  const days = {};
  const today = new Date();
  let seed = 7;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 364; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const weekend = d.getDay() % 6 === 0;
    days[dayKey(d)] = rand() < (weekend ? 0.55 : 0.25) ? 0 : Math.floor(rand() * (weekend ? 3 : 9)) + 1;
  }
  return days;
}
