"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertTriangle, Bus, CheckCircle2 } from "lucide-react"
import { StopAutocomplete } from "@/components/stop-autocomplete"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

type IssueType = "delay" | "closure" | "breakdown" | "accident" | "maintenance"

export function AdminPanel() {
  const [issueType, setIssueType] = useState<IssueType>("delay")
  const [startStop, setStartStop] = useState("")
  const [endStop, setEndStop] = useState("")
  const [vehicleId, setVehicleId] = useState("")
  const [delayMinutes, setDelayMinutes] = useState("")
  const [description, setDescription] = useState("")
  const [showSuccessModal, setShowSuccessModal] = useState(false)

  const showVehicleId = issueType === "breakdown"

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Here you would send the data to your backend
    console.log({
      issueType,
      startStop,
      endStop,
      vehicleId: showVehicleId ? vehicleId : null,
      delayMinutes: issueType === "delay" ? delayMinutes : null,
      description,
      timestamp: new Date().toISOString(),
    })

    setShowSuccessModal(true)

    // Reset form
    setStartStop("")
    setEndStop("")
    setVehicleId("")
    setDelayMinutes("")
    setDescription("")
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-primary rounded-lg">
              <Bus className="h-8 w-8 text-primary-foreground" />
            </div>
            <h1 className="font-sans text-4xl font-bold text-primary">Lajkonik Admin Panel</h1>
          </div>
          <p className="text-muted-foreground text-lg text-balance">
            Report route issues, delays, and vehicle problems to keep passengers informed
          </p>
        </div>

        <Card className="bg-card border-border shadow-xl">
          <CardHeader className="border-b border-border bg-primary/5">
            <CardTitle className="text-card-foreground text-2xl font-bold">Report Route Issue</CardTitle>
            <CardDescription className="text-muted-foreground text-base">
              Fill in the details below to report a problem on the route
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-5 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="start-stop" className="text-card-foreground font-semibold text-base">
                    Starting Stop *
                  </Label>
                  <StopAutocomplete
                    id="start-stop"
                    value={startStop}
                    onValueChange={setStartStop}
                    placeholder="Type to search stops..."
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="end-stop" className="text-card-foreground font-semibold text-base">
                    Ending Stop *
                  </Label>
                  <StopAutocomplete
                    id="end-stop"
                    value={endStop}
                    onValueChange={setEndStop}
                    placeholder="Type to search stops..."
                  />
                </div>
              </div>

              <div className="h-px bg-border" />

              {/* Issue Type Selection */}
              <div className="space-y-3">
                <Label className="text-card-foreground font-semibold text-base">Issue Type *</Label>
                <RadioGroup value={issueType} onValueChange={(value) => setIssueType(value as IssueType)}>
                  <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-secondary/50 transition-colors">
                    <RadioGroupItem value="delay" id="delay" />
                    <Label htmlFor="delay" className="font-normal cursor-pointer text-card-foreground flex-1">
                      Route Delay
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-secondary/50 transition-colors">
                    <RadioGroupItem value="closure" id="closure" />
                    <Label htmlFor="closure" className="font-normal cursor-pointer text-card-foreground flex-1">
                      Route Closure
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-secondary/50 transition-colors">
                    <RadioGroupItem value="breakdown" id="breakdown" />
                    <Label htmlFor="breakdown" className="font-normal cursor-pointer text-card-foreground flex-1">
                      Vehicle Breakdown
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-secondary/50 transition-colors">
                    <RadioGroupItem value="accident" id="accident" />
                    <Label htmlFor="accident" className="font-normal cursor-pointer text-card-foreground flex-1">
                      Traffic Accident
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-secondary/50 transition-colors">
                    <RadioGroupItem value="maintenance" id="maintenance" />
                    <Label htmlFor="maintenance" className="font-normal cursor-pointer text-card-foreground flex-1">
                      Scheduled Maintenance
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              {showVehicleId && (
                <div className="space-y-2 p-4 bg-accent/5 rounded-lg border border-accent/20">
                  <Label htmlFor="vehicle-id" className="text-card-foreground font-semibold text-base">
                    Vehicle ID *
                  </Label>
                  <Input
                    id="vehicle-id"
                    type="text"
                    placeholder="Enter vehicle ID (e.g., BUS-123)"
                    value={vehicleId}
                    onChange={(e) => setVehicleId(e.target.value)}
                    required={showVehicleId}
                    className="bg-background border-accent/30 text-foreground focus:border-accent"
                  />
                  <p className="text-sm text-muted-foreground">Specify which vehicle is experiencing the breakdown</p>
                </div>
              )}

              {/* Delay Minutes - only for delay type */}
              {issueType === "delay" && (
                <div className="space-y-2">
                  <Label htmlFor="delay-minutes" className="text-card-foreground font-semibold text-base">
                    Delay Duration (minutes) *
                  </Label>
                  <Input
                    id="delay-minutes"
                    type="number"
                    min="1"
                    placeholder="Enter delay in minutes"
                    value={delayMinutes}
                    onChange={(e) => setDelayMinutes(e.target.value)}
                    required
                    className="bg-background border-border text-foreground"
                  />
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="description" className="text-card-foreground font-semibold text-base">
                  Problem Details
                </Label>
                <Textarea
                  id="description"
                  placeholder="Provide additional information about the issue..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  className="bg-background border-border text-foreground resize-none"
                />
                <p className="text-sm text-muted-foreground">
                  Include any relevant details that will help inform passengers
                </p>
              </div>

              {/* Warning for closure */}
              {issueType === "closure" && (
                <Alert className="bg-destructive/10 border-destructive/50">
                  <AlertTriangle className="h-4 w-4 text-destructive" />
                  <AlertDescription className="text-foreground font-medium">
                    This will mark the entire route as closed. Passengers will be notified immediately.
                  </AlertDescription>
                </Alert>
              )}

              <Button
                type="submit"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-lg h-12 shadow-lg"
                size="lg"
              >
                Submit Report
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      <Dialog open={showSuccessModal} onOpenChange={setShowSuccessModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="flex items-center justify-center mb-4">
              <div className="p-3 bg-primary/10 rounded-full">
                <CheckCircle2 className="h-12 w-12 text-primary" />
              </div>
            </div>
            <DialogTitle className="text-center text-2xl">Issue Reported Successfully</DialogTitle>
            <DialogDescription className="text-center text-base pt-2">
              The route issue has been submitted to the system and passengers will be notified shortly.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="sm:justify-center">
            <Button
              onClick={() => setShowSuccessModal(false)}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8"
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
