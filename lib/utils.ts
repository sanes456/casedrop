export function generateId(): string {
  return Math.random().toString(36).substring(2, 11);
}

export function formatGold(amount: number): string {
  return amount.toLocaleString('en-US');
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function randomFloat(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

export function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function getTodayDateString(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function isYesterday(dateStr: string): boolean {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const ys = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;
  return dateStr === ys;
}

export function isToday(dateStr: string): boolean {
  return dateStr === getTodayDateString();
}

export function rarityName(id: number): string {
  const names = ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary', 'Mythic'];
  return names[id] || 'Common';
}

export function rarityColor(id: number): string {
  const colors = ['#8f9bb3', '#3dc724', '#4b7bec', '#a55eea', '#f7b731', '#eb3b5a'];
  return colors[id] || '#8f9bb3';
}

export function rarityGlow(id: number): string {
  const glows = ['#8f9bb340', '#3dc72440', '#4b7bec40', '#a55eea40', '#f7b73140', '#eb3b5a40'];
  return glows[id] || '#8f9bb340';
}

export function rarityWeight(id: number): number {
  const weights = [50, 25, 15, 7, 2.5, 0.5];
  return weights[id] || 50;
}
