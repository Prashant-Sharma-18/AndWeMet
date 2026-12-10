import { UserSession } from '../context/AppContext';
import { ChatMessage, MatchDecision } from '../data/matches';
import { getSubmissions, saveSubmission, StoredSubmission, SubmissionType } from './storage';

async function requestJson<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error((data as { error?: string }).error || `Request failed (${res.status})`);
  }
  return data as T;
}

export async function apiGetMe(): Promise<UserSession | null> {
  try {
    const data = await requestJson<{ user: UserSession }>('/api/auth/me');
    return data.user;
  } catch {
    return null;
  }
}

export async function apiLogout(): Promise<void> {
  try {
    await requestJson('/api/auth/logout', { method: 'POST' });
  } catch {
    // Graceful offline fallback
  }
}

export async function apiDemoLogin(role: 'member' | 'admin'): Promise<UserSession> {
  try {
    const data = await requestJson<{ user: UserSession }>('/api/auth/demo-login', {
      method: 'POST',
      body: JSON.stringify({ role }),
    });
    return data.user;
  } catch {
    return role === 'admin'
      ? {
          firstName: 'Admin',
          lastName: 'KV',
          email: 'admin@KindredVow.com',
          role: 'admin',
        }
      : {
          firstName: 'Demo',
          lastName: 'Member',
          email: 'demo@KindredVow.com',
          role: 'member',
        };
  }
}

export async function apiSignup(payload: {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  gender: string;
  mobile: string;
}): Promise<UserSession> {
  try {
    const data = await requestJson<{ user: UserSession }>('/api/auth/signup', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    return data.user;
  } catch (err) {
    // Only fall back to local session if network/server is unreachable
    if (err instanceof TypeError || (err instanceof Error && err.message.includes('Failed to fetch'))) {
      return {
        firstName: payload.firstName,
        lastName: payload.lastName,
        email: payload.email,
        gender: payload.gender,
      };
    }
    throw err;
  }
}

export async function apiLogin(payload: {
  email: string;
  password: string;
}): Promise<UserSession> {
  try {
    const data = await requestJson<{ user: UserSession }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    return data.user;
  } catch (err) {
    if (err instanceof TypeError || (err instanceof Error && err.message.includes('Failed to fetch'))) {
      const nameGuess = payload.email.split('@')[0];
      const formattedName = nameGuess.charAt(0).toUpperCase() + nameGuess.slice(1);
      return {
        firstName: formattedName,
        lastName: '',
        email: payload.email,
      };
    }
    throw err;
  }
}

export async function apiResetPassword(mobile: string, newPassword: string): Promise<void> {
  try {
    await requestJson('/api/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({ mobile, newPassword }),
    });
  } catch {
    // Graceful offline fallback
  }
}

export async function apiSaveSubmission(
  type: SubmissionType,
  payload: Record<string, unknown>,
): Promise<StoredSubmission> {
  const localEntry = saveSubmission(type, payload);
  try {
    const data = await requestJson<{ submission: StoredSubmission }>('/api/submissions', {
      method: 'POST',
      body: JSON.stringify({ type, payload }),
    });
    return data.submission;
  } catch {
    return localEntry;
  }
}

export async function apiGetSubmissions(): Promise<StoredSubmission[]> {
  try {
    const data = await requestJson<{ submissions: StoredSubmission[] }>('/api/submissions');
    return data.submissions;
  } catch {
    return getSubmissions();
  }
}

export async function apiGetPortalState(): Promise<{
  decisions: Record<string, MatchDecision>;
  chats: Record<string, ChatMessage[]>;
} | null> {
  try {
    return await requestJson<{
      decisions: Record<string, MatchDecision>;
      chats: Record<string, ChatMessage[]>;
    }>('/api/portal');
  } catch {
    return null;
  }
}

export async function apiSaveDecision(matchId: string, decision: MatchDecision): Promise<void> {
  try {
    await requestJson(`/api/matches/${matchId}/decision`, {
      method: 'POST',
      body: JSON.stringify({ decision }),
    });
  } catch {
    // Graceful offline fallback
  }
}

export async function apiSendChatMessage(
  matchId: string,
  text: string,
): Promise<ChatMessage | null> {
  try {
    const data = await requestJson<{ message: ChatMessage }>(`/api/messages/${matchId}`, {
      method: 'POST',
      body: JSON.stringify({ text }),
    });
    return data.message;
  } catch {
    return null;
  }
}

