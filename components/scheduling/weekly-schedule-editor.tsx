"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Trash2, Plus, Edit3, Check, X } from "lucide-react"
import { useSchedulingStore } from "@/lib/stores/scheduling-store"
import type { ScheduleEntry } from "@/lib/stores/scheduling-store"

const WEEKDAYS = [
  { value: 0, label: "Sunday", short: "Sun" },
  { value: 1, label: "Monday", short: "Mon" },
  { value: 2, label: "Tuesday", short: "Tue" },
  { value: 3, label: "Wednesday", short: "Wed" },
  { value: 4, label: "Thursday", short: "Thu" },
  { value: 5, label: "Friday", short: "Fri" },
  { value: 6, label: "Saturday", short: "Sat" },
]

interface EditingEntry {
  id: string | null
  weekday: number
  startTime: string
  endTime: string
  capacity: number
}

export function WeeklyScheduleEditor() {
  const { scheduleEntries, addScheduleEntry, updateScheduleEntry, removeScheduleEntry } = useSchedulingStore()
  const [editingEntry, setEditingEntry] = useState<EditingEntry | null>(null)
  const [isAddingNew, setIsAddingNew] = useState(false)

  const handleStartEdit = (entry: ScheduleEntry) => {
    setEditingEntry({
      id: entry.id,
      weekday: entry.weekday,
      startTime: entry.startTime,
      endTime: entry.endTime,
      capacity: entry.capacity,
    })
    setIsAddingNew(false)
  }

  const handleStartAdd = (weekday: number) => {
    setEditingEntry({
      id: null,
      weekday,
      startTime: "09:00",
      endTime: "17:00",
      capacity: 1,
    })
    setIsAddingNew(true)
  }

  const handleSave = () => {
    if (!editingEntry) return

    if (isAddingNew) {
      addScheduleEntry({
        weekday: editingEntry.weekday,
        startTime: editingEntry.startTime,
        endTime: editingEntry.endTime,
        capacity: editingEntry.capacity,
      })
    } else if (editingEntry.id) {
      updateScheduleEntry(editingEntry.id, {
        weekday: editingEntry.weekday,
        startTime: editingEntry.startTime,
        endTime: editingEntry.endTime,
        capacity: editingEntry.capacity,
      })
    }

    setEditingEntry(null)
    setIsAddingNew(false)
  }

  const handleCancel = () => {
    setEditingEntry(null)
    setIsAddingNew(false)
  }

  const handleDelete = (id: string) => {
    removeScheduleEntry(id)
    if (editingEntry?.id === id) {
      handleCancel()
    }
  }

  const getEntriesForDay = (weekday: number) => {
    return scheduleEntries
      .filter((entry) => entry.weekday === weekday)
      .sort((a, b) => a.startTime.localeCompare(b.startTime))
  }

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(":")
    const hour = Number.parseInt(hours)
    const ampm = hour >= 12 ? "PM" : "AM"
    const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour
    return `${displayHour}:${minutes} ${ampm}`
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Weekly Schedule</h3>
          <p className="text-sm text-muted-foreground">Set your availability for each day of the week</p>
        </div>
        <Badge variant="secondary" className="text-xs">
          {scheduleEntries.length} time blocks configured
        </Badge>
      </div>

      <div className="grid gap-4">
        {WEEKDAYS.map((day) => {
          const dayEntries = getEntriesForDay(day.value)
          const isEditingThisDay = editingEntry?.weekday === day.value

          return (
            <Card key={day.value} className="border-border">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base font-medium text-foreground">{day.label}</CardTitle>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleStartAdd(day.value)}
                    disabled={isEditingThisDay}
                    className="h-8 px-3 text-xs"
                  >
                    <Plus className="h-3 w-3 mr-1" />
                    Add Time Block
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {dayEntries.length === 0 && !isEditingThisDay && (
                  <div className="text-center py-4 text-muted-foreground text-sm">
                    No availability set for {day.short}
                  </div>
                )}

                {dayEntries.map((entry) => (
                  <div key={entry.id}>
                    {editingEntry?.id === entry.id ? (
                      <EditingForm
                        editingEntry={editingEntry}
                        setEditingEntry={setEditingEntry}
                        onSave={handleSave}
                        onCancel={handleCancel}
                      />
                    ) : (
                      <div className="flex items-center justify-between p-3 bg-card rounded-lg border border-border">
                        <div className="flex items-center gap-4">
                          <div className="text-sm font-medium text-card-foreground">
                            {formatTime(entry.startTime)} - {formatTime(entry.endTime)}
                          </div>
                          <Badge variant="outline" className="text-xs">
                            Capacity: {entry.capacity}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleStartEdit(entry)}
                            disabled={!!editingEntry}
                            className="h-8 w-8 p-0"
                          >
                            <Edit3 className="h-3 w-3" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDelete(entry.id)}
                            disabled={!!editingEntry}
                            className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}

                {isEditingThisDay && isAddingNew && (
                  <EditingForm
                    editingEntry={editingEntry}
                    setEditingEntry={setEditingEntry}
                    onSave={handleSave}
                    onCancel={handleCancel}
                  />
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

interface EditingFormProps {
  editingEntry: EditingEntry
  setEditingEntry: (entry: EditingEntry) => void
  onSave: () => void
  onCancel: () => void
}

function EditingForm({ editingEntry, setEditingEntry, onSave, onCancel }: EditingFormProps) {
  const handleInputChange = (field: keyof EditingEntry, value: string | number) => {
    setEditingEntry({
      ...editingEntry,
      [field]: value,
    })
  }

  const isValidTime = (start: string, end: string) => {
    return start < end
  }

  const canSave =
    editingEntry.startTime &&
    editingEntry.endTime &&
    isValidTime(editingEntry.startTime, editingEntry.endTime) &&
    editingEntry.capacity > 0

  return (
    <div className="p-4 bg-muted/50 rounded-lg border border-border space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="start-time" className="text-sm font-medium">
            Start Time
          </Label>
          <Input
            id="start-time"
            type="time"
            value={editingEntry.startTime}
            onChange={(e) => handleInputChange("startTime", e.target.value)}
            className="text-sm"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="end-time" className="text-sm font-medium">
            End Time
          </Label>
          <Input
            id="end-time"
            type="time"
            value={editingEntry.endTime}
            onChange={(e) => handleInputChange("endTime", e.target.value)}
            className="text-sm"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="capacity" className="text-sm font-medium">
            Capacity
          </Label>
          <Select
            value={editingEntry.capacity.toString()}
            onValueChange={(value) => handleInputChange("capacity", Number.parseInt(value))}
          >
            <SelectTrigger className="text-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                <SelectItem key={num} value={num.toString()}>
                  {num} {num === 1 ? "patient" : "patients"}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {!isValidTime(editingEntry.startTime, editingEntry.endTime) && editingEntry.startTime && editingEntry.endTime && (
        <div className="text-sm text-destructive">End time must be after start time</div>
      )}

      <div className="flex items-center gap-2 pt-2">
        <Button onClick={onSave} disabled={!canSave} size="sm" className="h-8">
          <Check className="h-3 w-3 mr-1" />
          Save
        </Button>
        <Button onClick={onCancel} variant="outline" size="sm" className="h-8 bg-transparent">
          <X className="h-3 w-3 mr-1" />
          Cancel
        </Button>
      </div>
    </div>
  )
}
