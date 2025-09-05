import { NextRequest, NextResponse } from 'next/server';
import { ScheduleBlock } from '@/types/scheduling';

// This would be imported from a shared data store in a real app
let mockSchedules: ScheduleBlock[] = [
  {
    id: 'schedule-1',
    provider_id: 'provider-1',
    organization_id: 'org-1',
    organization_location_id: 'loc-1',
    organization_department_id: 'dept-1',
    delivery_modality_id: 'modality-1',
    timezone: 'America/New_York',
    slot_granularity_minutes: 30,
    default_duration_minutes: 60,
    buffer_before_minutes: 15,
    buffer_after_minutes: 15,
    max_daily_appointments: 8,
    min_lead_time_minutes: 1440,
    max_book_ahead_days: 30,
    is_active: true,
  },
  {
    id: 'schedule-2',
    provider_id: 'provider-1',
    organization_id: 'org-1',
    organization_location_id: 'loc-1',
    organization_department_id: 'dept-1',
    delivery_modality_id: 'modality-1',
    timezone: 'America/New_York',
    slot_granularity_minutes: 30,
    default_duration_minutes: 60,
    buffer_before_minutes: 15,
    buffer_after_minutes: 15,
    max_daily_appointments: 8,
    min_lead_time_minutes: 1440,
    max_book_ahead_days: 30,
    is_active: true,
  },
  {
    id: 'schedule-3',
    provider_id: 'provider-1',
    organization_id: 'org-1',
    organization_location_id: 'loc-1',
    organization_department_id: 'dept-1',
    delivery_modality_id: 'modality-1',
    timezone: 'America/New_York',
    slot_granularity_minutes: 30,
    default_duration_minutes: 60,
    buffer_before_minutes: 15,
    buffer_after_minutes: 15,
    max_daily_appointments: 8,
    min_lead_time_minutes: 1440,
    max_book_ahead_days: 30,
    is_active: true,
  },
  {
    id: 'schedule-4',
    provider_id: 'provider-1',
    organization_id: 'org-1',
    organization_location_id: 'loc-1',
    organization_department_id: 'dept-1',
    delivery_modality_id: 'modality-1',
    timezone: 'America/New_York',
    slot_granularity_minutes: 30,
    default_duration_minutes: 60,
    buffer_before_minutes: 15,
    buffer_after_minutes: 15,
    max_daily_appointments: 8,
    min_lead_time_minutes: 1440,
    max_book_ahead_days: 30,
    is_active: true,
  },
  {
    id: 'schedule-5',
    provider_id: 'provider-1',
    organization_id: 'org-1',
    organization_location_id: 'loc-1',
    organization_department_id: 'dept-1',
    delivery_modality_id: 'modality-1',
    timezone: 'America/New_York',
    slot_granularity_minutes: 30,
    default_duration_minutes: 60,
    buffer_before_minutes: 15,
    buffer_after_minutes: 15,
    max_daily_appointments: 8,
    min_lead_time_minutes: 1440,
    max_book_ahead_days: 30,
    is_active: true,
  },
  {
    id: 'schedule-6',
    provider_id: 'provider-1',
    organization_id: 'org-1',
    organization_location_id: 'loc-1',
    organization_department_id: 'dept-1',
    delivery_modality_id: 'modality-1',
    timezone: 'America/New_York',
    slot_granularity_minutes: 30,
    default_duration_minutes: 60,
    buffer_before_minutes: 15,
    buffer_after_minutes: 15,
    max_daily_appointments: 8,
    min_lead_time_minutes: 1440,
    max_book_ahead_days: 30,
    is_active: true,
  },
];

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string; scheduleId: string } }
) {
  const { id: providerId, scheduleId } = params;
  const updates = await request.json();

  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 300));

  const scheduleIndex = mockSchedules.findIndex(s => s.id === scheduleId);
  
  if (scheduleIndex === -1) {
    return NextResponse.json(
      { success: false, message: 'Schedule not found' },
      { status: 404 }
    );
  }

  mockSchedules[scheduleIndex] = {
    ...mockSchedules[scheduleIndex],
    ...updates,
  };

  return NextResponse.json({
    success: true,
    data: mockSchedules[scheduleIndex],
  });
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string; scheduleId: string } }
) {
  const { id: providerId, scheduleId } = params;

  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 300));

  const scheduleIndex = mockSchedules.findIndex(s => s.id === scheduleId);
  
  if (scheduleIndex === -1) {
    return NextResponse.json(
      { success: false, message: 'Schedule not found' },
      { status: 404 }
    );
  }

  mockSchedules.splice(scheduleIndex, 1);

  return NextResponse.json({
    success: true,
    data: null,
  });
}
