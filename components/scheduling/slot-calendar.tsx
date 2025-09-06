"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Calendar,
  Clock,
  List,
  ChevronLeft,
  ChevronRight,
  Users,
  AlertCircle,
  Filter,
  Eye,
  Loader2,
} from "lucide-react"
import { useSchedulingStore } from "@/lib/stores/scheduling-store"
import { CalendarSkeleton } from "@/components/ui/loading-skeleton"
import {
  format,
  parseISO,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameDay,
  addMonths,
  subMonths,
  isToday,
  isPast,
} from "date-fns"
import type { TimeSlot } from "@/lib/stores/scheduling-store"

type SlotFilter = "all" | "available" | "booked" | "unavailable"

export function SlotCalendar() {
  const { generatedSlots, selectedProviderId, isLoading } = useSchedulingStore()
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [slotFilter, setSlotFilter] = useState<SlotFilter>("all")

  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(currentMonth)
  const monthDays = eachDayOfInterval({ start: monthStart, end: monthEnd })

  const filteredSlots = useMemo(() => {
    let filtered = generatedSlots

    switch (slotFilter) {
      case "available":
        filtered = filtered.filter((slot) => slot.isAvailable && !slot.isBooked)
        break
      case "booked":
        filtered = filtered.filter((slot) => slot.isBooked)
        break
      case "unavailable":
        filtered = filtered.filter((slot) => !slot.isAvailable)
        break
      default:
        break
    }

    return filtered
  }, [generatedSlots, slotFilter])

  const getSlotsForDate = (date: Date) => {
    return filteredSlots.filter((slot) => isSameDay(parseISO(slot.startTime), date))
  }

  const getSlotStats = (slots: TimeSlot[]) => {
    const available = slots.filter((slot) => slot.isAvailable && !slot.isBooked).length
    const booked = slots.filter((slot) => slot.isBooked).length
    const unavailable = slots.filter((slot) => !slot.isAvailable).length
    return { available, booked, unavailable, total: slots.length }
  }

  const selectedDateSlots = selectedDate ? getSlotsForDate(selectedDate) : []

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentMonth(direction === "prev" ? subMonths(currentMonth, 1) : addMonths(currentMonth, 1))
  }

  const groupedSlots = useMemo(() => {
    if (!selectedDateSlots) return { "": selectedDateSlots }

    return selectedDateSlots.reduce(
      (groups, slot) => {
        const date = format(parseISO(slot.startTime), "yyyy-MM-dd")
        if (!groups[date]) groups[date] = []
        groups[date].push(slot)
        return groups
      },
      {} as Record<string, TimeSlot[]>,
    )
  }, [selectedDateSlots])

  const slotListProps = useMemo(() => {
    return {
      slots: filteredSlots,
      showDate: false,
    }
  }, [filteredSlots])

  if (!selectedProviderId) {
    return (
      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>Please select a provider to view their appointment slots.</AlertDescription>
      </Alert>
    )
  }

  if (generatedSlots.length === 0 && !isLoading) {
    return (
      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          No slots have been generated yet. Please generate slots in the "Generate Slots" tab first.
        </AlertDescription>
      </Alert>
    )
  }

  if (isLoading) {
    return (
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-foreground">
            <Loader2 className="h-5 w-5 animate-spin" />
            Loading Calendar...
          </CardTitle>
          <CardDescription>Please wait while we load your appointment slots</CardDescription>
        </CardHeader>
        <CardContent>
          <CalendarSkeleton />
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <Tabs defaultValue="calendar" className="w-full">
        <div className="flex items-center justify-between mb-4">
          <TabsList>
            <TabsTrigger value="calendar" className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Calendar View
            </TabsTrigger>
            <TabsTrigger value="list" className="flex items-center gap-2">
              <List className="h-4 w-4" />
              List View
            </TabsTrigger>
          </TabsList>

          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <Select value={slotFilter} onValueChange={(value: SlotFilter) => setSlotFilter(value)}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Slots ({generatedSlots.length})</SelectItem>
                <SelectItem value="available">Available Only</SelectItem>
                <SelectItem value="booked">Booked Only</SelectItem>
                <SelectItem value="unavailable">Unavailable Only</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <TabsContent value="calendar" className="space-y-4">
          <Card className="border-border">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg font-semibold text-foreground">
                    {format(currentMonth, "MMMM yyyy")}
                  </CardTitle>
                  <CardDescription>Click on a date to view available slots</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={() => navigateMonth("prev")}>
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentMonth(new Date())}
                    className="hidden md:flex"
                  >
                    Today
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => navigateMonth("next")}>
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-2 mb-4">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                  <div key={day} className="text-center text-sm font-medium text-muted-foreground p-2">
                    {day}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-2">
                {monthDays.map((day) => {
                  const daySlots = getSlotsForDate(day)
                  const stats = getSlotStats(daySlots)
                  const isSelected = selectedDate && isSameDay(day, selectedDate)
                  const hasSlots = daySlots.length > 0
                  const isDayToday = isToday(day)
                  const isDayPast = isPast(day) && !isDayToday

                  return (
                    <Button
                      key={day.toISOString()}
                      variant={isSelected ? "default" : "ghost"}
                      className={`h-16 p-2 flex flex-col items-center justify-center relative transition-all hover:scale-105 ${
                        hasSlots ? "border-primary/20" : ""
                      } ${isDayToday ? "ring-2 ring-primary/50" : ""} ${isDayPast ? "opacity-50" : ""}`}
                      onClick={() => setSelectedDate(day)}
                      disabled={isDayPast}
                    >
                      <span className={`text-sm font-medium ${isDayToday ? "text-primary" : ""}`}>
                        {format(day, "d")}
                      </span>
                      {hasSlots && (
                        <div className="flex gap-1 mt-1">
                          {stats.available > 0 && (
                            <div
                              className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"
                              title="Available slots"
                            />
                          )}
                          {stats.booked > 0 && (
                            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" title="Booked slots" />
                          )}
                          {stats.unavailable > 0 && (
                            <div className="w-1.5 h-1.5 bg-gray-400 rounded-full" title="Unavailable slots" />
                          )}
                        </div>
                      )}
                    </Button>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {selectedDate && (
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <Eye className="h-5 w-5" />
                  Slots for {format(selectedDate, "EEEE, MMMM d, yyyy")}
                </CardTitle>
                <CardDescription>
                  {selectedDateSlots.length} slot{selectedDateSlots.length !== 1 ? "s" : ""} found
                  {isToday(selectedDate) && " (Today)"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <SlotList slots={selectedDateSlots} />
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="list" className="space-y-4">
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground">
                <List className="h-5 w-5" />
                All Appointment Slots
              </CardTitle>
              <CardDescription>
                Showing {filteredSlots.length} of {generatedSlots.length} total slots
              </CardDescription>
            </CardHeader>
            <CardContent>
              <SlotList {...slotListProps} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

interface SlotListProps {
  slots: TimeSlot[]
  showDate?: boolean
}

function SlotList({ slots, showDate = false }: SlotListProps) {
  const groupedSlots = useMemo(() => {
    if (!showDate) return { "": slots }

    return slots.reduce(
      (groups, slot) => {
        const date = format(parseISO(slot.startTime), "yyyy-MM-dd")
        if (!groups[date]) groups[date] = []
        groups[date].push(slot)
        return groups
      },
      {} as Record<string, TimeSlot[]>,
    )
  }, [slots, showDate])

  if (slots.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <Clock className="h-8 w-8 mx-auto mb-2 opacity-50" />
        <p>No slots found for the selected criteria</p>
        <p className="text-xs mt-1">Try adjusting your filter or generate more slots</p>
      </div>
    )
  }

  return (
    <div className="space-y-4 max-h-96 overflow-y-auto">
      {Object.entries(groupedSlots).map(([date, dateSlots]) => (
        <div key={date || "single"} className="space-y-2">
          {showDate && date && (
            <h4 className="text-sm font-medium text-foreground border-b border-border pb-1 sticky top-0 bg-background">
              {format(parseISO(date), "EEEE, MMMM d, yyyy")}
              {isToday(parseISO(date)) && (
                <Badge variant="outline" className="ml-2 text-xs">
                  Today
                </Badge>
              )}
            </h4>
          )}
          <div className="space-y-2">
            {dateSlots
              .sort((a, b) => parseISO(a.startTime).getTime() - parseISO(b.startTime).getTime())
              .map((slot) => (
                <div
                  key={slot.id}
                  className="flex items-center justify-between p-3 bg-card rounded-lg border border-border hover:bg-muted/50 transition-all hover:shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <div className="font-medium text-sm text-card-foreground">
                        {format(parseISO(slot.startTime), "h:mm a")} - {format(parseISO(slot.endTime), "h:mm a")}
                      </div>
                      {showDate && (
                        <div className="text-xs text-muted-foreground">
                          {format(parseISO(slot.startTime), "MMM d, yyyy")}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Users className="h-3 w-3" />
                      <span>
                        {slot.bookedCount}/{slot.capacity}
                      </span>
                    </div>
                    <Badge
                      variant={slot.isBooked ? "destructive" : slot.isAvailable ? "default" : "secondary"}
                      className="text-xs transition-colors"
                    >
                      {slot.isBooked ? "Booked" : slot.isAvailable ? "Available" : "Unavailable"}
                    </Badge>
                  </div>
                </div>
              ))}
          </div>
        </div>
      ))}
    </div>
  )
}
