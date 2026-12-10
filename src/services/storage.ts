export type SubmissionType = 'survey' | 'early-bird' | 'influencer' | 'contact' | 'newsletter';

export interface StoredSubmission {
  id: string;
  type: SubmissionType;
  payload: Record<string, unknown>;
  createdAt: string;
}

const SUBMISSIONS_KEY = 'awm_submissions_v1';

export function saveSubmission(type: SubmissionType, payload: Record<string, unknown>): StoredSubmission {
  const entry: StoredSubmission = {
    id: `${type}-${Date.now()}`,
    type,
    payload,
    createdAt: new Date().toISOString(),
  };

  try {
    const existing = getSubmissions();
    localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify([entry, ...existing]));
  } catch {
    // ignore storage quota errors
  }

  return entry;
}

export function getSubmissions(): StoredSubmission[] {
  try {
    const raw = localStorage.getItem(SUBMISSIONS_KEY);
    return raw ? (JSON.parse(raw) as StoredSubmission[]) : [];
  } catch {
    return [];
  }
}
