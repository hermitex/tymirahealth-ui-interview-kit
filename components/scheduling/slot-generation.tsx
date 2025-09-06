"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Separator } from "@/components/ui/separator"
import { Calendar, Clock, Zap, AlertCircle, CheckCircle2, Users, Loader2, WifiOff } from "lucide-react"
import { useSchedulingStore } from "@/lib/stores/scheduling-store"
import { useMockGenerateSlots } from "@/lib/hooks/use-scheduling-queries"
import { format, parseISO, addDays, differenceInDays } from "date-fns"
import { SlotListSkeleton } from "@/components/ui/loading-skeleton"

export function SlotGeneration() {
  const {
    selectedProviderId,
    scheduleEntries,
    generatedSlots,
    selectedDateRange,
    setDateRange,
    isLoading,
    error,
    clearError,
  } = useSchedulingStore()

  const generateSlotsMutation = useMockGenerateSlots()

  const [localStartDate, setLocalStartDate] = useState(selectedDateRange.startDate || format(new Date(), "yyyy-MM-dd"))
  const [localEndDate, setLocalEndDate] = useState(
    selectedDateRange.endDate || format(addDays(new Date(), 7), "yyyy-MM-dd"),
  )
  const [validationErrors, setValidationErrors] = useState<string[]>([])

  const validateDateRange = () => {
    const errors: string[] = []
    const today = new Date()
    const start = new Date(localStartDate)
    const end = new Date(localEndDate)

    if (start < today) {
      errors.push("Start date cannot be in the past")
    }

    if (end < start) {
      errors.push("End date must be after start date")
    }

    const daysDiff = differenceInDays(end, start)
    if (daysDiff > 90) {
      errors.push("Date range cannot exceed 90 days")
    }

    if (daysDiff < 1) {
      errors.push("Date range must be at least 1 day")
    }

    setValidationErrors(errors)
    return errors.length === 0
  }

  const handleDateRangeChange = () => {
    if (validateDateRange()) {
      setDateRange(localStartDate, localEndDate)
      clearError()
    }
  }

  const handleGenerateSlots = async () => {
    if (!selectedProviderId || !localStartDate || !localEndDate) return

    if (!validateDateRange()) return

    // Update the store with selected date range
    setDateRange(localStartDate, localEndDate)
    clearError()

    // Generate slots via API
    try {
      await generateSlotsMutation.mutateAsync({
        provider_id: selectedProviderId,
        start_date: localStartDate,
        end_date: localEndDate,
      })
    } catch (error) {
      console.error("Failed to generate slots:", error)
    }
  }

  const canGenerate =
    selectedProviderId && localStartDate && localEndDate && scheduleEntries.length > 0 && validationErrors.length === 0

  const isDateRangeValid = localStartDate && localEndDate && localStartDate <= localEndDate

  const getSlotStats = () => {
    const available = generatedSlots.filter((slot) => slot.isAvailable && !slot.isBooked).length
    const booked = generatedSlots.filter((slot) => slot.isBooked).length
    const unavailable = generatedSlots.filter((slot) => !slot.isAvailable).length

    return { available, booked, unavailable, total: generatedSlots.length }
  }

  const stats = getSlotStats()

  const handleRetry = () => {
    clearError()
    if (canGenerate) {
      handleGenerateSlots()
    }
  }

  return (
    <div className="space-y-6">
      {/* Date Range Selection */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-foreground">
            <Calendar className="h-5 w-5" />
            Date Range Selection
          </CardTitle>
          <CardDescription>Choose the date range for slot generation (maximum 90 days)</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="start-date" className="text-sm font-medium">
                Start Date
              </Label>
              <Input
                id="start-date"
                type="date"
                value={localStartDate}
                onChange={(e) => {
                  setLocalStartDate(e.target.value)
                  setValidationErrors([])
                }}
                min={format(new Date(), "yyyy-MM-dd")}
                className={validationErrors.some((e) => e.includes("Start date")) ? "border-destructive" : ""}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="end-date" className="text-sm font-medium">
                End Date
              </Label>
              <Input
                id="end-date"
                type="date"
                value={localEndDate}
                onChange={(e) => {
                  setLocalEndDate(e.target.value)
                  setValidationErrors([])
                }}
                min={localStartDate}
                className={validationErrors.some((e) => e.includes("End date")) ? "border-destructive" : ""}
              />
            </div>
          </div>

          {validationErrors.length > 0 && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                <ul className="list-disc list-inside space-y-1">
                  {validationErrors.map((error, index) => (
                    <li key={index}>{error}</li>
                  ))}
                </ul>
              </AlertDescription>
            </Alert>
          )}

          <div className="flex items-center gap-2 pt-2">
            <Button
              onClick={handleDateRangeChange}
              variant="outline"
              size="sm"
              disabled={!isDateRangeValid || validationErrors.length > 0}
            >
              Update Date Range
            </Button>
            {selectedDateRange.startDate && selectedDateRange.endDate && (
              <Badge variant="secondary" className="text-xs">
                {format(parseISO(selectedDateRange.startDate), "MMM d")} -{" "}
                {format(parseISO(selectedDateRange.endDate), "MMM d, yyyy")}
                <span className="ml-1 text-muted-foreground">
                  ({differenceInDays(parseISO(selectedDateRange.endDate), parseISO(selectedDateRange.startDate)) + 1}{" "}
                  days)
                </span>
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Generation Controls */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-foreground">
            <Zap className="h-5 w-5" />
            Generate Appointment Slots
          </CardTitle>
          <CardDescription>Create available appointment slots based on your weekly schedule</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {!selectedProviderId && (
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>Please select a provider to generate slots.</AlertDescription>
            </Alert>
          )}

          {selectedProviderId && scheduleEntries.length === 0 && (
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                No schedule entries found. Please set up your weekly schedule first in the Schedule Setup tab.
              </AlertDescription>
            </Alert>
          )}

          {selectedProviderId && scheduleEntries.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-2 text-sm">
                  <Users className="h-4 w-4 text-primary" />
                  <span className="font-medium">Schedule blocks configured:</span>
                  <Badge variant="outline">{scheduleEntries.length}</Badge>
                </div>
              </div>

              <Button
                onClick={handleGenerateSlots}
                disabled={!canGenerate || isLoading || generateSlotsMutation.isPending}
                className="w-full md:w-auto"
                size="lg"
              >
                {isLoading || generateSlotsMutation.isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Generating Slots...
                  </>
                ) : (
                  <>
                    <Zap className="h-4 w-4 mr-2" />
                    Generate Slots
                  </>
                )}
              </Button>
            </div>
          )}

          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription className="flex items-center justify-between">
                <span>{error}</span>
                <Button onClick={handleRetry} variant="outline" size="sm" className="ml-4 bg-transparent">
                  <WifiOff className="h-3 w-3 mr-1" />
                  Retry
                </Button>
              </AlertDescription>
            </Alert>
          )}

          {generateSlotsMutation.isError && (
            <Alert variant="destructive">
              <WifiOff className="h-4 w-4" />
              <AlertDescription>Network error occurred. Please check your connection and try again.</AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Generated Slots Summary */}
      {(isLoading || generateSlotsMutation.isPending) && (
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <Loader2 className="h-5 w-5 animate-spin" />
              Generating Slots...
            </CardTitle>
            <CardDescription>Please wait while we create your appointment slots</CardDescription>
          </CardHeader>
          <CardContent>
            <SlotListSkeleton />
          </CardContent>
        </Card>
      )}

      {generatedSlots.length > 0 && !isLoading && !generateSlotsMutation.isPending && (
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <CheckCircle2 className="h-5 w-5 text-green-600" />
              Generated Slots Summary
            </CardTitle>
            <CardDescription>Successfully generated {stats.total} slots for the selected date range</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-3 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800 transition-colors hover:bg-green-100 dark:hover:bg-green-950/30">
                <div className="text-2xl font-bold text-green-700 dark:text-green-400">{stats.available}</div>
                <div className="text-xs text-green-600 dark:text-green-500 font-medium">Available</div>
              </div>
              <div className="text-center p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800 transition-colors hover:bg-blue-100 dark:hover:bg-blue-950/30">
                <div className="text-2xl font-bold text-blue-700 dark:text-blue-400">{stats.booked}</div>
                <div className="text-xs text-blue-600 dark:text-blue-500 font-medium">Booked</div>
              </div>
              <div className="text-center p-3 bg-gray-50 dark:bg-gray-950/20 rounded-lg border border-gray-200 dark:border-gray-800 transition-colors hover:bg-gray-100 dark:hover:bg-gray-950/30">
                <div className="text-2xl font-bold text-gray-700 dark:text-gray-400">{stats.unavailable}</div>
                <div className="text-xs text-gray-600 dark:text-gray-500 font-medium">Unavailable</div>
              </div>
              <div className="text-center p-3 bg-primary/5 rounded-lg border border-primary/20 transition-colors hover:bg-primary/10">
                <div className="text-2xl font-bold text-primary">{stats.total}</div>
                <div className="text-xs text-primary/80 font-medium">Total Slots</div>
              </div>
            </div>

            <Separator />

            <div className="space-y-2">
              <h4 className="text-sm font-medium text-foreground">Recent Slots Preview</h4>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {generatedSlots.slice(0, 5).map((slot) => (
                  <div
                    key={slot.id}
                    className="flex items-center justify-between p-2 bg-card rounded border border-border text-sm transition-colors hover:bg-muted/50"
                  >
                    <div className="flex items-center gap-3">
                      <Clock className="h-3 w-3 text-muted-foreground" />
                      <span className="font-medium">
                        {format(parseISO(slot.startTime), "MMM d, h:mm a")} - {format(parseISO(slot.endTime), "h:mm a")}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={slot.isBooked ? "destructive" : slot.isAvailable ? "default" : "secondary"}
                        className="text-xs"
                      >
                        {slot.isBooked ? "Booked" : slot.isAvailable ? "Available" : "Unavailable"}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {slot.bookedCount}/{slot.capacity}
                      </span>
                    </div>
                  </div>
                ))}
                {generatedSlots.length > 5 && (
                  <div className="text-center text-xs text-muted-foreground py-2">
                    ... and {generatedSlots.length - 5} more slots
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
