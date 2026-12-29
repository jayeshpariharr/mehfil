import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api, getToken, setToken } from '../lib/api';
import type { AuthUser, DestinationItem, MehfilPackage, UserRole } from '../types/mehfil';

export type AppView =
  | 'home'
  | 'explore'
  | 'party'
  | 'studios'
  | 'stays'
  | 'experiences'
  | 'signature'
  | 'moments'
  | 'weddings'
  | 'moods'
  | 'destinations'
  | 'destination-detail'
  | 'package-details'
  | 'builder'
  | 'ai-planner'
  | 'circle'
  | 'reels'
  | 'compare'
  | 'quotations'
  | 'checkout'
  | 'my-mehfil'
  | 'saved'
  | 'profile'
  | 'partner'
  | 'organiser'
  | 'coordinator'
  | 'business'
  | 'admin'
  | 'auth'
  | 'qa-testing';

interface MehfilContextType {
  view: AppView;
  params: Record<string, any>;
  navigate: (view: AppView, params?: Record<string, any>) => void;
  goBack: () => void;
  selectedCity: string;
  setSelectedCity: (city: string) => void;
  user: AuthUser | null;
  demoMode: boolean;
  authLoading: boolean;
  login: (email: string, password: string) => Promise<AuthUser>;
  register: (payload: { name: string; email: string; password: string; phone?: string; role: UserRole; city?: string }) => Promise<AuthUser>;
  switchDemoRole: (role: UserRole) => Promise<AuthUser>;
  logout: () => Promise<void>;
  destinations: DestinationItem[];
  categories: any[];
  wishlistIds: string[];
  toggleWishlist: (id: string) => Promise<void>;
  isWishlisted: (id: string) => boolean;
  recentIds: string[];
  trackView: (id: string) => void;
  compareList: MehfilPackage[];
  toggleCompare: (pkg: MehfilPackage) => void;
  clearCompare: () => void;
  notifications: any[];
  unreadCount: number;
  refreshNotifications: () => Promise<void>;
  markNotificationRead: (id?: string) => Promise<void>;
  listingFilters: Record<string, any>;
  setListingFilters: React.Dispatch<React.SetStateAction<Record<string, any>>>;
  toast: { message: string; type: 'success' | 'error' | 'info' } | null;
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  builderPreset: Record<string, any> | null;
  setBuilderPreset: (p: Record<string, any> | null) => void;
  checkoutPayload: Record<string, any> | null;
  setCheckoutPayload: (p: Record<string, any> | null) => void;
}

const MehfilContext = createContext<MehfilContextType | undefined>(undefined);

function parseHash(): { view: AppView; params: Record<string, any> } {
  const raw = (window.location.hash || '').replace(/^#\/?/, '');
  if (!raw) return { view: 'home', params: {} };
  const [pathPart, queryPart] = raw.split('?');
  const segs = pathPart.split('/').filter(Boolean);
  const q: Record<string, any> = {};
  if (queryPart) {
    new URLSearchParams(queryPart).forEach((v, k) => {
      q[k] = v;
    });
  }
  const head = (segs[0] || 'home') as AppView;
  if (head === 'package-details' && segs[1]) q.id = segs[1];
  if (head === 'destination-detail' && segs[1]) q.slug = segs[1];
  if (head === 'moods' && segs[1]) q.mood = segs[1];
  return { view: head, params: q };
}

function buildHash(view: AppView, params: Record<string, any> = {}): string {
  if (view === 'home') return '#/';
  const usp = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') usp.set(k, String(v));
  });
  const qs = usp.toString();
  return `#/${view}${qs ? `?${qs}` : ''}`;
}

