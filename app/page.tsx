import { SchedulingDashboard } from "@/components/scheduling/scheduling-dashboard"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Tymira360 Scheduling</h1>
          <p className="text-muted-foreground">Manage provider schedules and generate appointment slots</p>
        </div>
        <SchedulingDashboard />
      </div>
    </main>
  )
}
