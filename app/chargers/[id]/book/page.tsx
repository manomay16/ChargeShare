"use client";

import { useState, use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Zap,
  MapPin,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  getChargerById,
  formatCurrency,
  formatDate,
} from "@/lib/mock-data";

/**
 * Booking Page
 * 
 * Allows users to select a date and time slot to book a charging session.
 * Uses local state only - no backend integration yet.
 * 
 * IMPORTANT: This is where you'll add API calls later to:
 * 1. Check real-time availability
 * 2. Create a booking
 * 3. Process payment
 */

interface BookingPageProps {
  params: Promise<{ id: string }>;
}

export default function BookingPage({ params }: BookingPageProps) {
  const { id } = use(params);
  const router = useRouter();

  // Local state for booking form
  // TODO: Replace with form library (react-hook-form) if validation becomes complex
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [duration, setDuration] = useState<number>(2); // Default 2 hours
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingComplete, setBookingComplete] = useState(false);

  // Get charger data
  // TODO: Replace with API call: const { data: charger } = useSWR(`/api/chargers/${id}`)
  const charger = getChargerById(id);

  if (!charger) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Charger not found</p>
      </div>
    );
  }

  // Calculate estimated cost
  const estimatedKwh = charger.powerOutput * duration;
  const estimatedCost = estimatedKwh * charger.pricePerKwh;

  // Handle booking submission
  const handleBooking = async () => {
    if (!selectedDate || !selectedTime) {
      // TODO: Add proper form validation with error messages
      alert("Please select a date and time slot");
      return;
    }

    setIsSubmitting(true);

    // TODO: Replace with actual API call
    // Example:
    // const response = await fetch('/api/bookings', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({
    //     chargerId: id,
    //     date: selectedDate,
    //     timeSlot: selectedTime,
    //     duration: duration,
    //     estimatedKwh: estimatedKwh,
    //     estimatedCost: estimatedCost,
    //   }),
    // });
    //
    // if (response.ok) {
    //   const booking = await response.json();
    //   router.push(`/bookings/${booking.id}/confirmation`);
    // }

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setBookingComplete(true);
  };

  // Show confirmation screen after booking
  if (bookingComplete) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <Card className="w-full max-w-md text-center">
          <CardContent className="p-8">
            <div className="mb-6 flex justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <CheckCircle2 className="h-8 w-8 text-primary" />
              </div>
            </div>
            <h1 className="mb-2 text-2xl font-bold text-foreground">
              Booking Confirmed!
            </h1>
            <p className="mb-6 text-muted-foreground">
              Your charging session has been booked with {charger.hostName}.
            </p>

            <div className="mb-6 rounded-lg bg-muted/50 p-4 text-left">
              <div className="mb-2 flex justify-between">
                <span className="text-muted-foreground">Date</span>
                <span className="font-medium">{formatDate(selectedDate!)}</span>
              </div>
              <div className="mb-2 flex justify-between">
                <span className="text-muted-foreground">Time</span>
                <span className="font-medium">{selectedTime}</span>
              </div>
              <div className="mb-2 flex justify-between">
                <span className="text-muted-foreground">Duration</span>
                <span className="font-medium">{duration} hours</span>
              </div>
              <Separator className="my-2" />
              <div className="flex justify-between">
                <span className="text-muted-foreground">Estimated Cost</span>
                <span className="font-bold text-primary">
                  {formatCurrency(estimatedCost)}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <Button asChild>
                <Link href="/chargers">Find More Chargers</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/">Go Home</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="mx-auto max-w-4xl">
        {/* Back Button */}
        <Link
          href={`/chargers/${id}`}
          className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to charger details
        </Link>

        <h1 className="mb-8 text-3xl font-bold text-foreground">
          Book Charging Session
        </h1>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Left Column - Booking Form */}
          <div className="lg:col-span-2">
            {/* Charger Summary */}
            <Card className="mb-6">
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {charger.hostAvatar}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">
                      {charger.hostName}&apos;s Charger
                    </p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      <span>{charger.address}</span>
                    </div>
                  </div>
                  <Badge variant="secondary" className="gap-1">
                    <Zap className="h-3 w-3" />
                    {charger.chargerType}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Date Selection */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Select Date
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  {charger.availability.map((day) => (
                    <Button
                      key={day.date}
                      variant={selectedDate === day.date ? "default" : "outline"}
                      className="min-w-[120px]"
                      onClick={() => {
                        setSelectedDate(day.date);
                        setSelectedTime(null); // Reset time when date changes
                      }}
                    >
                      {formatDate(day.date)}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Time Selection - Only show when date is selected */}
            {selectedDate && (
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    Select Time Slot
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-3">
                    {charger.availability
                      .find((d) => d.date === selectedDate)
                      ?.slots.map((slot) => (
                        <Button
                          key={slot.time}
                          variant={
                            selectedTime === slot.time ? "default" : "outline"
                          }
                          disabled={!slot.available}
                          onClick={() => setSelectedTime(slot.time)}
                          className={
                            !slot.available
                              ? "cursor-not-allowed opacity-50"
                              : ""
                          }
                        >
                          {slot.time}
                        </Button>
                      ))}
                  </div>
                  {/* Info text */}
                  <p className="mt-4 text-sm text-muted-foreground">
                    Unavailable time slots are grayed out.
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Duration Selection */}
            {selectedTime && (
              <Card>
                <CardHeader>
                  <CardTitle>Charging Duration</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-3">
                    {[1, 2, 3, 4].map((hours) => (
                      <Button
                        key={hours}
                        variant={duration === hours ? "default" : "outline"}
                        onClick={() => setDuration(hours)}
                      >
                        {hours} hour{hours > 1 ? "s" : ""}
                      </Button>
                    ))}
                  </div>
                  <p className="mt-4 text-sm text-muted-foreground">
                    Estimated charge: ~{estimatedKwh.toFixed(1)} kWh (based on{" "}
                    {charger.powerOutput} kW output)
                  </p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Column - Booking Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Booking Summary</CardTitle>
              </CardHeader>
              <CardContent>
                {/* Selected Options */}
                <div className="mb-6 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Date</span>
                    <span className="font-medium">
                      {selectedDate ? formatDate(selectedDate) : "Not selected"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Time</span>
                    <span className="font-medium">
                      {selectedTime || "Not selected"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Duration</span>
                    <span className="font-medium">{duration} hours</span>
                  </div>
                </div>

                <Separator className="my-4" />

                {/* Cost Breakdown */}
                <div className="mb-6 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Price per kWh</span>
                    <span>{formatCurrency(charger.pricePerKwh)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Est. Energy</span>
                    <span>{estimatedKwh.toFixed(1)} kWh</span>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Estimated Total</span>
                    <span className="text-xl font-bold text-primary">
                      {formatCurrency(estimatedCost)}
                    </span>
                  </div>
                </div>

                {/* Book Button */}
                <Button
                  className="w-full"
                  size="lg"
                  onClick={handleBooking}
                  disabled={!selectedDate || !selectedTime || isSubmitting}
                >
                  {isSubmitting ? "Processing..." : "Confirm Booking"}
                </Button>

                <p className="mt-4 text-center text-xs text-muted-foreground">
                  Final cost may vary based on actual energy consumed.
                  {/* TODO: Add link to pricing policy */}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
