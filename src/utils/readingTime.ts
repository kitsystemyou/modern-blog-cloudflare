import getReadingTime from 'reading-time';

export function calculateReadingTime(content: string): string {
  if (!content) return '1 min read';
  const stats = getReadingTime(content);
  const minutes = Math.ceil(stats.minutes);
  return `${minutes} min read`;
}
