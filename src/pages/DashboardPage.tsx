import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flag,
  Heart,
  ImagePlus,
  Layers,
  LayoutGrid,
  MessageCircle,
  Mic,
  MicOff,
  Pause,
  PhoneOff,
  Play,
  Send,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Video,
  VideoOff,
  Volume2,
  X,
  ClipboardList,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  CURATED_MATCHES,
  INITIAL_CHATS,
  ChatMessage,
  MatchDecision,
  MatchProfile,
} from '../data/matches';
import { StoredSubmission } from '../services/storage';
import {
  apiDemoLogin,
  apiGetPortalState,
  apiGetSubmissions,
  apiReportMatch,
  apiSaveDecision,
  apiSavePreferences,
  apiSendChatMessage,
  apiSubmitVerification,
} from '../services/api';

type DashboardTab = 'matches' | 'messages' | 'verification' | 'activity';

export const DashboardPage: React.FC = () => {
  const { user, loginUser, showToast, addNotification } = useApp();

  const [activeTab, setActiveTab] = useState<DashboardTab>('matches');
  const [cityFilter, setCityFilter] = useState('All');
  const [genderFilter, setGenderFilter] = useState('All');
  const [maritalFilter, setMaritalFilter] = useState('All');
  const [ageBandFilter, setAgeBandFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleLimit, setVisibleLimit] = useState(12);
  const [viewMode, setViewMode] = useState<'list' | 'deck'>('list');
  const [deckIndex, setDeckIndex] = useState(0);
  const [playingVoiceId, setPlayingVoiceId] = useState<string | null>(null);
  const [decisions, setDecisions] = useState<Record<string, MatchDecision>>({
    m1: 'interested',
  });
  const [chats, setChats] = useState<Record<string, ChatMessage[]>>(INITIAL_CHATS);
  const [selectedMatchId, setSelectedMatchId] = useState<string>('m1');
  const [draftMessage, setDraftMessage] = useState('');

  // Profile & Verification state
  const [verificationStatus, setVerificationStatus] = useState<'unverified' | 'pending' | 'verified'>('unverified');
  const [idType, setIdType] = useState('Aadhaar / National ID');
  const [idNumber, setIdNumber] = useState('');
  const [profileCity, setProfileCity] = useState('Bengaluru');
  const [profileBio, setProfileBio] = useState(
    'Independent professional looking for a sincere, respectful companion.',
  );
  const [blurPhotos, setBlurPhotos] = useState(false);
  const [confidentialMode, setConfidentialMode] = useState(false);
  const [coreValues, setCoreValues] = useState('Honesty, financial transparency, emotional maturity');
  const [dealBreakers, setDealBreakers] = useState('Dishonesty, lack of communication');
  const [blockedIds, setBlockedIds] = useState<string[]>([]);
  const [submissions, setSubmissions] = useState<StoredSubmission[]>([]);
  const [galleryState, setGalleryState] = useState<{ match: MatchProfile; index: number } | null>(
    null,
  );
  const [myPhotos, setMyPhotos] = useState<string[]>(['/img/profile-aarav.jpg', '/img/blog-coffee.jpg']);
  const [videoCallMatch, setVideoCallMatch] = useState<MatchProfile | null>(null);
  const [callSeconds, setCallSeconds] = useState(0);
  const [micMuted, setMicMuted] = useState(false);
  const [camOff, setCamOff] = useState(false);

  // Date Planner & Safety Check-In state
  const [dateModalOpen, setDateModalOpen] = useState(false);
  const [dateWhen, setDateWhen] = useState('');
  const [dateTime, setDateTime] = useState('17:30');
  const [dateMode, setDateMode] = useState('Coffee Meetup');
  const [dateVenue, setDateVenue] = useState('');
  const [safetyModalOpen, setSafetyModalOpen] = useState(false);
  const [trustedName, setTrustedName] = useState('');
  const [trustedPhone, setTrustedPhone] = useState('');
  const [activeCheckIn, setActiveCheckIn] = useState<{
    contact: string;
    phone: string;
  } | null>(null);

  // Compatibility Quiz, Voice Recorder, Advisor Booking & Touch Swipe state
  const [quizOpen, setQuizOpen] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState({
    weekend: 'Quiet café & reading',
    communication: 'Direct & calm',
    relocation: 'Open to major metros',
  });
  const [myVoiceRecorded, setMyVoiceRecorded] = useState(false);
  const [recordingVoice, setRecordingVoice] = useState(false);
  const [advisorModalOpen, setAdvisorModalOpen] = useState(false);
  const [advisorDate, setAdvisorDate] = useState('');
  const [advisorSlot, setAdvisorSlot] = useState('11:00 AM IST');
  const [bookedAdvisor, setBookedAdvisor] = useState<string | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setGalleryState(null);
      setVideoCallMatch(null);
      setQuizOpen(false);
      setAdvisorModalOpen(false);
      setDateModalOpen(false);
      setSafetyModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!videoCallMatch) {
      setCallSeconds(0);
      return;
    }
    const timer = setInterval(() => setCallSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [videoCallMatch]);

  useEffect(() => {
    if (!user) return;
    let active = true;
    try {
      const savedKyc = localStorage.getItem(`kv_verification_${user.email}`);
      if (savedKyc === 'verified' || savedKyc === 'pending' || savedKyc === 'unverified') {
        setVerificationStatus(savedKyc);
      }
    } catch {
      // ignore storage errors
    }
    apiGetSubmissions().then((list) => {
      if (active) setSubmissions(list);
    });
    apiGetPortalState().then((state) => {
      if (!active || !state) return;
      if (state.decisions) setDecisions(state.decisions);
      if (state.chats) setChats(state.chats);
    });
    return () => {
      active = false;
    };
  }, [user]);

  if (!user) {
    return (
      <section className="pd-80">
        <div className="container center" style={{ maxWidth: 560 }}>
          <ShieldCheck size={52} color="#7a1e3a" style={{ marginBottom: 14 }} />
          <h2 className="c-darkpink">Member Matchmaking Portal</h2>
          <p style={{ color: '#555', marginBottom: 24 }}>
            Sign in or create an account to view curated matches aged 30–55, complete mandatory
            verification, and start conversations.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
            <Link to="/login" className="btn-awm btn-awm-primary">
              Login
            </Link>
            <Link to="/signup" className="btn-awm btn-awm-darkpink">
              Create Account
            </Link>
            <button
              type="button"
              className="btn-awm"
              style={{ borderColor: '#7a1e3a', color: '#7a1e3a' }}
              onClick={async () => {
                const session = await apiDemoLogin('member');
                loginUser(session);
                showToast('Signed in as Demo Member.', 'info');
              }}
            >
              Try Demo Member
            </button>
          </div>
        </div>
      </section>
    );
  }

  const completenessChecks = [
    Boolean(profileBio.trim()),
    Boolean(coreValues.trim()),
    myPhotos.length >= 2,
    verificationStatus === 'verified',
    myVoiceRecorded,
    quizCompleted,
  ];
  const completenessPct = Math.round(
    (completenessChecks.filter(Boolean).length / completenessChecks.length) * 100,
  );

  const cities = ['All', ...Array.from(new Set(CURATED_MATCHES.map((m) => m.city)))];
  const maritalOptions = ['All', ...Array.from(new Set(CURATED_MATCHES.map((m) => m.maritalStatus)))];
  const normalizedSearch = searchQuery.trim().toLowerCase();
  const visibleMatches = CURATED_MATCHES.filter((m) => {
    if (blockedIds.includes(m.id)) return false;
    if (genderFilter !== 'All' && m.gender !== genderFilter) return false;
    if (cityFilter !== 'All' && m.city !== cityFilter) return false;
    if (maritalFilter !== 'All' && m.maritalStatus !== maritalFilter) return false;
    if (ageBandFilter === '30-39' && (m.age < 30 || m.age > 39)) return false;
    if (ageBandFilter === '40-55' && (m.age < 40 || m.age > 55)) return false;
    if (
      normalizedSearch &&
      !m.name.toLowerCase().includes(normalizedSearch) &&
      !m.city.toLowerCase().includes(normalizedSearch) &&
      !m.profession.toLowerCase().includes(normalizedSearch)
    ) {
      return false;
    }
    return true;
  });

  const paginatedMatches = visibleMatches.slice(0, visibleLimit);
  const deckMatches = visibleMatches;
  const currentDeckMatch = deckMatches[deckIndex % Math.max(1, deckMatches.length)];

  const handleReport = async (id: string, name: string) => {
    setBlockedIds((prev) => [...prev, id]);
    setDecisions((prev) => ({ ...prev, [id]: 'passed' }));
    await apiReportMatch(id, name, 'Blocked and reported from Member Portal');
    showToast(`${name} has been blocked and reported to our safety team.`, 'info');
  };

  const interestedMatches = CURATED_MATCHES.filter(
    (m) => !blockedIds.includes(m.id) && (decisions[m.id] ?? 'pending') === 'interested',
  );

  const activeChatMatchId = interestedMatches.some((m) => m.id === selectedMatchId)
    ? selectedMatchId
    : interestedMatches[0]?.id ?? '';

  const handleDecision = (id: string, decision: MatchDecision, name: string) => {
    setDecisions((prev) => ({ ...prev, [id]: decision }));
    void apiSaveDecision(id, decision);
    if (decision === 'interested') {
      if (!selectedMatchId) setSelectedMatchId(id);
      addNotification('Interest Sent', `You expressed interest in ${name}.`, '/dashboard');
      showToast(`Interest sent to ${name}! You can now message them.`, 'success');
    } else if (decision === 'passed') {
      showToast(`Skipped ${name}.`, 'info');
    }
  };

  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draftMessage.trim();
    if (!trimmed || !activeChatMatchId) return;
    const saved = await apiSendChatMessage(activeChatMatchId, trimmed);
    const msg: ChatMessage = saved ?? {
      id: `msg-${Date.now()}`,
      sender: 'me',
      text: trimmed,
      timestamp: 'Just now',
    };
    setChats((prev) => ({
      ...prev,
      [activeChatMatchId]: [...(prev[activeChatMatchId] ?? []), msg],
    }));
    setDraftMessage('');
  };

  const handleVerifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (idNumber.trim().length < 4) {
      showToast('Please enter at least the last 4 characters of your ID.', 'error');
      return;
    }
    await apiSubmitVerification({
      email: user.email,
      idType,
      idNumber: idNumber.trim(),
    });
    setVerificationStatus('verified');
    try {
      localStorage.setItem(`kv_verification_${user.email}`, 'verified');
    } catch {
      // ignore storage errors
    }
    addNotification('KYC Verified', 'Your government ID verification is now approved.', '/dashboard');
    showToast('Verification submitted and approved for your profile!', 'success');
  };

  return (
    <>
      <section className="awm-page-hero awm-page-hero--about" style={{ minHeight: 200 }}>
        <div className="container">
          <h1>Welcome, {user.firstName}</h1>
          <p>
            Manage your curated 30–55 introductions, messages, and mandatory profile verification.
          </p>
        </div>
      </section>

      <section className="pd-50">
        <div className="container">
          {/* Profile Completeness & Quick Actions Bar */}
          <div
            style={{
              background: '#fff',
              border: '1px solid #e7ddd6',
              borderRadius: 12,
              padding: '16px 20px',
              marginBottom: 22,
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 16,
              boxShadow: '0 6px 20px rgba(33, 20, 25, 0.04)',
            }}
          >
            <div style={{ flex: '1 1 260px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 13,
                  fontWeight: 700,
                  marginBottom: 6,
                }}
              >
                <span style={{ color: '#7a1e3a' }}>Profile Completeness</span>
                <span>{completenessPct}%</span>
              </div>
              <div className="survey-progress-track" style={{ marginBottom: 4 }}>
                <div className="survey-progress-bar" style={{ width: `${completenessPct}%` }} />
              </div>
              <div style={{ fontSize: 12, color: '#5e5256' }}>
                {completenessPct === 100
                  ? 'Your profile is 100% complete for top-tier introductions.'
                  : 'Complete the Compatibility Quiz, Voice Intro, and KYC to unlock 100%.'}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn-awm"
                style={{
                  padding: '8px 14px',
                  fontSize: 13,
                  borderColor: '#e7ddd6',
                  color: '#7a1e3a',
                }}
                onClick={() => setQuizOpen(true)}
              >
                <Sparkles size={15} /> {quizCompleted ? 'Quiz Completed ✓' : 'Compatibility Quiz'}
              </button>
              <button
                type="button"
                className="btn-awm btn-awm-darkpink"
                style={{ padding: '8px 14px', fontSize: 13 }}
                onClick={() => setAdvisorModalOpen(true)}
              >
                <Calendar size={15} /> {bookedAdvisor ? 'Advisor Booked ✓' : 'Book Advisor'}
              </button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 10,
              borderBottom: '2px solid #eee',
              paddingBottom: 14,
              marginBottom: 28,
            }}
          >
            {[
              { id: 'matches', label: 'Curated Matches', icon: Heart },
              { id: 'messages', label: `Messages (${interestedMatches.length})`, icon: MessageCircle },
              { id: 'verification', label: 'Profile & Verification', icon: UserCheck },
              { id: 'activity', label: `Saved Activity (${submissions.length})`, icon: ClipboardList },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as DashboardTab)}
                  className="btn-awm"
                  style={{
                    padding: '9px 16px',
                    fontSize: 14,
                    background: active ? '#7a1e3a' : '#fff',
                    color: active ? '#fff' : '#333',
                    borderColor: active ? '#7a1e3a' : '#ddd',
                  }}
                >
                  <Icon size={16} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab 1: Curated Matches */}
          {activeTab === 'matches' && (
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 12,
                  marginBottom: 22,
                }}
              >
                <div>
                  <h2 className="c-darkpink" style={{ margin: 0 }}>
                    Recommended for You
                  </h2>
                  <p style={{ margin: '4px 0 0', fontSize: 13, color: '#5e5256' }}>
                    Showing {viewMode === 'deck' ? (deckMatches.length ? 1 : 0) : paginatedMatches.length}{' '}
                    of {visibleMatches.length} verified profiles
                  </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <input
                    type="search"
                    aria-label="Search profiles"
                    className="awm-input"
                    placeholder="Search name, city, profession..."
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setVisibleLimit(12);
                      setDeckIndex(0);
                    }}
                    style={{ width: 210 }}
                  />
                  <div
                    style={{
                      display: 'inline-flex',
                      border: '1px solid #e2e2e2',
                      borderRadius: 6,
                      overflow: 'hidden',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setViewMode('list')}
                      style={{
                        border: 'none',
                        padding: '7px 12px',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                        fontSize: 13,
                        fontWeight: 600,
                        background: viewMode === 'list' ? '#7a1e3a' : '#fff',
                        color: viewMode === 'list' ? '#fff' : '#444',
                      }}
                    >
                      <LayoutGrid size={14} /> List
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDeckIndex(0);
                        setViewMode('deck');
                      }}
                      style={{
                        border: 'none',
                        padding: '7px 12px',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                        fontSize: 13,
                        fontWeight: 600,
                        background: viewMode === 'deck' ? '#7a1e3a' : '#fff',
                        color: viewMode === 'deck' ? '#fff' : '#444',
                      }}
                    >
                      <Layers size={14} /> Deck
                    </button>
                  </div>

                  <select
                    aria-label="Filter by gender"
                    className="awm-select"
                    style={{ width: 'auto' }}
                    value={genderFilter}
                    onChange={(e) => {
                      setGenderFilter(e.target.value);
                      setVisibleLimit(12);
                      setDeckIndex(0);
                    }}
                  >
                    <option value="All">Women &amp; Men</option>
                    <option value="Woman">Women</option>
                    <option value="Man">Men</option>
                  </select>

                  <select
                    id="city-filter"
                    aria-label="Filter by city"
                    className="awm-select"
                    style={{ width: 'auto' }}
                    value={cityFilter}
                    onChange={(e) => {
                      setCityFilter(e.target.value);
                      setVisibleLimit(12);
                      setDeckIndex(0);
                    }}
                  >
                    {cities.map((c) => (
                      <option key={c} value={c}>
                        {c === 'All' ? 'All Cities' : c}
                      </option>
                    ))}
                  </select>

                  <select
                    aria-label="Filter by marital status"
                    className="awm-select"
                    style={{ width: 'auto' }}
                    value={maritalFilter}
                    onChange={(e) => {
                      setMaritalFilter(e.target.value);
                      setVisibleLimit(12);
                      setDeckIndex(0);
                    }}
                  >
                    {maritalOptions.map((m) => (
                      <option key={m} value={m}>
                        {m === 'All' ? 'All Statuses' : m}
                      </option>
                    ))}
                  </select>

                  <select
                    aria-label="Filter by age band"
                    className="awm-select"
                    style={{ width: 'auto' }}
                    value={ageBandFilter}
                    onChange={(e) => {
                      setAgeBandFilter(e.target.value);
                      setVisibleLimit(12);
                      setDeckIndex(0);
                    }}
                  >
                    <option value="All">Ages 30–55</option>
                    <option value="30-39">Ages 30–39</option>
                    <option value="40-55">Ages 40–55</option>
                  </select>
                </div>
              </div>

              <div
                className={viewMode === 'deck' ? '' : 'grid-2'}
                style={
                  viewMode === 'deck'
                    ? { maxWidth: 480, margin: '0 auto' }
                    : { alignItems: 'stretch' }
                }
                onTouchStart={(e) => {
                  if (viewMode === 'deck') setTouchStartX(e.touches[0].clientX);
                }}
                onTouchEnd={(e) => {
                  if (viewMode !== 'deck' || touchStartX === null || !currentDeckMatch) return;
                  const diff = e.changedTouches[0].clientX - touchStartX;
                  setTouchStartX(null);
                  if (diff > 60) {
                    handleDecision(currentDeckMatch.id, 'interested', currentDeckMatch.name);
                    setDeckIndex((i) => i + 1);
                  } else if (diff < -60) {
                    handleDecision(currentDeckMatch.id, 'passed', currentDeckMatch.name);
                    setDeckIndex((i) => i + 1);
                  }
                }}
              >
                {visibleMatches.length === 0 ? (
                  <div
                    className="center"
                    style={{
                      gridColumn: '1 / -1',
                      padding: '44px 20px',
                      background: '#fff',
                      border: '1px solid #e7ddd6',
                      borderRadius: 12,
                    }}
                  >
                    <h3 className="c-darkpink">No matches fit these filters</h3>
                    <p style={{ color: '#5e5256', marginBottom: 18 }}>
                      Try broadening your city, marital status, or age band selection.
                    </p>
                    <button
                      type="button"
                      className="btn-awm btn-awm-primary"
                      onClick={() => {
                        setCityFilter('All');
                        setGenderFilter('All');
                        setMaritalFilter('All');
                        setAgeBandFilter('All');
                        setSearchQuery('');
                        setVisibleLimit(12);
                        setDeckIndex(0);
                      }}
                    >
                      Reset Filters
                    </button>
                  </div>
                ) : (
                  (viewMode === 'deck'
                    ? currentDeckMatch
                      ? [currentDeckMatch]
                      : []
                    : paginatedMatches
                  ).map((match) => {
                  const status = decisions[match.id] ?? 'pending';
                  return (
                    <div
                      key={match.id}
                      style={{
                        border: '1px solid #e5e5e5',
                        borderRadius: 10,
                        padding: 22,
                        background: '#fff',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 14,
                        boxShadow: '0 6px 18px rgba(0,0,0,0.04)',
                      }}
                    >
                      <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                        <button
                          type="button"
                          onClick={() => setGalleryState({ match, index: 0 })}
                          title={`View ${match.photos.length} photos`}
                          aria-label={`View ${match.photos.length} photos of ${match.name}`}
                          style={{
                            background: 'none',
                            border: 'none',
                            padding: 0,
                            cursor: 'pointer',
                            position: 'relative',
                          }}
                        >
                          <img
                            src={match.image}
                            alt={match.name}
                            style={{
                              width: 72,
                              height: 72,
                              borderRadius: '50%',
                              objectFit: 'cover',
                              border: '2px solid #c59b5f',
                              filter:
                                blurPhotos && status !== 'interested' ? 'blur(5px)' : 'none',
                              transition: 'filter 0.2s ease',
                            }}
                          />
                          <span
                            style={{
                              position: 'absolute',
                              bottom: -2,
                              right: -4,
                              background: '#7a1e3a',
                              color: '#fff',
                              fontSize: 10,
                              fontWeight: 700,
                              padding: '2px 5px',
                              borderRadius: 999,
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 2,
                            }}
                          >
                            <Camera size={10} /> {match.photos.length}
                          </span>
                        </button>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <h3 style={{ margin: 0, fontSize: 20 }}>
                              {match.name}, {match.age}
                            </h3>
                            {match.verified && (
                              <span
                                title="Background Verified"
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: 4,
                                  fontSize: 11,
                                  fontWeight: 700,
                                  color: '#1b7f4b',
                                  background: '#e7f6ee',
                                  padding: '2px 8px',
                                  borderRadius: 999,
                                }}
                              >
                                <CheckCircle2 size={12} /> Verified
                              </span>
                            )}
                          </div>
                          <p style={{ margin: '4px 0 0', fontSize: 14, color: '#666' }}>
                            {match.profession} &bull; {match.city} &bull; {match.maritalStatus}
                          </p>
                        </div>
                        <div
                          style={{
                            textAlign: 'center',
                            background: '#f7f0ec',
                            padding: '8px 12px',
                            borderRadius: 8,
                          }}
                        >
                          <div style={{ fontSize: 18, fontWeight: 700, color: '#7a1e3a' }}>
                            {Math.min(99, match.compatibility + (quizCompleted ? 3 : 0))}%
                          </div>
                          <div style={{ fontSize: 11, color: '#777' }}>Match</div>
                        </div>
                      </div>

                      <p style={{ margin: 0, fontSize: 15, color: '#444' }}>{match.bio}</p>

                      {/* Voice Intro Prompt */}
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 10,
                          background: '#fafafa',
                          border: '1px solid #eee',
                          borderRadius: 8,
                          padding: '8px 12px',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
                          <Volume2 size={16} color="#7a1e3a" />
                          <div>
                            <div style={{ fontWeight: 700, color: '#333' }}>
                              {match.voicePrompt.question}
                            </div>
                            <div style={{ color: '#777' }}>
                              0:{match.voicePrompt.durationSec} voice intro
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          aria-label={
                            playingVoiceId === match.id
                              ? `Pause voice intro for ${match.name}`
                              : `Play voice intro for ${match.name}`
                          }
                          onClick={() =>
                            setPlayingVoiceId((prev) => (prev === match.id ? null : match.id))
                          }
                          style={{
                            width: 34,
                            height: 34,
                            borderRadius: '50%',
                            border: 'none',
                            background: '#7a1e3a',
                            color: '#fff',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            flexShrink: 0,
                          }}
                        >
                          {playingVoiceId === match.id ? <Pause size={14} /> : <Play size={14} />}
                        </button>
                      </div>

                      <div
                        style={{
                          background: '#f9f3ef',
                          borderLeft: '3px solid #c59b5f',
                          padding: '8px 12px',
                          borderRadius: 4,
                          fontSize: 12,
                        }}
                      >
                        <strong
                          style={{
                            color: '#7a1e3a',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 4,
                            marginBottom: 4,
                          }}
                        >
                          <Sparkles size={12} /> Why You Matched:
                        </strong>
                        <div style={{ color: '#555' }}>
                          {match.matchReasons.join(' • ')}
                        </div>
                      </div>

                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {match.interests.map((tag) => (
                          <span
                            key={tag}
                            style={{
                              fontSize: 12,
                              background: '#f5f5f5',
                              padding: '4px 10px',
                              borderRadius: 999,
                              color: '#555',
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div style={{ display: 'flex', gap: 10, marginTop: 'auto' }}>
                        {status === 'interested' ? (
                          <>
                            <button
                              type="button"
                              className="btn-awm btn-awm-darkpink"
                              style={{ flex: 1 }}
                              onClick={() => {
                                setSelectedMatchId(match.id);
                                setActiveTab('messages');
                              }}
                            >
                              <MessageCircle size={16} /> Message {match.name.split(' ')[0]}
                            </button>
                            <button
                              type="button"
                              className="btn-awm"
                              title="Block & Report"
                              aria-label={`Block and report ${match.name}`}
                              style={{
                                borderColor: '#e5c8c0',
                                color: '#b3264c',
                                padding: '10px 12px',
                              }}
                              onClick={() => handleReport(match.id, match.name)}
                            >
                              <Flag size={15} />
                            </button>
                          </>
                        ) : status === 'passed' ? (
                          <button
                            type="button"
                            className="btn-awm"
                            style={{ flex: 1, borderColor: '#ccc', color: '#666' }}
                            onClick={() => handleDecision(match.id, 'pending', match.name)}
                          >
                            Undo Skip
                          </button>
                        ) : (
                          <>
                            <button
                              type="button"
                              className="btn-awm btn-awm-primary"
                              style={{ flex: 1 }}
                              onClick={() => handleDecision(match.id, 'interested', match.name)}
                            >
                              <Heart size={16} /> Express Interest
                            </button>
                            <button
                              type="button"
                              className="btn-awm"
                              style={{ borderColor: '#ddd', color: '#666' }}
                              onClick={() => handleDecision(match.id, 'passed', match.name)}
                            >
                              <X size={16} /> Pass
                            </button>
                            <button
                              type="button"
                              className="btn-awm"
                              title="Block & Report"
                              aria-label={`Block and report ${match.name}`}
                              style={{ borderColor: '#e5c8c0', color: '#b3264c', padding: '10px 12px' }}
                              onClick={() => handleReport(match.id, match.name)}
                            >
                              <Flag size={15} />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })
                )}
              </div>
              {viewMode === 'list' && visibleLimit < visibleMatches.length && (
                <div className="center" style={{ marginTop: 28 }}>
                  <button
                    type="button"
                    className="btn-awm btn-awm-primary"
                    onClick={() => setVisibleLimit((n) => n + 12)}
                  >
                    Load More Profiles ({visibleMatches.length - visibleLimit} remaining)
                  </button>
                </div>
              )}
              {viewMode === 'deck' && deckMatches.length > 1 && (
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: 14,
                    marginTop: 18,
                  }}
                >
                  <button
                    type="button"
                    className="btn-awm"
                    style={{ borderColor: '#ddd', color: '#333' }}
                    onClick={() =>
                      setDeckIndex((i) => (i - 1 + deckMatches.length) % deckMatches.length)
                    }
                  >
                    <ChevronLeft size={16} /> Prev Card
                  </button>
                  <span style={{ fontSize: 13, fontWeight: 700, color: '#7a1e3a' }}>
                    {(deckIndex % deckMatches.length) + 1} / {deckMatches.length}
                  </span>
                  <button
                    type="button"
                    className="btn-awm btn-awm-primary"
                    onClick={() => setDeckIndex((i) => (i + 1) % deckMatches.length)}
                  >
                    Next Card <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Tab 2: Messages */}
          {activeTab === 'messages' && (
            <div className="grid-2" style={{ gridTemplateColumns: '0.8fr 1.2fr', alignItems: 'start' }}>
              <div style={{ border: '1px solid #e5e5e5', borderRadius: 8, overflow: 'hidden' }}>
                <div style={{ padding: 14, background: '#f7f0ec', fontWeight: 700, color: '#7a1e3a' }}>
                  Interested Connections
                </div>
                {interestedMatches.length === 0 ? (
                  <p style={{ padding: 16, color: '#666', margin: 0 }}>
                    Express interest in a match to start a conversation.
                  </p>
                ) : (
                  interestedMatches.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setSelectedMatchId(m.id)}
                      style={{
                        width: '100%',
                        padding: 14,
                        border: 'none',
                        borderBottom: '1px solid #f0f0f0',
                        background: activeChatMatchId === m.id ? '#f7f0ec' : '#fff',
                        textAlign: 'left',
                        cursor: 'pointer',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 700 }}>{m.name}</div>
                        <div style={{ fontSize: 12, color: '#777' }}>{m.city}</div>
                      </div>
                      <span style={{ fontSize: 12, color: '#7a1e3a', fontWeight: 700 }}>
                        {m.compatibility}%
                      </span>
                    </button>
                  ))
                )}
              </div>

              <div
                style={{
                  border: '1px solid #e5e5e5',
                  borderRadius: 8,
                  padding: 18,
                  minHeight: 380,
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {(() => {
                  const activeMatch = interestedMatches.find((m) => m.id === activeChatMatchId);
                  return activeMatch ? (
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        paddingBottom: 12,
                        marginBottom: 12,
                        borderBottom: '1px solid #f0f0f0',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <img
                          src={activeMatch.image}
                          alt={activeMatch.name}
                          style={{ width: 38, height: 38, borderRadius: '50%', objectFit: 'cover' }}
                        />
                        <div>
                          <div style={{ fontWeight: 700 }}>{activeMatch.name}</div>
                          <div style={{ fontSize: 12, color: '#1b7f4b' }}>Online • Verified</div>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        <button
                          type="button"
                          className="btn-awm"
                          style={{
                            padding: '7px 12px',
                            fontSize: 12,
                            borderColor: '#e2cfc5',
                            color: '#7a1e3a',
                          }}
                          onClick={() => setDateModalOpen(true)}
                        >
                          <Calendar size={14} /> Suggest Date
                        </button>
                        <button
                          type="button"
                          className="btn-awm"
                          style={{
                            padding: '7px 12px',
                            fontSize: 12,
                            borderColor: '#e2cfc5',
                            color: '#b3264c',
                          }}
                          onClick={() => setSafetyModalOpen(true)}
                        >
                          <ShieldAlert size={14} /> Safety Check-In
                        </button>
                        <button
                          type="button"
                          className="btn-awm btn-awm-primary"
                          style={{ padding: '7px 14px', fontSize: 13 }}
                          onClick={() => {
                            setMicMuted(false);
                            setCamOff(false);
                            setVideoCallMatch(activeMatch);
                          }}
                        >
                          <Video size={15} /> Video Intro Call
                        </button>
                      </div>
                    </div>
                  ) : null;
                })()}

                {activeCheckIn && (
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 10,
                      background: '#e7f6ee',
                      border: '1px solid #b8e3ca',
                      borderRadius: 6,
                      padding: '8px 12px',
                      marginBottom: 12,
                      fontSize: 12,
                      color: '#1b7f4b',
                    }}
                  >
                    <span>
                      Safety Check-In active with <strong>{activeCheckIn.contact}</strong> (
                      {activeCheckIn.phone})
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveCheckIn(null);
                        showToast('Marked as Safe! Check-in closed.', 'success');
                      }}
                      style={{
                        border: 'none',
                        background: '#1b7f4b',
                        color: '#fff',
                        padding: '5px 10px',
                        borderRadius: 4,
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      I&apos;m Safe ✓
                    </button>
                  </div>
                )}

                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 12 }}>
                  {(chats[activeChatMatchId] ?? []).length === 0 ? (
                    <p style={{ color: '#777', margin: 'auto' }}>
                      Say hello to start your conversation!
                    </p>
                  ) : (
                    (chats[activeChatMatchId] ?? []).map((msg) => (
                      <div
                        key={msg.id}
                        style={{
                          alignSelf: msg.sender === 'me' ? 'flex-end' : 'flex-start',
                          background: msg.sender === 'me' ? '#7a1e3a' : '#f3f3f3',
                          color: msg.sender === 'me' ? '#fff' : '#333',
                          padding: '10px 14px',
                          borderRadius: 10,
                          maxWidth: '78%',
                          fontSize: 14,
                        }}
                      >
                        <div>{msg.text}</div>
                        <div style={{ fontSize: 10, opacity: 0.75, marginTop: 4 }}>
                          {msg.timestamp} {msg.sender === 'me' ? '• ✓✓ Read' : ''}
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
                  {[
                    'What does a great weekend look like for you?',
                    'Coffee or evening walk for a first meet?',
                  ].map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => setDraftMessage(prompt)}
                      style={{
                        fontSize: 11,
                        padding: '5px 10px',
                        borderRadius: 999,
                        border: '1px solid #e2cfc5',
                        background: '#f7f0ec',
                        color: '#7a1e3a',
                        cursor: 'pointer',
                      }}
                    >
                      {prompt}
                    </button>
                  ))}
                </div>

                <form onSubmit={handleSendChat} style={{ display: 'flex', gap: 8 }}>
                  <input
                    type="text"
                    className="awm-input"
                    placeholder="Write a respectful message..."
                    value={draftMessage}
                    onChange={(e) => setDraftMessage(e.target.value)}
                  />
                  <button type="submit" className="btn-awm btn-awm-primary">
                    <Send size={16} />
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* Tab 3: Profile & Verification */}
          {activeTab === 'verification' && (
            <div className="grid-2" style={{ alignItems: 'start' }}>
              <div style={{ border: '1px solid #e5e5e5', borderRadius: 8, padding: 24 }}>
                <h3 className="c-darkpink">Your Profile Details</h3>
                <div className="awm-form-group">
                  <label>Name</label>
                  <input
                    type="text"
                    className="awm-input"
                    value={`${user.firstName} ${user.lastName}`.trim()}
                    disabled
                  />
                </div>
                <div className="awm-form-group">
                  <label>City</label>
                  <input
                    type="text"
                    className="awm-input"
                    value={profileCity}
                    onChange={(e) => setProfileCity(e.target.value)}
                  />
                </div>
                <div className="awm-form-group">
                  <label>About You</label>
                  <textarea
                    rows={3}
                    className="awm-textarea"
                    value={profileBio}
                    onChange={(e) => setProfileBio(e.target.value)}
                  />
                </div>
                <div className="awm-form-group">
                  <label>Core Relationship Values</label>
                  <input
                    type="text"
                    className="awm-input"
                    value={coreValues}
                    onChange={(e) => setCoreValues(e.target.value)}
                  />
                </div>
                <div className="awm-form-group">
                  <label>Deal-Breakers</label>
                  <input
                    type="text"
                    className="awm-input"
                    value={dealBreakers}
                    onChange={(e) => setDealBreakers(e.target.value)}
                  />
                </div>
                <div style={{ display: 'grid', gap: 8, marginBottom: 16, fontSize: 14 }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={blurPhotos}
                      onChange={(e) => setBlurPhotos(e.target.checked)}
                    />
                    Blur profile photos until mutual interest
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={confidentialMode}
                      onChange={(e) => setConfidentialMode(e.target.checked)}
                    />
                    Enable Confidential Off-Directory Mode
                  </label>
                </div>
                <div className="awm-form-group">
                  <label>My Voice Intro Prompt</label>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 10,
                      padding: '10px 14px',
                      border: '1px solid #e7ddd6',
                      borderRadius: 8,
                      background: '#fcf9f6',
                    }}
                  >
                    <span style={{ fontSize: 13, color: '#5e5256' }}>
                      {myVoiceRecorded
                        ? '15s Voice Intro saved ✓'
                        : recordingVoice
                          ? 'Recording your voice prompt...'
                          : 'Record a 15s intro to boost replies'}
                    </span>
                    <button
                      type="button"
                      className="btn-awm btn-awm-primary"
                      style={{ padding: '6px 14px', fontSize: 12 }}
                      onClick={() => {
                        if (recordingVoice) {
                          setRecordingVoice(false);
                          setMyVoiceRecorded(true);
                          addNotification(
                            'Voice Intro Saved',
                            'Your 15-second voice intro is now live on your profile.',
                            '/dashboard',
                          );
                          showToast('Voice Intro recorded and saved!', 'success');
                        } else {
                          setRecordingVoice(true);
                        }
                      }}
                    >
                      <Mic size={14} />
                      {recordingVoice ? 'Stop & Save' : myVoiceRecorded ? 'Re-record' : 'Record'}
                    </button>
                  </div>
                </div>

                <div className="awm-form-group">
                  <label>My Photo Gallery ({myPhotos.length} photos)</label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 10 }}>
                    {myPhotos.map((src, idx) => (
                      <div key={idx} style={{ position: 'relative' }}>
                        <img
                          src={src}
                          alt={`My profile ${idx + 1}`}
                          style={{
                            width: 68,
                            height: 68,
                            borderRadius: 8,
                            objectFit: 'cover',
                            border: '1px solid #ddd',
                          }}
                        />
                        {myPhotos.length > 1 && (
                          <button
                            type="button"
                            aria-label={`Remove photo ${idx + 1}`}
                            onClick={() =>
                              setMyPhotos((prev) => prev.filter((_, i) => i !== idx))
                            }
                            style={{
                              position: 'absolute',
                              top: -6,
                              right: -6,
                              width: 20,
                              height: 20,
                              borderRadius: '50%',
                              border: 'none',
                              background: '#7a1e3a',
                              color: '#fff',
                              fontSize: 11,
                              cursor: 'pointer',
                            }}
                          >
                            ×
                          </button>
                        )}
                      </div>
                    ))}
                    <label
                      style={{
                        width: 68,
                        height: 68,
                        borderRadius: 8,
                        border: '2px dashed #c59b5f',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#7a1e3a',
                        fontSize: 11,
                        cursor: 'pointer',
                      }}
                    >
                      <ImagePlus size={18} />
                      <span>Add</span>
                      <input
                        type="file"
                        accept="image/*"
                        style={{ display: 'none' }}
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          const reader = new FileReader();
                          reader.onload = () => {
                            if (typeof reader.result === 'string') {
                              setMyPhotos((prev) => [...prev, reader.result as string]);
                              showToast('Photo added to your gallery!', 'success');
                            }
                          };
                          reader.readAsDataURL(file);
                        }}
                      />
                    </label>
                  </div>
                </div>
                <button
                  type="button"
                  className="btn-awm btn-awm-primary"
                  onClick={async () => {
                    await apiSavePreferences({
                      email: user.email,
                      blurPhotos,
                      confidentialMode,
                      coreValues,
                      dealBreakers,
                    });
                    showToast('Profile & privacy preferences saved!', 'success');
                  }}
                >
                  Save Profile &amp; Privacy
                </button>
              </div>

              <div className="awm-form-panel">
                <h3 style={{ marginBottom: 8 }}>Mandatory Background Verification</h3>
                <p style={{ fontSize: 14, opacity: 0.9 }}>
                  Status:{' '}
                  <strong>
                    {verificationStatus === 'verified'
                      ? 'Verified ✓'
                      : verificationStatus === 'pending'
                        ? 'Pending Review'
                        : 'Action Required'}
                  </strong>
                </p>
                {verificationStatus === 'verified' ? (
                  <p style={{ fontSize: 14 }}>
                    Your identity verification is complete. Your profile now carries the Verified
                    badge for higher trust.
                  </p>
                ) : (
                  <form onSubmit={handleVerifySubmit}>
                    <div className="awm-form-group">
                      <label>Government ID Type</label>
                      <select
                        className="awm-select"
                        value={idType}
                        onChange={(e) => setIdType(e.target.value)}
                      >
                        <option value="Aadhaar / National ID">Aadhaar / National ID</option>
                        <option value="Passport">Passport</option>
                        <option value="Driver License">Driver&apos;s License</option>
                      </select>
                    </div>
                    <div className="awm-form-group">
                      <label>ID Reference (Last 4–6 digits)</label>
                      <input
                        type="text"
                        className="awm-input"
                        placeholder="e.g., 4829"
                        value={idNumber}
                        onChange={(e) => setIdNumber(e.target.value)}
                      />
                    </div>
                    <button
                      type="submit"
                      className="btn-awm"
                      style={{ width: '100%', background: '#fff', color: '#7a1e3a' }}
                    >
                      Submit for Verification
                    </button>
                  </form>
                )}
              </div>
            </div>
          )}

          {/* Tab 4: Saved Activity */}
          {activeTab === 'activity' && (
            <div>
              <h2 className="c-darkpink" style={{ marginBottom: 16 }}>
                Your Saved Submissions
              </h2>
              {submissions.length === 0 ? (
                <p style={{ color: '#666' }}>
                  No saved submissions yet. Any Survey, Early-Bird, Influencer, Contact, or
                  Newsletter form you submit will appear here.
                </p>
              ) : (
                <div style={{ display: 'grid', gap: 12 }}>
                  {submissions.map((sub) => (
                    <div
                      key={sub.id}
                      style={{
                        border: '1px solid #e5e5e5',
                        borderRadius: 8,
                        padding: 16,
                        background: '#fff',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          marginBottom: 6,
                        }}
                      >
                        <strong style={{ textTransform: 'uppercase', color: '#7a1e3a', fontSize: 13 }}>
                          {sub.type}
                        </strong>
                        <span style={{ fontSize: 12, color: '#777' }}>
                          {new Date(sub.createdAt).toLocaleString()}
                        </span>
                      </div>
                      <pre
                        style={{
                          margin: 0,
                          fontSize: 12,
                          color: '#444',
                          whiteSpace: 'pre-wrap',
                        }}
                      >
                        {JSON.stringify(sub.payload, null, 2)}
                      </pre>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Multi-Photo Gallery Lightbox */}
      {galleryState && (
        <div
          className="awm-modal-backdrop"
          onClick={() => setGalleryState(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="awm-modal"
            style={{ maxWidth: 560, padding: 24, textAlign: 'center' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="awm-modal-close"
              onClick={() => setGalleryState(null)}
              aria-label="Close gallery"
            >
              <X size={18} />
            </button>
            <h3 className="c-darkpink" style={{ marginBottom: 12 }}>
              {galleryState.match.name}&apos;s Photos ({galleryState.index + 1}/
              {galleryState.match.photos.length})
            </h3>
            <img
              src={galleryState.match.photos[galleryState.index]}
              alt={`${galleryState.match.name} photo ${galleryState.index + 1}`}
              style={{
                width: '100%',
                maxHeight: 360,
                objectFit: 'cover',
                borderRadius: 8,
                marginBottom: 14,
              }}
            />
            <div style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
              <button
                type="button"
                className="btn-awm"
                style={{ borderColor: '#ddd', color: '#333' }}
                aria-label="Previous photo"
                onClick={() =>
                  setGalleryState((prev) =>
                    prev
                      ? {
                          ...prev,
                          index:
                            (prev.index - 1 + prev.match.photos.length) %
                            prev.match.photos.length,
                        }
                      : null,
                  )
                }
              >
                <ChevronLeft size={18} /> Prev
              </button>
              <button
                type="button"
                className="btn-awm btn-awm-primary"
                aria-label="Next photo"
                onClick={() =>
                  setGalleryState((prev) =>
                    prev
                      ? { ...prev, index: (prev.index + 1) % prev.match.photos.length }
                      : null,
                  )
                }
              >
                Next <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Compatibility Quiz Modal */}
      {quizOpen && (
        <div
          className="awm-modal-backdrop"
          onClick={() => setQuizOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="awm-modal awm-modal--narrow"
            style={{ padding: 26 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="awm-modal-close"
              onClick={() => setQuizOpen(false)}
              aria-label="Close compatibility quiz"
            >
              <X size={18} />
            </button>
            <h3 className="c-darkpink" style={{ marginBottom: 8 }}>
              Values &amp; Lifestyle Quiz
            </h3>
            <p style={{ fontSize: 13, color: '#5e5256', marginBottom: 16 }}>
              Refine your preferences to sharpen match compatibility scores.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setQuizCompleted(true);
                setQuizOpen(false);
                addNotification(
                  'Compatibility Scores Updated',
                  'Your match rankings now reflect your quiz preferences.',
                  '/dashboard',
                );
                showToast('Compatibility Quiz saved! Match scores updated.', 'success');
              }}
            >
              <div className="awm-form-group">
                <label htmlFor="quiz-weekend">Ideal Weekend Pace</label>
                <select
                  id="quiz-weekend"
                  className="awm-select"
                  value={quizAnswers.weekend}
                  onChange={(e) => setQuizAnswers((p) => ({ ...p, weekend: e.target.value }))}
                >
                  <option value="Quiet café & reading">Quiet café &amp; reading</option>
                  <option value="Outdoor trek & active mornings">Outdoor trek &amp; active mornings</option>
                  <option value="Hosting friends & family dinners">Hosting friends &amp; family dinners</option>
                </select>
              </div>
              <div className="awm-form-group">
                <label htmlFor="quiz-comm">Conflict &amp; Communication Style</label>
                <select
                  id="quiz-comm"
                  className="awm-select"
                  value={quizAnswers.communication}
                  onChange={(e) =>
                    setQuizAnswers((p) => ({ ...p, communication: e.target.value }))
                  }
                >
                  <option value="Direct & calm">Direct &amp; calm conversation</option>
                  <option value="Reflective">Need a little space, then talk it through</option>
                </select>
              </div>
              <div className="awm-form-group">
                <label htmlFor="quiz-relocate">Relocation Flexibility</label>
                <select
                  id="quiz-relocate"
                  className="awm-select"
                  value={quizAnswers.relocation}
                  onChange={(e) => setQuizAnswers((p) => ({ ...p, relocation: e.target.value }))}
                >
                  <option value="Open to major metros">Open to major Indian metros</option>
                  <option value="Open globally">Open globally / NRI</option>
                  <option value="Prefer current city">Prefer staying in my current city</option>
                </select>
              </div>
              <button type="submit" className="btn-awm btn-awm-primary" style={{ width: '100%' }}>
                Save Quiz &amp; Recalculate Matches
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Concierge Advisor Booking Modal */}
      {advisorModalOpen && (
        <div
          className="awm-modal-backdrop"
          onClick={() => setAdvisorModalOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="awm-modal awm-modal--narrow"
            style={{ padding: 26 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="awm-modal-close"
              onClick={() => setAdvisorModalOpen(false)}
              aria-label="Close advisor booking"
            >
              <X size={18} />
            </button>
            <h3 className="c-darkpink" style={{ marginBottom: 8 }}>
              Book Concierge Advisor
            </h3>
            <p style={{ fontSize: 13, color: '#5e5256', marginBottom: 16 }}>
              Schedule a 1-on-1 video consultation with <strong>Dr. Meenakshi Iyer</strong>.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!advisorDate) {
                  showToast('Please select a consultation date.', 'error');
                  return;
                }
                const slot = `${advisorDate} at ${advisorSlot}`;
                setBookedAdvisor(slot);
                setAdvisorModalOpen(false);
                addNotification(
                  'Advisor Consultation Booked',
                  `Confirmed 1-on-1 session for ${slot}.`,
                  '/dashboard',
                );
                showToast(`Advisor session booked for ${slot}!`, 'success');
              }}
            >
              <div className="awm-form-group">
                <label htmlFor="advisor-date">Preferred Date</label>
                <input
                  id="advisor-date"
                  type="date"
                  className="awm-input"
                  value={advisorDate}
                  onChange={(e) => setAdvisorDate(e.target.value)}
                />
              </div>
              <div className="awm-form-group">
                <label htmlFor="advisor-slot">Time Slot</label>
                <select
                  id="advisor-slot"
                  className="awm-select"
                  value={advisorSlot}
                  onChange={(e) => setAdvisorSlot(e.target.value)}
                >
                  <option value="11:00 AM IST">11:00 AM IST</option>
                  <option value="03:00 PM IST">03:00 PM IST</option>
                  <option value="06:30 PM IST">06:30 PM IST</option>
                </select>
              </div>
              <button type="submit" className="btn-awm btn-awm-primary" style={{ width: '100%' }}>
                Confirm Consultation
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Date Invite Modal */}
      {dateModalOpen && (
        <div
          className="awm-modal-backdrop"
          onClick={() => setDateModalOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="awm-modal awm-modal--narrow"
            style={{ padding: 26 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="awm-modal-close"
              onClick={() => setDateModalOpen(false)}
              aria-label="Close date invite"
            >
              <X size={18} />
            </button>
            <h3 className="c-darkpink" style={{ marginBottom: 12 }}>
              Suggest a Date
            </h3>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!dateWhen) {
                  showToast('Please pick a date.', 'error');
                  return;
                }
                const summary = `📅 Date Invite (${dateMode}): ${dateWhen} at ${dateTime}${dateVenue ? ` — ${dateVenue}` : ''}`;
                const saved = await apiSendChatMessage(activeChatMatchId, summary);
                const msg: ChatMessage = saved ?? {
                  id: `msg-${Date.now()}`,
                  sender: 'me',
                  text: summary,
                  timestamp: 'Just now',
                };
                setChats((prev) => ({
                  ...prev,
                  [activeChatMatchId]: [...(prev[activeChatMatchId] ?? []), msg],
                }));
                setDateModalOpen(false);
                setDateVenue('');
                showToast('Date invitation sent in chat!', 'success');
              }}
            >
              <div className="awm-form-group">
                <label htmlFor="date-mode">Meetup Format</label>
                <select
                  id="date-mode"
                  className="awm-select"
                  value={dateMode}
                  onChange={(e) => setDateMode(e.target.value)}
                >
                  <option value="Coffee Meetup">Coffee Meetup (Public Café)</option>
                  <option value="Video Date">In-App Video Date</option>
                  <option value="Evening Walk">Evening Park Walk</option>
                </select>
              </div>
              <div className="awm-form-group">
                <label htmlFor="date-when">Date</label>
                <input
                  id="date-when"
                  type="date"
                  className="awm-input"
                  value={dateWhen}
                  onChange={(e) => setDateWhen(e.target.value)}
                />
              </div>
              <div className="awm-form-group">
                <label htmlFor="date-time">Time</label>
                <input
                  id="date-time"
                  type="time"
                  className="awm-input"
                  value={dateTime}
                  onChange={(e) => setDateTime(e.target.value)}
                />
              </div>
              <div className="awm-form-group">
                <label htmlFor="date-venue">Suggested Café / Note</label>
                <input
                  id="date-venue"
                  type="text"
                  className="awm-input"
                  placeholder="e.g., Third Wave Coffee, Indiranagar"
                  value={dateVenue}
                  onChange={(e) => setDateVenue(e.target.value)}
                />
              </div>
              <button type="submit" className="btn-awm btn-awm-primary" style={{ width: '100%' }}>
                Send Date Invite
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Safety Check-In Modal */}
      {safetyModalOpen && (
        <div
          className="awm-modal-backdrop"
          onClick={() => setSafetyModalOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="awm-modal awm-modal--narrow"
            style={{ padding: 26 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="awm-modal-close"
              onClick={() => setSafetyModalOpen(false)}
              aria-label="Close safety check-in"
            >
              <X size={18} />
            </button>
            <h3 className="c-darkpink" style={{ marginBottom: 8 }}>
              Trusted Contact Check-In
            </h3>
            <p style={{ fontSize: 13, color: '#666', marginBottom: 14 }}>
              Log a trusted friend or family member before meeting in person. Tap &ldquo;I&apos;m
              Safe&rdquo; once you are back.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!trustedName.trim() || !/^\d{10}$/.test(trustedPhone.trim())) {
                  showToast('Enter contact name and 10-digit phone number.', 'error');
                  return;
                }
                setActiveCheckIn({ contact: trustedName.trim(), phone: trustedPhone.trim() });
                setSafetyModalOpen(false);
                showToast('Safety Check-In activated!', 'success');
              }}
            >
              <div className="awm-form-group">
                <label htmlFor="trusted-name">Trusted Contact Name</label>
                <input
                  id="trusted-name"
                  type="text"
                  className="awm-input"
                  placeholder="e.g., Sister / Best Friend"
                  value={trustedName}
                  onChange={(e) => setTrustedName(e.target.value)}
                />
              </div>
              <div className="awm-form-group">
                <label htmlFor="trusted-phone">10-Digit Mobile Number</label>
                <input
                  id="trusted-phone"
                  type="tel"
                  className="awm-input"
                  placeholder="9876543210"
                  value={trustedPhone}
                  onChange={(e) => setTrustedPhone(e.target.value)}
                />
              </div>
              <button type="submit" className="btn-awm btn-awm-darkpink" style={{ width: '100%' }}>
                Activate Safety Check-In
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Video Intro Call Modal */}
      {videoCallMatch && (
        <div
          className="awm-modal-backdrop"
          onClick={() => setVideoCallMatch(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="awm-modal awm-modal--narrow"
            style={{ background: '#1e161b', color: '#fff', padding: 28, textAlign: 'center' }}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={videoCallMatch.image}
              alt={videoCallMatch.name}
              style={{
                width: 112,
                height: 112,
                borderRadius: '50%',
                objectFit: 'cover',
                border: '3px solid #c59b5f',
                marginBottom: 14,
              }}
            />
            <h3 style={{ marginBottom: 4 }}>{videoCallMatch.name}</h3>
            <p style={{ color: '#c59b5f', fontSize: 13, marginBottom: 22 }}>
              Private Audio/Video Intro &bull; {String(Math.floor(callSeconds / 60)).padStart(2, '0')}:
              {String(callSeconds % 60).padStart(2, '0')}
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 14 }}>
              <button
                type="button"
                className="btn-awm"
                style={{ background: 'rgba(255,255,255,0.14)', color: '#fff' }}
                onClick={() => setMicMuted((m) => !m)}
              >
                {micMuted ? <MicOff size={18} /> : <Mic size={18} />}
              </button>
              <button
                type="button"
                className="btn-awm"
                style={{ background: 'rgba(255,255,255,0.14)', color: '#fff' }}
                onClick={() => setCamOff((c) => !c)}
              >
                {camOff ? <VideoOff size={18} /> : <Video size={18} />}
              </button>
              <button
                type="button"
                className="btn-awm"
                style={{ background: '#d32f2f', color: '#fff' }}
                aria-label="End video call"
                onClick={() => {
                  setVideoCallMatch(null);
                  showToast('Video intro call ended.', 'info');
                }}
              >
                <PhoneOff size={18} /> End Call
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
