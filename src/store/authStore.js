import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      user: null,
      brand: null,
      planTier: 'free',
      
      login: (userData) => {
        set({
          isAuthenticated: true,
          user: userData,
          planTier: userData.planTier || 'free'
        });
      },
      
      logout: () => {
        set({
          isAuthenticated: false,
          user: null,
          brand: null,
          planTier: 'free'
        });
      },
      
      updateBrand: (brandData) => {
        set({ brand: brandData });
      },
      
      upgradePlan: (tier) => {
        set({ planTier: tier });
      }
    }),
    {
      name: 'weekcraft-auth',
    }
  )
);