export async function apiSubmitVerification(payload: {
  email: string;
  idType: string;
  idNumber: string;
}): Promise<void> {
  try {
    await requestJson('/api/verification', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  } catch {
    // Graceful offline fallback
  }
}

export async function apiCheckoutPackage(payload: {
  email: string;
  planId: string;
  planName: string;
  billingCycle: 'monthly' | 'annual';
  amount: number;
}): Promise<{ id: string; planName: string }> {
  try {
    const data = await requestJson<{ order: { id: string; planName: string } }>(
      '/api/packages/checkout',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
    );
    return data.order;
  } catch {
    return { id: `ord-${Date.now()}`, planName: payload.planName };
  }
}

export async function apiReportMatch(
  matchId: string,
  matchName: string,
  reason: string,
): Promise<void> {
  try {
    await requestJson(`/api/matches/${matchId}/report`, {
      method: 'POST',
      body: JSON.stringify({ matchName, reason }),
    });
  } catch {
    // Graceful offline fallback
  }
}

export async function apiSavePreferences(payload: {
  email: string;
  blurPhotos: boolean;
  confidentialMode: boolean;
  coreValues: string;
  dealBreakers: string;
}): Promise<void> {
  try {
    await requestJson('/api/preferences', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  } catch {
    // Graceful offline fallback
  }
}

export interface InfluencerReferralStats {
  code: string;
  clicks: number;
  signups: number;
  verified: number;
  earningsInr: number;
  history: Array<{
    id: string;
    name: string;
    status: string;
    rewardInr: number;
    date: string;
  }>;
}

const DEFAULT_REFERRALS: InfluencerReferralStats = {
  code: 'KV-PARTNER26',
  clicks: 48,
  signups: 14,
  verified: 9,
  earningsInr: 4500,
  history: [
    { id: 'ref-1', name: 'Rohan M.', status: 'Verified', rewardInr: 500, date: '2026-12-02' },
    { id: 'ref-2', name: 'Kavita S.', status: 'Verified', rewardInr: 500, date: '2026-12-05' },
    { id: 'ref-3', name: 'Vikram D.', status: 'Pending KYC', rewardInr: 0, date: '2026-12-08' },
  ],
};

export async function apiGetInfluencerStats(): Promise<InfluencerReferralStats> {
  try {
    const data = await requestJson<{ referrals: InfluencerReferralStats }>('/api/influencer/stats');
    return data.referrals;
  } catch {
    return DEFAULT_REFERRALS;
  }
}

export async function apiCreateReferralInvite(
  friendName: string,
): Promise<InfluencerReferralStats> {
  try {
    const data = await requestJson<{ referrals: InfluencerReferralStats }>('/api/influencer/refer', {
      method: 'POST',
      body: JSON.stringify({ friendName }),
    });
    return data.referrals;
  } catch {
    return {
      ...DEFAULT_REFERRALS,
      clicks: DEFAULT_REFERRALS.clicks + 1,
      history: [
        {
          id: `ref-${Date.now()}`,
          name: friendName,
          status: 'Invited',
          rewardInr: 0,
          date: new Date().toISOString().slice(0, 10),
        },
        ...DEFAULT_REFERRALS.history,
      ],
    };
  }
}

export interface AdminOverview {
  usersCount: number;
  submissions: StoredSubmission[];
  verifications: Record<
    string,
    { status: string; idType: string; lastFour: string; submittedAt?: string }
  >;
  reports: Array<{
    id: string;
    matchId: string;
    matchName: string;
    reason: string;
    status: string;
    createdAt: string;
  }>;
  orders: Array<{
    id: string;
    email: string;
    planName: string;
    billingCycle: string;
    amount: number;
  }>;
}

export async function apiGetAdminOverview(): Promise<AdminOverview> {
  try {
    return await requestJson<AdminOverview>('/api/admin/overview');
  } catch {
    return {
      usersCount: 1,
      submissions: getSubmissions(),
      verifications: {
        'demo@KindredVow.com': {
          status: 'pending',
          idType: 'Aadhaar / National ID',
          lastFour: '4829',
        },
      },
      reports: [],
      orders: [],
    };
  }
}

export async function apiUpdateVerificationStatus(
  email: string,
  status: 'verified' | 'rejected' | 'pending',
): Promise<AdminOverview['verifications']> {
  try {
    const data = await requestJson<{ verifications: AdminOverview['verifications'] }>(
      `/api/admin/verifications/${encodeURIComponent(email)}`,
      {
        method: 'POST',
        body: JSON.stringify({ status }),
      },
    );
    return data.verifications;
  } catch {
    return {
      [email]: { status, idType: 'National ID', lastFour: '4829' },
    };
  }
}
