import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      user: null,
      onboardingCompleted: false,
      
      login: (userData) => {
        set({
          isAuthenticated: true,
          user: userData,
        });
      },
      
      logout: () => {
        set({
          isAuthenticated: false,
          user: null,
        });
      },
      
      completeOnboarding: () => {
        set({
          onboardingCompleted: true,
        });
      },
      
      updateUser: (userData) => {
        set({
          user: { ...get().user, ...userData },
        });
      },
    }),
    {
      name: 'mindmate-auth',
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        user: state.user,
        onboardingCompleted: state.onboardingCompleted,
      }),
    }
  )
); 