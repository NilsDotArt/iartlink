import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { currentCalls, twoWeeksLater, type ExhibitionCall } from './exhibition-calls';

const call = (id: string, starts_at: string, submission_deadline: string, is_published = true): ExhibitionCall => ({ id, name: id, starts_at, submission_deadline, is_published, image_path: '', description: '', created_at: '2026-10-16T00:00:00Z' });
describe('Exhibition calls', () => {
  it('shows the current call before the later figurative call regardless of input order', () => {
    const calls = [call('figurative', '2026-12-15T00:00:00Z', '2026-12-14T23:59:59Z'), call('abstract', '2026-12-01T00:00:00Z', '2026-11-30T23:59:59Z')];
    expect(currentCalls(calls, Date.parse('2026-10-16T21:31:00Z')).map((c) => c.id)).toEqual(['abstract', 'figurative']);
  });
  it('schedules the next exhibition exactly two weeks later', () => {
    expect(twoWeeksLater('2026-12-01T00:00:00Z')).toBe('2026-12-15T00:00:00.000Z');
  });
  it('seeds the figurative exhibition two weeks after abstraction', () => {
    const sql = readFileSync('drizzle/migrations/0009_juried_exhibition_calls.sql', 'utf8');
    const starts = [...sql.matchAll(/'2026-12-(01|15)T00:00:00Z'/g)].map((match) => Date.parse(match[0].slice(1, -1)));
    expect(starts).toHaveLength(2);
    expect((starts[1] ?? 0) - (starts[0] ?? 0)).toBe(14 * 86400000);
  });
  it('hides drafts and expired calls', () => {
    expect(currentCalls([call('draft', '2026-12-15', '2026-12-14', false), call('closed', '2026-10-01', '2026-09-30')], Date.parse('2026-10-16'))).toEqual([]);
  });
});