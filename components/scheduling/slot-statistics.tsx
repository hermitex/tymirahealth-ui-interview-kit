"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { BarChart3, Calendar } from "lucide-react"
import { useSchedulingStore } from "@/lib/stores/scheduling-store"
import { format, parseISO, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay } from "date-fns"
import { useMemo } from "react"

export function SlotStatistics() {
  const { generatedSlots, selectedDateRange } = useSchedulingStore()
 
  const stats = useMemo(() => {
    const available = generatedSlots.filter((slot) => slot.isAvailable && !slot.isBooked).length
    const booked = generatedSlots.filter((slot) => slot.isBooked).length
    const unavailable = generatedSlots.filter((slot) => !slot.isAvailable).length
    const total = generatedSlots.length

    const utilizationRate = total > 0 ? Math.round((booked / total) * 100) : 0
    const availabilityRate = total > 0 ? Math.round((available / total) * 100) : 0

    return {
      available,
      booked,
      unavailable,
      total,
      utilizationRate,
      availabilityRate,
    }
  }, [generatedSlots])

  const weeklyBreakdown = useMemo(() => {
    if (!selectedDateRange.startDate || !selectedDateRange.endDate) return []

    const startDate = parseISO(selectedDateRange.startDate)
    const endDate = parseISO(selectedDateRange.endDate)
    const weekStart = startOfWeek(startDate)
    const weekEnd = endOfWeek(endDate)
    const days = eachDayOfInterval({ start: weekStart, end: weekEnd })

    return days.map((day) => {
      const daySlots = generatedSlots.filter((slot) => isSameDay(parseISO(slot.startTime), day))
      const dayStats = {
        date: day,
        available: daySlots.filter((slot) => slot.isAvailable && !slot.isBooked).length,
        booked: daySlots.filter((slot) => slot.isBooked).length,
        unavailable: daySlots.filter((slot) => !slot.isAvailable).length,
        total: daySlots.length,
      }
      return dayStats
    })
  }, [generatedSlots, selectedDateRange])

  if (generatedSlots.length === 0) {
    return (
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-foreground">
            <BarChart3 className="h-5 w-5" />
            Slot Statistics
          </CardTitle>
          <CardDescription>Generate slots to view statistics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <BarChart3 className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p>No data available</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Overall Statistics */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-foreground">
            <BarChart3 className="h-5 w-5" />
            Overall Statistics
          </CardTitle>
          <CardDescription>Summary of all generated appointment slots</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
              <div className="text-2xl font-bold text-green-700 dark:text-green-400">{stats.available}</div>
              <div className="text-sm text-green-600 dark:text-green-500 font-medium">Available</div>
            </div>
            <div className="text-center p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <div className="text-2xl font-bold text-blue-700 dark:text-blue-400">{stats.booked}</div>
              <div className="text-sm text-blue-600 dark:text-blue-500 font-medium">Booked</div>
            </div>
            <div className="text-center p-4 bg-gray-50 dark:bg-gray-950/20 rounded-lg border border-gray-200 dark:border-gray-800">
              <div className="text-2xl font-bold text-gray-700 dark:text-gray-400">{stats.unavailable}</div>
              <div className="text-sm text-gray-600 dark:text-gray-500 font-medium">Unavailable</div>
            </div>
            <div className="text-center p-4 bg-primary/5 rounded-lg border border-primary/20">
              <div className="text-2xl font-bold text-primary">{stats.total}</div>
              <div className="text-sm text-primary/80 font-medium">Total Slots</div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">Utilization Rate</span>
                <Badge variant="outline">{stats.utilizationRate}%</Badge>
              </div>
              <Progress value={stats.utilizationRate} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">Availability Rate</span>
                <Badge variant="outline">{stats.availabilityRate}%</Badge>
              </div>
              <Progress value={stats.availabilityRate} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Weekly Breakdown */}
      {weeklyBreakdown.length > 0 && (
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <Calendar className="h-5 w-5" />
              Daily Breakdown
            </CardTitle>
            <CardDescription>Slot distribution across the selected date range</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {weeklyBreakdown.map((day) => (
                <div key={day.date.toISOString()} className="flex items-center gap-4 p-3 bg-muted/30 rounded-lg">
                  <div className="min-w-0 flex-1">
                    <div className="font-medium text-sm text-foreground">{format(day.date, "EEEE, MMM d")}</div>
                    <div className="text-xs text-muted-foreground">{day.total} total slots</div>
                  </div>
                  <div className="flex items-center gap-2">
                    {day.available > 0 && (
                      <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                        {day.available} available
                      </Badge>
                    )}
                    {day.booked > 0 && (
                      <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700 border-blue-200">
                        {day.booked} booked
                      </Badge>
                    )}
                    {day.unavailable > 0 && (
                      <Badge variant="outline" className="text-xs bg-gray-50 text-gray-700 border-gray-200">
                        {day.unavailable} unavailable
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