export const MehfilProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initial = parseHash();
  const [view, setView] = useState<AppView>(initial.view);
  const [params, setParams] = useState<Record<string, any>>(initial.params);
  const [history, setHistory] = useState<Array<{ view: AppView; params: Record<string, any> }>>([]);
  const [selectedCity, setSelectedCity] = useState<string>('All');
  const [user, setUser] = useState<AuthUser | null>(null);
  const [demoMode, setDemoMode] = useState<boolean>(true);
  const [authLoading, setAuthLoading] = useState<boolean>(true);
  const [destinations, setDestinations] = useState<DestinationItem[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [recentIds, setRecentIds] = useState<string[]>([]);
  const [compareList, setCompareList] = useState<MehfilPackage[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [listingFilters, setListingFilters] = useState<Record<string, any>>({});
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);
  const [builderPreset, setBuilderPreset] = useState<Record<string, any> | null>(null);
  const [checkoutPayload, setCheckoutPayload] = useState<Record<string, any> | null>(null);

  const showToast = useCallback((message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ message, type });
    window.setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3400);
  }, []);

  const navigate = useCallback((nextView: AppView, nextParams: Record<string, any> = {}) => {
    setHistory((prev) => [...prev.slice(-15), { view, params }]);
    setView(nextView);
    setParams(nextParams);
    const nextHash = buildHash(nextView, nextParams);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view, params]);

  const goBack = useCallback(() => {
    if (history.length > 0) {
      const last = history[history.length - 1];
      setHistory((prev) => prev.slice(0, -1));
      setView(last.view);
      setParams(last.params);
      window.history.pushState(null, '', buildHash(last.view, last.params));
    } else {
      navigate('home');
    }
  }, [history, navigate]);

  useEffect(() => {
    const onPop = () => {
      const p = parseHash();
      setView(p.view);
      setParams(p.params);
    };
    window.addEventListener('hashchange', onPop);
    return () => window.removeEventListener('hashchange', onPop);
  }, []);

  const refreshNotifications = useCallback(async () => {
    try {
      const r = await api.get<{ notifications: any[] }>('/api/notifications');
      setNotifications(r.notifications || []);
    } catch {
      // ignore
    }
  }, []);

  const refreshUserScoped = useCallback(async () => {
    try {
      const [w, rv] = await Promise.all([
        api.get<{ ids: string[] }>('/api/wishlist'),
        api.get<{ ids: string[] }>('/api/recently-viewed'),
      ]);
      setWishlistIds(w.ids || []);
      setRecentIds(rv.ids || []);
      await refreshNotifications();
    } catch {
      // ignore
    }
  }, [refreshNotifications]);

  // Initial bootstrap from live backend
  useEffect(() => {
    (async () => {
      try {
        const [destRes, catRes, meRes] = await Promise.all([
          api.get<{ destinations: DestinationItem[] }>('/api/destinations'),
          api.get<{ categories: any[] }>('/api/categories'),
          api.get<{ user: AuthUser | null; demo_mode: boolean }>('/api/auth/me'),
        ]);
        setDestinations(destRes.destinations || []);
        setCategories(catRes.categories || []);
        setDemoMode(meRes.demo_mode !== false);
        if (meRes.user) {
          setUser(meRes.user);
        } else if (!getToken()) {
          // Leave guest unauthenticated so user can browse without login!
          setUser(null);
        }
        await refreshUserScoped();
      } catch (e) {
        console.error('Bootstrap error:', e);
      } finally {
        setAuthLoading(false);
      }
    })();
  }, [refreshUserScoped]);

  const login = async (email: string, password: string) => {
    const res = await api.post<{ token: string; user: AuthUser }>('/api/auth/login', { email, password });
    setToken(res.token);
    setUser(res.user);
    await refreshUserScoped();
    showToast(`Welcome back, ${res.user.name.split(' ')[0]}!`);
    return res.user;
  };

  const register = async (payload: { name: string; email: string; password: string; phone?: string; role: UserRole; city?: string }) => {
    const res = await api.post<{ token: string; user: AuthUser }>('/api/auth/register', payload);
    setToken(res.token);
    setUser(res.user);
    await refreshUserScoped();
    showToast(`Account created for ${res.user.name}!`);
    return res.user;
  };

  const switchDemoRole = async (role: UserRole) => {
    const res = await api.post<{ token: string; user: AuthUser }>('/api/auth/demo-switch', { role });
    setToken(res.token);
    setUser(res.user);
    await refreshUserScoped();
    showToast(`Switched to demo ${role.toUpperCase()} portal`);
    return res.user;
  };

  const logout = async () => {
    try {
      await api.post('/api/auth/logout');
    } catch {
      // ignore
    }
    setToken(null);
    setUser(null);
    showToast('Signed out', 'info');
  };

  const toggleWishlist = async (id: string) => {
    try {
      const r = await api.post<{ saved: boolean }>('/api/wishlist/toggle', { item_id: id, item_type: 'package' });
      setWishlistIds((prev) => (r.saved ? Array.from(new Set([id, ...prev])) : prev.filter((x) => x !== id)));
      showToast(r.saved ? 'Saved to wishlist' : 'Removed from wishlist', r.saved ? 'success' : 'info');
    } catch (e: any) {
      showToast(e.message || 'Could not update wishlist', 'error');
    }
  };

  const isWishlisted = (id: string) => wishlistIds.includes(id);

  const trackView = useCallback((id: string) => {
    setRecentIds((prev) => [id, ...prev.filter((x) => x !== id)].slice(0, 8));
    api.post('/api/recently-viewed', { item_id: id }).catch(() => {});
  }, []);

  const toggleCompare = (pkg: MehfilPackage) => {
    setCompareList((prev) => {
      if (prev.some((p) => p.id === pkg.id)) {
        showToast('Removed from compare', 'info');
        return prev.filter((p) => p.id !== pkg.id);
      }
      if (prev.length >= 4) {
        showToast('Compare holds up to 4 experiences at once', 'error');
        return prev;
      }
      showToast(`Added "${pkg.title.slice(0, 28)}..." to Compare (${prev.length + 1}/4)`);
      return [...prev, pkg];
    });
  };

  const clearCompare = () => setCompareList([]);

  const markNotificationRead = async (id?: string) => {
    await api.post('/api/notifications/mark-read', id ? { id } : {});
    setNotifications((prev) => prev.map((n) => (!id || n.id === id ? { ...n, is_read: 1 } : n)));
  };

  const unreadCount = notifications.filter((n) => !n.is_read).length;

  return (
    <MehfilContext.Provider
      value={{
        view,
        params,
        navigate,
        goBack,
        selectedCity,
        setSelectedCity,
        user,
        demoMode,
        authLoading,
        login,
        register,
        switchDemoRole,
        logout,
        destinations,
        categories,
        wishlistIds,
        toggleWishlist,
        isWishlisted,
        recentIds,
        trackView,
        compareList,
        toggleCompare,
        clearCompare,
        notifications,
        unreadCount,
        refreshNotifications,
        markNotificationRead,
        listingFilters,
        setListingFilters,
        toast,
        showToast,
        builderPreset,
        setBuilderPreset,
        checkoutPayload,
        setCheckoutPayload,
      }}
    >
      {children}
    </MehfilContext.Provider>
  );
};

export function useMehfil() {
  const ctx = useContext(MehfilContext);
  if (!ctx) throw new Error('useMehfil must be used within MehfilProvider');
  return ctx;
}
