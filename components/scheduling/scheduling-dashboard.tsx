"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Calendar, Clock, Settings, Users, AlertCircle, BarChart3 } from "lucide-react"
import { useSchedulingStore } from "@/lib/stores/scheduling-store"
import { ProviderSelector } from "./provider-selector"
import { WeeklyScheduleEditor } from "./weekly-schedule-editor"
import { SlotGeneration } from "./slot-generation"
import { SlotCalendar } from "./slot-calendar"
import { SlotStatistics } from "./slot-statistics"
import { ErrorBoundary } from "./error-boundary"

export function SchedulingDashboard() {
  const { selectedProviderId } = useSchedulingStore()

  return (
    <ErrorBoundary>
      <div className="space-y-6">
        <ProviderSelector />

        <Tabs defaultValue="schedule" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="schedule" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              <span className="hidden sm:inline">Schedule Setup</span>
              <span className="sm:hidden">Setup</span>
            </TabsTrigger>
            <TabsTrigger value="slots" className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span className="hidden sm:inline">Generate Slots</span>
              <span className="sm:hidden">Generate</span>
            </TabsTrigger>
            <TabsTrigger value="calendar" className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span className="hidden sm:inline">View Calendar</span>
              <span className="sm:hidden">Calendar</span>
            </TabsTrigger>
            <TabsTrigger value="statistics" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              <span className="hidden sm:inline">Statistics</span>
              <span className="sm:hidden">Stats</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="schedule" className="space-y-4">
            {!selectedProviderId ? (
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>Please select a provider above to manage their schedule.</AlertDescription>
              </Alert>
            ) : (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Weekly Schedule Management
                  </CardTitle>
                  <CardDescription>Set up weekly availability and capacity for the selected provider</CardDescription>
                </CardHeader>
                <CardContent>
                  <ErrorBoundary>
                    <WeeklyScheduleEditor />
                  </ErrorBoundary>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="slots" className="space-y-4">
            <ErrorBoundary>
              <SlotGeneration />
            </ErrorBoundary>
          </TabsContent>

          <TabsContent value="calendar" className="space-y-4">
            <ErrorBoundary>
              <SlotCalendar />
            </ErrorBoundary>
          </TabsContent>

          <TabsContent value="statistics" className="space-y-4">
            <ErrorBoundary>
              <SlotStatistics />
            </ErrorBoundary>
          </TabsContent>
        </Tabs>
      </div>
    </ErrorBoundary>
  )
}
