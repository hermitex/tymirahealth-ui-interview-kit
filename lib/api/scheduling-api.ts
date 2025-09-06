import type { ScheduleEntry, TimeSlot } from "../stores/scheduling-store"

// Mock API base URL - replace with actual API endpoint
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "/api/v1"

export interface ApiScheduleEntry {
  weekday: number
  start: string
  end: string
  capacity: number
}

export interface ApiTimeSlot {
  id: string
  provider_id: string
  start_time: string
  end_time: string
  is_available: boolean
  is_booked: boolean
  capacity: number
  booked_count: number
}

export interface GenerateSlotsRequest {
  provider_id: string
  start_date: string
  end_date: string
}

export class SchedulingAPI {
  static async getProviderSchedules(providerId: string): Promise<ScheduleEntry[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/providers/${providerId}/schedules`)

      if (!response.ok) {
        throw new Error(`Failed to fetch schedules: ${response.statusText}`)
      }

      const data: ApiScheduleEntry[] = await response.json()

      // Transform API response to internal format
      return data.map((entry, index) => ({
        id: `schedule-${index}`,
        weekday: entry.weekday,
        startTime: entry.start,
        endTime: entry.end,
        capacity: entry.capacity,
      }))
    } catch (error) {
      console.error("Error fetching provider schedules:", error)
      throw error
    }
  }

  static async generateSlots(request: GenerateSlotsRequest): Promise<TimeSlot[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/slots/generate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(request),
      })

      if (!response.ok) {
        throw new Error(`Failed to generate slots: ${response.statusText}`)
      }

      const data: ApiTimeSlot[] = await response.json()

      // Transform API response to internal format
      return data.map((slot) => ({
        id: slot.id,
        providerId: slot.provider_id,
        startTime: slot.start_time,
        endTime: slot.end_time,
        isAvailable: slot.is_available,
        isBooked: slot.is_booked,
        capacity: slot.capacity,
        bookedCount: slot.booked_count,
      }))
    } catch (error) {
      console.error("Error generating slots:", error)
      throw error
    }
  }

  static async updateProviderSchedule(providerId: string, schedules: ScheduleEntry[]): Promise<void> {
    try {
      const apiSchedules: ApiScheduleEntry[] = schedules.map((entry) => ({
        weekday: entry.weekday,
        start: entry.startTime,
        end: entry.endTime,
        capacity: entry.capacity,
      }))

      const response = await fetch(`${API_BASE_URL}/providers/${providerId}/schedules`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(apiSchedules),
      })

      if (!response.ok) {
        throw new Error(`Failed to update schedules: ${response.statusText}`)
      }
    } catch (error) {
      console.error("Error updating provider schedule:", error)
      throw error
    }
  }
}
