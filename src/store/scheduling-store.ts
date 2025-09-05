import { create } from 'zustand';
import { ScheduleBlock, Slot, Provider } from '@/types/scheduling';

interface SchedulingState {
  // Provider data
  currentProvider: Provider | null;
  setCurrentProvider: (provider: Provider) => void;

  // Schedule blocks
  scheduleBlocks: ScheduleBlock[];
  setScheduleBlocks: (blocks: ScheduleBlock[]) => void;
  addScheduleBlock: (block: ScheduleBlock) => void;
  updateScheduleBlock: (id: string, updates: Partial<ScheduleBlock>) => void;
  removeScheduleBlock: (id: string) => void;

  // Generated slots
  generatedSlots: Slot[];
  setGeneratedSlots: (slots: Slot[]) => void;

  // UI state
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  error: string | null;
  setError: (error: string | null) => void;

  // Modal states
  isScheduleModalOpen: boolean;
  setIsScheduleModalOpen: (open: boolean) => void;
  editingSchedule: ScheduleBlock | null;
  setEditingSchedule: (schedule: ScheduleBlock | null) => void;
}

export const useSchedulingStore = create<SchedulingState>((set) => ({
  // Provider data
  currentProvider: null,
  setCurrentProvider: (provider) => set({ currentProvider: provider }),

  // Schedule blocks
  scheduleBlocks: [],
  setScheduleBlocks: (blocks) => set({ scheduleBlocks: blocks }),
  addScheduleBlock: (block) => set((state) => ({ 
    scheduleBlocks: [...state.scheduleBlocks, block] 
  })),
  updateScheduleBlock: (id, updates) => set((state) => ({
    scheduleBlocks: state.scheduleBlocks.map(block => 
      block.id === id ? { ...block, ...updates } : block
    )
  })),
  removeScheduleBlock: (id) => set((state) => ({
    scheduleBlocks: state.scheduleBlocks.filter(block => block.id !== id)
  })),

  // Generated slots
  generatedSlots: [],
  setGeneratedSlots: (slots) => set({ generatedSlots: slots }),

  // UI state
  isLoading: false,
  setIsLoading: (loading) => set({ isLoading: loading }),
  error: null,
  setError: (error) => set({ error }),

  // Modal states
  isScheduleModalOpen: false,
  setIsScheduleModalOpen: (open) => set({ isScheduleModalOpen: open }),
  editingSchedule: null,
  setEditingSchedule: (schedule) => set({ editingSchedule: schedule }),
}));