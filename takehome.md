
# TymiraHealth Scheduling – API Quick Guide for Frontend/UI/UX Task

You don’t need to implement every field — focus on **visualizing schedules**, **creating slot rules**, and **generating slots**.

---

## Key Concepts

* A **Provider Schedule** defines when a provider is available (weekly recurrence)
* **Schedule Rules** define the actual hours per weekday
* **Schedule Exceptions** allow overriding hours for a specific date
* Slots are **generated from schedules** (you don’t create them manually)

---

## 1. Create Provider Schedule

`POST /api/v1/provider-schedules/`

Defines the overall scheduling configuration for a provider.

```json
{
  "provider_id": "uuid",
  "organization_id": "uuid",
  "timezone": "Africa/Nairobi",
  "slot_granularity_minutes": 15,
  "default_duration_minutes": 30,
  "buffer_before_minutes": 5,
  "buffer_after_minutes": 5,
  "max_daily_appointments": 10,
  "max_book_ahead_days": 30,
  "is_active": true
}
```

---

## 2. Add Weekly Rules

`POST /api/v1/provider-schedule-rules/`

Add recurring weekly availability (per weekday).

```json
{
  "schedule_id": "uuid",
  "weekday": 1,                // 1 = Monday, 7 = Sunday
  "start_local_time": "09:00",
  "end_local_time": "17:00",
  "capacity": 1
}
```

Call this multiple times to build the weekly schedule (e.g., Mon-Fri 9–5).

---

## 3. Add Schedule Exception

`POST /api/v1/provider-schedule-exceptions/`

Override a single date’s availability (e.g., holiday, partial day).

```json
{
  "schedule_id": "uuid",
  "date_local": "2025-09-05",
  "is_open": false,
  "note": "Public Holiday"
}
```

Or allow only specific hours that day:

```json
{
  "schedule_id": "uuid",
  "date_local": "2025-09-07",
  "is_open": true,
  "start_local_time": "10:00",
  "end_local_time": "14:00",
  "note": "Special Sunday Clinic"
}
```

---

## 4. Generate Slots

`POST /api/v1/slot-generation`

Create slots from the schedule within a date range.

```json
{
  "provider_id": "uuid",
  "organization_id": "uuid",
  "from_date": "2025-09-01",
  "to_date": "2025-09-14"
}
```

> You can assume slots are **automatically generated** and will appear in a `GET /slots/search` if needed.

---

## 5. Optional – Hold a Slot

`POST /api/v1/slot-holds`

To simulate booking workflows.

```json
{
  "slot_id": "uuid",
  "client_id": "uuid",
  "session_token": "string",
  "ip_address": "string",
  "user_agent": "string"
}
```

---

## Focus Areas for UI

* Weekly Schedule: render weekdays + rule blocks
* Exceptions: support overrides (closed day or partial open)
* Generate Button: calls slot-generation endpoint
* Display Slots: as a list or calendar with date, time, capacity
