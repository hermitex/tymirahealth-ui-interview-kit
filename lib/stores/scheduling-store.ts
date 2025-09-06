import { create } from "zustand"
import { devtools } from "zustand/middleware"

export interface ScheduleEntry {
  id: string
  weekday: number // 0-6 (Sunday-Saturday)
  startTime: string // HH:MM format
  endTime: string // HH:MM format
  capacity: number
}

export interface TimeSlot {
  id: string
  providerId: string
  startTime: string // ISO string
  endTime: string // ISO string
  isAvailable: boolean
  isBooked: boolean
  capacity: number
  bookedCount: number
}

export interface SchedulingState {
  // Provider schedule management
  scheduleEntries: ScheduleEntry[]
  selectedProviderId: string | null

  // Slot generation and display
  generatedSlots: TimeSlot[]
  selectedDateRange: {
    startDate: string | null
    endDate: string | null
  }

  // UI state
  isLoading: boolean
  error: string | null

  // Actions
  setSelectedProvider: (providerId: string) => void
  addScheduleEntry: (entry: Omit<ScheduleEntry, "id">) => void
  updateScheduleEntry: (id: string, entry: Partial<ScheduleEntry>) => void
  removeScheduleEntry: (id: string) => void
  setScheduleEntries: (entries: ScheduleEntry[]) => void

  setGeneratedSlots: (slots: TimeSlot[]) => void
  setDateRange: (startDate: string | null, endDate: string | null) => void

  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  clearError: () => void
}

export const useSchedulingStore = create<SchedulingState>()(
  devtools(
    (set, get) => ({
      // Initial state
      scheduleEntries: [],
      selectedProviderId: null,
      generatedSlots: [],
      selectedDateRange: {
        startDate: null,
        endDate: null,
      },
      isLoading: false,
      error: null,

      // Actions
      setSelectedProvider: (providerId) => set({ selectedProviderId: providerId }, false, "setSelectedProvider"),

      addScheduleEntry: (entry) =>
        set(
          (state) => ({
            scheduleEntries: [...state.scheduleEntries, { ...entry, id: crypto.randomUUID() }],
          }),
          false,
          "addScheduleEntry",
        ),

      updateScheduleEntry: (id, updates) =>
        set(
          (state) => ({
            scheduleEntries: state.scheduleEntries.map((entry) => (entry.id === id ? { ...entry, ...updates } : entry)),
          }),
          false,
          "updateScheduleEntry",
        ),

      removeScheduleEntry: (id) =>
        set(
          (state) => ({
            scheduleEntries: state.scheduleEntries.filter((entry) => entry.id !== id),
          }),
          false,
          "removeScheduleEntry",
        ),

      setScheduleEntries: (entries) => set({ scheduleEntries: entries }, false, "setScheduleEntries"),

      setGeneratedSlots: (slots) => set({ generatedSlots: slots }, false, "setGeneratedSlots"),

      setDateRange: (startDate, endDate) => set({ selectedDateRange: { startDate, endDate } }, false, "setDateRange"),

      setLoading: (loading) => set({ isLoading: loading }, false, "setLoading"),

      setError: (error) => set({ error }, false, "setError"),

      clearError: () => set({ error: null }, false, "clearError"),
    }),
    { name: "scheduling-store" },
  ),
)
