import React, { createContext, useContext, useEffect, useState } from 'react';
import { apiGetMe, apiLogout } from '../services/api';

export type AuthTab = 'login' | 'signup' | 'forgot' | 'otp' | 'reset' | 'success';
export type LanguageCode = 'en' | 'hi';

export interface UserSession {
  firstName: string;
  lastName: string;
  email: string;
  gender?: string;
  role?: 'member' | 'admin';
}

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  time: string;
  read: boolean;
  route?: string;
}

interface ToastState {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface AppContextValue {
  user: UserSession | null;
  loginUser: (user: UserSession) => void;
  logoutUser: () => void;
  authOpen: boolean;
  authTab: AuthTab;
  openAuthModal: (tab?: AuthTab) => void;
  closeAuthModal: () => void;
  setAuthTab: (tab: AuthTab) => void;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: string) => string;
  toast: ToastState | null;
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  clearToast: () => void;
  notifications: NotificationItem[];
  unreadCount: number;
  addNotification: (title: string, detail: string, route?: string) => void;
  markAllNotificationsRead: () => void;
}

const TRANSLATIONS: Record<LanguageCode, Record<string, string>> = {
  en: {
    'nav.home': 'Home',
    'nav.about': 'About Us',
    'nav.survey': 'Take Our Survey',
    'nav.faq': 'FAQ',
    'nav.influencer': 'Be an Influencer',
    'nav.blog': 'Blog',
    'nav.packages': 'Packages',
    'nav.contact': 'Contact Us',
    'nav.login': 'Login',
    'nav.signup': 'Sign Up',
    'hero.title': 'Meaningful Matchmaking for Ages 30–55',
    'hero.subtitle':
      'A data science enabled matchmaking platform connecting verified, sincere individuals ready to turn "me" into "we".',
    'hero.cta': 'Register Here',
    'hero.survey': 'Take Our Survey',
  },
  hi: {
    'nav.home': 'होम',
    'nav.about': 'हमारे बारे में',
    'nav.survey': 'सर्वेक्षण',
    'nav.faq': 'सामान्य प्रश्न',
    'nav.influencer': 'इन्फ्लुएंसर बनें',
    'nav.blog': 'ब्लॉग',
    'nav.packages': 'पैकेज',
    'nav.contact': 'संपर्क करें',
    'nav.login': 'लॉगिन',
    'nav.signup': 'साइन अप',
    'hero.title': '30–55 आयु वर्ग के लिए सार्थक मैचमेकिंग',
    'hero.subtitle':
      'एक डेटा-साइंस आधारित मैचमेकिंग प्लेटफॉर्म जो सत्यापित और गंभीर व्यक्तियों को जीवनसाथी खोजने में मदद करता है।',
    'hero.cta': 'रजिस्टर करें',
    'hero.survey': 'हमारा सर्वेक्षण लें',
  },
};

const AppContext = createContext<AppContextValue | undefined>(undefined);

const USER_STORAGE_KEY = 'awm_user_session';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserSession | null>(() => {
    try {
      const saved = localStorage.getItem(USER_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as UserSession) : null;
    } catch {
      return null;
    }
  });

  const [authOpen, setAuthOpen] = useState(false);
  const [authTab, setAuthTab] = useState<AuthTab>('login');
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [toast, setToast] = useState<ToastState | null>(null);
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'n1',
      title: 'New 94% Curated Match',
      detail: 'Meera Nair (Bengaluru) matches your lifestyle & weekend preferences.',
      time: '2h ago',
      read: false,
      route: '/dashboard',
    },
    {
      id: 'n2',
      title: 'Complete Your Voice Intro',
      detail: 'Profiles with a 15-second voice intro receive 2x more replies.',
      time: '1d ago',
      read: false,
      route: '/dashboard',
    },
  ]);

  useEffect(() => {
    let active = true;
    apiGetMe().then((me) => {
      if (active && me) {
        setUser(me);
        try {
          localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(me));
        } catch {
          // ignore storage errors
        }
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  const loginUser = (session: UserSession) => {
    setUser(session);
    try {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(session));
    } catch {
      // ignore storage errors
    }
  };

  const logoutUser = () => {
    setUser(null);
    void apiLogout();
    try {
      localStorage.removeItem(USER_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
    showToast('You have been logged out.', 'info');
  };

  const openAuthModal = (tab: AuthTab = 'login') => {
    setAuthTab(tab);
    setAuthOpen(true);
  };

  const closeAuthModal = () => setAuthOpen(false);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ id: Date.now(), message, type });
  };

  const clearToast = () => setToast(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const addNotification = (title: string, detail: string, route?: string) => {
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        title,
        detail,
        time: 'Just now',
        read: false,
        route,
      },
      ...prev,
    ]);
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const t = (key: string) => TRANSLATIONS[language][key] ?? TRANSLATIONS.en[key] ?? key;

  return (
    <AppContext.Provider
      value={{
        user,
        loginUser,
        logoutUser,
        authOpen,
        authTab,
        openAuthModal,
        closeAuthModal,
        setAuthTab,
        language,
        setLanguage,
        t,
        toast,
        showToast,
        clearToast,
        notifications,
        unreadCount,
        addNotification,
        markAllNotificationsRead,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
