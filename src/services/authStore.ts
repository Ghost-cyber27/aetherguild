import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

import { signIn, register, registerAdventurer } from "../utils/functions";

interface AppMetadata {
  provider: string;
  providers: string[];
}

interface UserMetadata {
  display_name: string;
  email: string;
  email_verified: boolean;
  phone_verified: boolean;
  role: string;
  sub: string;
  skills?: string[];
  rank?: string;
  job_class?: string;
  parties?: string;
  wallet?: number;
  xp?: number;
  account_number?: string;
  bank_name?: string;
}

interface UserIdentity {
  id: string;
  identity_id: string;
  user_id: string;
  identity_data: UserMetadata;
  provider: string;
  created_at: string;
  last_sign_in_at: string;
  updated_at: string;
}

interface User {
  id: string;
  app_metadata: AppMetadata;
  user_metadata: UserMetadata;
  aud: string;
  role: string;

  email: string;
  phone: string;

  email_confirmed_at: string | null;
  confirmed_at: string | null;
  phone_confirmed_at: string | null;

  confirmation_sent_at: string | null;
  recovery_sent_at: string | null;
  email_change_sent_at: string | null;

  new_email: string | null;
  new_phone: string | null;

  created_at: string;
  updated_at: string;
  last_sign_in_at: string | null;

  action_link: string | null;
  invited_at: string | null;
  banned_until: string | null;
  deleted_at: string | null;

  identities: UserIdentity[] | null;
  factors: unknown[] | null;

  is_anonymous: boolean;
  is_sso_user: boolean;
}

interface AuthState {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  loading: boolean;
  loaded: boolean;
  role: string | null;
  hasHydrated: boolean;
  expiresAt: number | null;

  signUp: (name: string, email: string, password: string) => Promise<void>;

  signUpAdventurer: (
    name: string,
    email: string,
    job: string,
    skills: string[],
    password: string,
  ) => Promise<void>;

  login: (email: string, password: string) => Promise<void>;

  logout: () => Promise<void>;

  getSession: () => Promise<void>;
}

const SESSION_TIMEOUT: number = 30 * 60 * 1000; // 30 minutes

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      refreshToken: null,
      loading: false,
      loaded: false,
      role: null,
      expiresAt: null,
      hasHydrated: false,

      signUp: async (name, email, password) => {
        const res = await register(name, email, password);

        console.log(res);

        set({
          loaded: !!res.requires_email_confirmation,
        });
      },

      signUpAdventurer: async (name, email, job, skills, password) => {
        const res = await registerAdventurer(
          name,
          email,
          job,
          skills,
          password,
        );

        console.log(res);

        set({
          loaded: !!res.requires_email_confirmation,
        });
      },

      login: async (email, password) => {
        set({ loading: true });

        try {
          const res = await signIn(email, password);

          if (!res || !res.user) {
            throw new Error("Invalid login response from server");
          }

          console.log("Login result:", res);

          set({
            user: res.user,
            role: res.user.user_metadata?.role ?? null,
            token: res.session?.access_token ?? null,
            refreshToken: res.session?.refresh_token ?? null,
            expiresAt: Date.now() + SESSION_TIMEOUT,
          });
        } catch (error) {
          console.error("Login failed:", error);
          throw error;
        } finally {
          set({ loading: false });
        }
      },

      logout: async () => {
        console.log("logout");

        set({
          user: null,
          token: null,
          refreshToken: null,
          role: null,
          loaded: false,
          expiresAt: null,
        });
      },

      getSession: async () => {
        console.log("set session");
      },
    }),

    {
      name: "auth-storage",
      storage: createJSONStorage(() => localStorage),

      // Only persist authentication information.
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        refreshToken: state.refreshToken,
        role: state.role,
        expiresAt: state.expiresAt,
      }),

      onRehydrateStorage: () => (state) => {
        if (!state) return;

        if (state.expiresAt && Date.now() >= state.expiresAt) {
          useAuthStore.setState({
            user: null,
            token: null,
            refreshToken: null,
            role: null,
            expiresAt: null,
            loaded: false,
          });
        }

        useAuthStore.setState({ hasHydrated: true });
      },
    },
  ),
);
