import { ScheduleBlock } from '@/types/scheduling';
import { NextRequest, NextResponse } from 'next/server';

// Mock data store (in a real app, this would be a database)
const mockSchedules: ScheduleBlock[] = [
  {
    id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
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
    min_lead_time_minutes: 1440, // 24 hours
    max_book_ahead_days: 30,
    is_active: true,
  },
  {
    id: '4fb85f64-5717-4562-b3fc-2c963f66afa7',
    provider_id: 'provider-1',
    organization_id: 'org-1',
    organization_location_id: 'loc-2',
    organization_department_id: 'dept-1',
    delivery_modality_id: 'modality-1',
    timezone: 'America/New_York',
    slot_granularity_minutes: 15,
    default_duration_minutes: 30,
    buffer_before_minutes: 10,
    buffer_after_minutes: 10,
    max_daily_appointments: 12,
    min_lead_time_minutes: 720, // 12 hours
    max_book_ahead_days: 60,
    is_active: true,
  },
  {
    id: '5fc96g75-6828-5673-c4gd-3d074g77bgb8',
    provider_id: 'provider-2',
    organization_id: 'org-2',
    organization_location_id: 'loc-3',
    organization_department_id: 'dept-2',
    delivery_modality_id: 'modality-2',
    timezone: 'America/Los_Angeles',
    slot_granularity_minutes: 20,
    default_duration_minutes: 45,
    buffer_before_minutes: 5,
    buffer_after_minutes: 5,
    max_daily_appointments: 10,
    min_lead_time_minutes: 1440, // 24 hours
    max_book_ahead_days: 90,
    is_active: true,
  },
];

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const providerId = params.id;

  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));

  // Filter schedules by provider ID
  const providerSchedules = mockSchedules.filter(
    schedule => schedule.provider_id === providerId
  );

  // If no schedules found, return the first one as default for demo
  const scheduleData = providerSchedules.length > 0 ? providerSchedules[0] : mockSchedules[0];

  return NextResponse.json({
    success: true,
    message: "Schedule retrieved successfully",
    data: scheduleData,
  });
}

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const providerId = params.id;
  const body = await request.json();

  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 300));

  const newSchedule: ScheduleBlock = {
    id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    provider_id: providerId,
    organization_id: body.organization_id || 'org-1',
    organization_location_id: body.organization_location_id || 'loc-1',
    organization_department_id: body.organization_department_id || 'dept-1',
    delivery_modality_id: body.delivery_modality_id || 'modality-1',
    timezone: body.timezone || 'America/New_York',
    slot_granularity_minutes: body.slot_granularity_minutes || 30,
    default_duration_minutes: body.default_duration_minutes || 60,
    buffer_before_minutes: body.buffer_before_minutes || 15,
    buffer_after_minutes: body.buffer_after_minutes || 15,
    max_daily_appointments: body.max_daily_appointments || 8,
    min_lead_time_minutes: body.min_lead_time_minutes || 1440,
    max_book_ahead_days: body.max_book_ahead_days || 30,
    is_active: body.is_active !== undefined ? body.is_active : true,
  };

  mockSchedules.push(newSchedule);

  return NextResponse.json({
    success: true,
    message: "Schedule created successfully",
    data: newSchedule,
  });
}
