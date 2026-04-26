import {
  DollarSign,
  Zap,
  Calendar,
  Star,
  TrendingUp,
  Battery,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import {
  hostStats,
  hostBookings,
  formatCurrency,
  formatDate,
} from "@/lib/mock-data";

/**
 * Host Dashboard
 * 
 * Shows earnings, upcoming bookings, and statistics for hosts.
 * Uses mock data - all static for now.
 * 
 * TODO: Replace mock data with API calls to:
 * - Fetch host statistics
 * - Fetch upcoming bookings
 * - Fetch earnings data for charts
 */
export default function HostDashboardPage() {
  return (
    <div className="min-h-screen px-4 py-8">
      <div className="mx-auto max-w-6xl">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold text-foreground">
            Host Dashboard
          </h1>
          <p className="text-muted-foreground">
            Welcome back! Here&apos;s how your charger is performing.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Total Earnings */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Earnings</p>
                  <p className="text-2xl font-bold text-foreground">
                    {formatCurrency(hostStats.totalEarnings)}
                  </p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <DollarSign className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div className="mt-4 flex items-center gap-1 text-sm text-primary">
                <TrendingUp className="h-4 w-4" />
                <span>+12% from last month</span>
              </div>
            </CardContent>
          </Card>

          {/* This Month */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">This Month</p>
                  <p className="text-2xl font-bold text-foreground">
                    {formatCurrency(hostStats.monthlyEarnings)}
                  </p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div className="mt-4 text-sm text-muted-foreground">
                {hostBookings.filter((b) => b.status === "upcoming").length}{" "}
                sessions scheduled
              </div>
            </CardContent>
          </Card>

          {/* Total Sessions */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Sessions</p>
                  <p className="text-2xl font-bold text-foreground">
                    {hostStats.totalSessions}
                  </p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div className="mt-4 text-sm text-muted-foreground">
                {hostStats.totalKwhDelivered.toLocaleString()} kWh delivered
              </div>
            </CardContent>
          </Card>

          {/* Average Rating */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Average Rating</p>
                  <p className="text-2xl font-bold text-foreground">
                    {hostStats.averageRating}
                  </p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Star className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div className="mt-4 flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-4 w-4 ${
                      star <= Math.round(hostStats.averageRating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-muted"
                    }`}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Upcoming Bookings */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Upcoming Bookings
                </CardTitle>
              </CardHeader>
              <CardContent>
                {hostBookings.length === 0 ? (
                  <div className="py-8 text-center text-muted-foreground">
                    No upcoming bookings
                  </div>
                ) : (
                  <div className="space-y-4">
                    {hostBookings.map((booking) => (
                      <div
                        key={booking.id}
                        className="flex items-center gap-4 rounded-lg border p-4"
                      >
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-primary/10 text-primary">
                            {booking.hostName
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <p className="font-medium text-foreground">
                            {booking.hostName}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {formatDate(booking.date)} at {booking.timeSlot}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-primary">
                            {formatCurrency(booking.totalCost)}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {booking.duration}h • {booking.estimatedKwh} kWh
                          </p>
                        </div>
                        <Badge
                          variant={
                            booking.status === "upcoming"
                              ? "default"
                              : "secondary"
                          }
                          className="capitalize"
                        >
                          {booking.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                )}

                {/* TODO: Add pagination for bookings list */}
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions & Info */}
          <div className="lg:col-span-1">
            {/* Charger Status */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Battery className="h-5 w-5" />
                  Charger Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-muted-foreground">Status</span>
                  <Badge className="bg-primary/10 text-primary">Online</Badge>
                </div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-muted-foreground">Type</span>
                  <span className="font-medium">Level 2</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Output</span>
                  <span className="font-medium">7.2 kW</span>
                </div>

                <Separator className="my-4" />

                <p className="text-sm text-muted-foreground">
                  Your charger has been online for 30 days straight.
                  {/* TODO: Add actual uptime tracking */}
                </p>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Energy Impact</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="rounded-lg bg-primary/10 p-4 text-center">
                    <p className="text-3xl font-bold text-primary">
                      {(hostStats.totalKwhDelivered * 0.85).toFixed(0)}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      lbs of CO2 saved
                    </p>
                  </div>
                  <div className="rounded-lg bg-muted/50 p-4 text-center">
                    <p className="text-3xl font-bold text-foreground">
                      {(hostStats.totalKwhDelivered / 3.5).toFixed(0)}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      equivalent miles powered
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-center text-sm text-muted-foreground">
                  Thank you for contributing to a greener future!
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
