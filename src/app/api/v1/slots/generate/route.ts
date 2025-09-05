import { NextRequest, NextResponse } from 'next/server';
import { Slot, SlotGenerationRequest } from '@/types/scheduling';

// Mock schedule data (in a real app, this would be fetched from the database)
const mockSchedules = [
  { id: 'schedule-1', weekday: 1, startTime: '09:00', endTime: '12:00', capacity: 4 },
  { id: 'schedule-2', weekday: 1, startTime: '13:00', endTime: '17:00', capacity: 6 },
  { id: 'schedule-3', weekday: 2, startTime: '09:00', endTime: '17:00', capacity: 8 },
  { id: 'schedule-4', weekday: 3, startTime: '09:00', endTime: '17:00', capacity: 8 },
  { id: 'schedule-5', weekday: 4, startTime: '09:00', endTime: '17:00', capacity: 8 },
  { id: 'schedule-6', weekday: 5, startTime: '09:00', endTime: '15:00', capacity: 6 },
];

function generateTimeSlots(startTime: string, endTime: string, slotDuration: number = 30): string[] {
  const slots: string[] = [];
  const start = new Date(`2000-01-01T${startTime}:00`);
  const end = new Date(`2000-01-01T${endTime}:00`);
  
  let current = new Date(start);
  
  while (current < end) {
    const slotStart = current.toTimeString().slice(0, 5);
    current.setMinutes(current.getMinutes() + slotDuration);
    const slotEnd = current.toTimeString().slice(0, 5);
    
    if (current <= end) {
      slots.push(`${slotStart}-${slotEnd}`);
    }
  }
  
  return slots;
}

function getDatesBetween(startDate: string, endDate: string): Date[] {
  const dates: Date[] = [];
  const start = new Date(startDate);
  const end = new Date(endDate);
  
  for (let date = new Date(start); date <= end; date.setDate(date.getDate() + 1)) {
    dates.push(new Date(date));
  }
  
  return dates;
}

export async function POST(request: NextRequest) {
  const body: SlotGenerationRequest = await request.json();
  const { providerId, startDate, endDate } = body;

  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  const dates = getDatesBetween(startDate, endDate);
  const generatedSlots: Slot[] = [];

  dates.forEach(date => {
    const weekday = date.getDay();
    const dateString = date.toISOString().split('T')[0];
    
    // Find schedules for this weekday
    const daySchedules = mockSchedules.filter(schedule => schedule.weekday === weekday);
    
    daySchedules.forEach(schedule => {
      const timeSlots = generateTimeSlots(schedule.startTime, schedule.endTime);
      
      timeSlots.forEach((timeSlot, index) => {
        const [startTime, endTime] = timeSlot.split('-');
        
        // Simulate some slots being booked (random for demo)
        const isBooked = Math.random() < 0.2; // 20% chance of being booked
        const isAvailable = !isBooked;
        
        generatedSlots.push({
          id: `slot-${dateString}-${schedule.id}-${index}`,
          providerId,
          date: dateString,
          startTime,
          endTime,
          isAvailable,
          isBooked,
        });
      });
    });
  });

  return NextResponse.json({
    success: true,
    data: generatedSlots,
  });
}