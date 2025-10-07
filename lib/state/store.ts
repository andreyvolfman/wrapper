import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { App, Session } from "@/lib/schemas/app";

interface AppState {
  apps: App[];
  sessions: Session[];
  currentSessionId: string | null;
  brandName: string;
  brandLogoUrl: string;

  // App actions
  addApp: (app: Omit<App, "id" | "createdAt">) => void;
  updateApp: (id: string, partial: Partial<App>) => void;
  deleteApp: (id: string) => void;
  setLLM: (id: string, llmChoice: App["llmChoice"]) => void;
  saveLayout: (id: string, layoutJSON: App["layoutJSON"]) => void;

  // Session actions
  addSession: (session: Omit<Session, "id" | "createdAt">) => void;
  updateSession: (id: string, partial: Partial<Session>) => void;
  setCurrentSession: (id: string | null) => void;
  restoreSession: (id: string) => void;

  // Branding actions
  setBrandName: (name: string) => void;
  setBrandLogo: (url: string) => void;

  // Utility
  reset: () => void;
}

const initialState = {
  apps: [],
  sessions: [],
  currentSessionId: null,
  brandName: "MyStudio",
  brandLogoUrl: "",
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      ...initialState,

      addApp: (app) =>
        set((state) => ({
          apps: [
            ...state.apps,
            {
              ...app,
              id: `app-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
              createdAt: new Date().toISOString(),
            },
          ],
        })),

      updateApp: (id, partial) =>
        set((state) => ({
          apps: state.apps.map((app) =>
            app.id === id ? { ...app, ...partial } : app
          ),
        })),

      deleteApp: (id) =>
        set((state) => ({
          apps: state.apps.filter((app) => app.id !== id),
        })),

      setLLM: (id, llmChoice) =>
        set((state) => ({
          apps: state.apps.map((app) =>
            app.id === id ? { ...app, llmChoice } : app
          ),
        })),

      saveLayout: (id, layoutJSON) =>
        set((state) => ({
          apps: state.apps.map((app) =>
            app.id === id ? { ...app, layoutJSON } : app
          ),
        })),

      addSession: (session) =>
        set((state) => {
          const newSession = {
            ...session,
            id: `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            createdAt: new Date().toISOString(),
          };
          return {
            sessions: [...state.sessions, newSession],
            currentSessionId: newSession.id,
          };
        }),

      updateSession: (id, partial) =>
        set((state) => ({
          sessions: state.sessions.map((session) =>
            session.id === id ? { ...session, ...partial } : session
          ),
        })),

      setCurrentSession: (id) => set({ currentSessionId: id }),

      restoreSession: (id) => {
        const session = get().sessions.find((s) => s.id === id);
        if (session) {
          set({ currentSessionId: id });
        }
      },

      setBrandName: (name) => set({ brandName: name }),

      setBrandLogo: (url) => set({ brandLogoUrl: url }),

      reset: () => set(initialState),
    }),
    {
      name: "app-store",
    }
  )
);


