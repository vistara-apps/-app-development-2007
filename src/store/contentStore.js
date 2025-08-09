import { create } from 'zustand';

export const useContentStore = create((set, get) => ({
  weekPlans: [],
  currentWeekPlan: null,
  isGenerating: false,
  
  setCurrentWeekPlan: (plan) => {
    set({ currentWeekPlan: plan });
  },
  
  addWeekPlan: (plan) => {
    set(state => ({
      weekPlans: [...state.weekPlans, plan],
      currentWeekPlan: plan
    }));
  },
  
  updateWeekPlan: (planId, updates) => {
    set(state => ({
      weekPlans: state.weekPlans.map(plan => 
        plan.id === planId ? { ...plan, ...updates } : plan
      ),
      currentWeekPlan: state.currentWeekPlan?.id === planId 
        ? { ...state.currentWeekPlan, ...updates }
        : state.currentWeekPlan
    }));
  },
  
  setGenerating: (isGenerating) => {
    set({ isGenerating });
  },
  
  getWeekPlan: (planId) => {
    return get().weekPlans.find(plan => plan.id === planId);
  }
}));