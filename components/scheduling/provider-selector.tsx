"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { User, Stethoscope } from "lucide-react"
import { useSchedulingStore } from "@/lib/stores/scheduling-store"

// Mock provider data - in real app this would come from API
const MOCK_PROVIDERS = [
  { id: "provider-1", name: "Dr. Sarah Johnson", specialty: "Cardiology", status: "active" },
  { id: "provider-2", name: "Dr. Michael Chen", specialty: "Pediatrics", status: "active" },
  { id: "provider-3", name: "Dr. Emily Rodriguez", specialty: "Dermatology", status: "active" },
  { id: "provider-4", name: "Dr. James Wilson", specialty: "Orthopedics", status: "active" },
]

export function ProviderSelector() {
  const { selectedProviderId, setSelectedProvider } = useSchedulingStore()
  const [customProviderId, setCustomProviderId] = useState("")

  const selectedProvider = MOCK_PROVIDERS.find((p) => p.id === selectedProviderId)

  const handleProviderSelect = (providerId: string) => {
    setSelectedProvider(providerId)
  }

  const handleCustomProviderSubmit = () => {
    if (customProviderId.trim()) {
      setSelectedProvider(customProviderId.trim())
      setCustomProviderId("")
    }
  }

  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-foreground">
          <User className="h-5 w-5" />
          Provider Selection
        </CardTitle>
        <CardDescription>Choose a provider to manage their schedule</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          <Label className="text-sm font-medium">Select from existing providers:</Label>
          <Select value={selectedProviderId || ""} onValueChange={handleProviderSelect}>
            <SelectTrigger>
              <SelectValue placeholder="Choose a provider..." />
            </SelectTrigger>
            <SelectContent>
              {MOCK_PROVIDERS.map((provider) => (
                <SelectItem key={provider.id} value={provider.id}>
                  <div className="flex items-center gap-2">
                    <Stethoscope className="h-4 w-4" />
                    <span>{provider.name}</span>
                    <Badge variant="outline" className="text-xs">
                      {provider.specialty}
                    </Badge>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">Or</span>
          </div>
        </div>

        <div className="space-y-3">
          <Label htmlFor="custom-provider" className="text-sm font-medium">
            Enter custom provider ID:
          </Label>
          <div className="flex gap-2">
            <Input
              id="custom-provider"
              placeholder="e.g., provider-123"
              value={customProviderId}
              onChange={(e) => setCustomProviderId(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleCustomProviderSubmit()}
            />
            <Button onClick={handleCustomProviderSubmit} disabled={!customProviderId.trim()}>
              Select
            </Button>
          </div>
        </div>

        {selectedProvider && (
          <div className="mt-4 p-3 bg-primary/5 rounded-lg border border-primary/20">
            <div className="flex items-center gap-2 text-sm">
              <Stethoscope className="h-4 w-4 text-primary" />
              <span className="font-medium">Selected:</span>
              <span>{selectedProvider.name}</span>
              <Badge variant="secondary" className="text-xs">
                {selectedProvider.specialty}
              </Badge>
            </div>
          </div>
        )}

        {selectedProviderId && !selectedProvider && (
          <div className="mt-4 p-3 bg-accent/5 rounded-lg border border-accent/20">
            <div className="flex items-center gap-2 text-sm">
              <User className="h-4 w-4 text-accent" />
              <span className="font-medium">Custom Provider ID:</span>
              <span className="font-mono text-xs bg-muted px-2 py-1 rounded">{selectedProviderId}</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
