import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { usePostHog } from '@posthog/react';
import { authService } from '../api/auth.api';
import type { AuthProviderName, AuthService, AuthUser } from '@/features/auth/api/AuthService';

interface AuthContextValue {
  user: AuthUser | null;
  isAdmin: boolean;
  loading: boolean;
  signIn(provider: AuthProviderName): Promise<AuthUser>;
  signOut(): Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
  service?: AuthService;
  initialUser?: AuthUser | null;
}

export function AuthProvider({ children, service = authService, initialUser }: AuthProviderProps) {
  const posthog = usePostHog();
  const hasInitialUser = initialUser !== undefined;
  const [user, setUser] = useState<AuthUser | null>(initialUser ?? null);
  const [loading, setLoading] = useState(!hasInitialUser);

  useEffect(() => {
    if (hasInitialUser) return;
    let active = true;
    service.getUser().then((currentUser) => {
      if (!active) return;
      setUser(currentUser);
      if (currentUser) {
        posthog.identify(currentUser.id, {
          name: currentUser.name,
          auth_provider: currentUser.provider,
        });
      }
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, [hasInitialUser, posthog, service]);

  const signIn = useCallback(async (provider: AuthProviderName) => {
    const signedInUser = await service.signIn(provider);
    posthog.identify(signedInUser.id, {
      name: signedInUser.name,
      auth_provider: signedInUser.provider,
    });
    setUser(signedInUser);
    return signedInUser;
  }, [posthog, service]);

  const signOut = useCallback(async () => {
    await service.signOut();
    posthog.reset();
    setUser(null);
  }, [posthog, service]);

  const value = useMemo<AuthContextValue>(() => ({
    user,
    isAdmin: Boolean(user),
    loading,
    signIn,
    signOut,
  }), [loading, signIn, signOut, user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}
