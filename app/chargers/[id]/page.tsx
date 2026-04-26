import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MapPin,
  Zap,
  Star,
  Clock,
  Wifi,
  Car,
  Coffee,
  Sun,
  Shield,
  ArrowLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { getChargerById, formatCurrency, formatDate } from "@/lib/mock-data";

/**
 * Charger Detail Page
 * 
 * Shows full information about a specific charger.
 * Displays availability slots and booking CTA.
 * 
 * TODO: Replace getChargerById with API call
 */

// Map amenity names to icons
const amenityIcons: Record<string, React.ReactNode> = {
  WiFi: <Wifi className="h-4 w-4" />,
  "Covered Parking": <Car className="h-4 w-4" />,
  Restroom: <Shield className="h-4 w-4" />,
  "Solar Powered": <Sun className="h-4 w-4" />,
  "Pet Friendly": <Shield className="h-4 w-4" />,
  "Fast Charging": <Zap className="h-4 w-4" />,
  "Coffee Available": <Coffee className="h-4 w-4" />,
  Workspace: <Shield className="h-4 w-4" />,
  "Budget Friendly": <Shield className="h-4 w-4" />,
  "Quiet Area": <Shield className="h-4 w-4" />,
  "Garden Access": <Shield className="h-4 w-4" />,
  "EV Enthusiast": <Zap className="h-4 w-4" />,
  "Security Camera": <Shield className="h-4 w-4" />,
  "Well Lit": <Sun className="h-4 w-4" />,
};

interface ChargerDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function ChargerDetailPage({ params }: ChargerDetailPageProps) {
  const { id } = await params;
  
  // TODO: Replace with API call: const charger = await fetchCharger(id)
  const charger = getChargerById(id);

  if (!charger) {
    notFound();
  }

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="mx-auto max-w-4xl">
        {/* Back Button */}
        <Link
          href="/chargers"
          className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to listings
        </Link>

        {/* Main Content Grid */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Left Column - Charger Info */}
          <div className="lg:col-span-2">
            {/* Host Header */}
            <Card className="mb-6">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarFallback className="bg-primary/10 text-lg text-primary">
                      {charger.hostAvatar}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h1 className="mb-1 text-2xl font-bold text-foreground">
                      {charger.hostName}&apos;s Charger
                    </h1>
                    <div className="mb-2 flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{charger.address}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{charger.rating}</span>
                        <span className="text-muted-foreground">
                          ({charger.reviewCount} reviews)
                        </span>
                      </div>
                      <Badge variant="secondary" className="gap-1">
                        <Zap className="h-3 w-3" />
                        {charger.chargerType}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Charger Specs */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Charger Specifications</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  <div className="rounded-lg bg-muted/50 p-4 text-center">
                    <p className="text-2xl font-bold text-primary">
                      {charger.powerOutput}
                    </p>
                    <p className="text-sm text-muted-foreground">kW Output</p>
                  </div>
                  <div className="rounded-lg bg-muted/50 p-4 text-center">
                    <p className="text-2xl font-bold text-primary">
                      {charger.chargerType}
                    </p>
                    <p className="text-sm text-muted-foreground">Charger Type</p>
                  </div>
                  <div className="rounded-lg bg-muted/50 p-4 text-center">
                    <p className="text-2xl font-bold text-primary">
                      {charger.distance}
                    </p>
                    <p className="text-sm text-muted-foreground">Miles Away</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Description */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>About This Charger</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="leading-relaxed text-muted-foreground">
                  {charger.description}
                </p>
              </CardContent>
            </Card>

            {/* Amenities */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Amenities</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  {charger.amenities.map((amenity) => (
                    <Badge
                      key={amenity}
                      variant="outline"
                      className="gap-2 px-3 py-2"
                    >
                      {amenityIcons[amenity] || <Shield className="h-4 w-4" />}
                      {amenity}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Availability */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Availability
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {charger.availability.slice(0, 5).map((day) => (
                    <div key={day.date}>
                      <p className="mb-2 font-medium text-foreground">
                        {formatDate(day.date)}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {day.slots.map((slot) => (
                          <Badge
                            key={slot.time}
                            variant={slot.available ? "secondary" : "outline"}
                            className={
                              slot.available
                                ? "bg-primary/10 text-primary"
                                : "text-muted-foreground line-through"
                            }
                          >
                            {slot.time}
                          </Badge>
                        ))}
                      </div>
                      <Separator className="mt-4" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Booking Card */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Book This Charger</CardTitle>
              </CardHeader>
              <CardContent>
                {/* Price */}
                <div className="mb-6 text-center">
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl font-bold text-primary">
                      {formatCurrency(charger.pricePerKwh)}
                    </span>
                    <span className="text-muted-foreground">/ kWh</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Estimated: {formatCurrency(charger.pricePerKwh * 30)} for
                    30 kWh
                  </p>
                </div>

                <Separator className="my-4" />

                {/* Quick Info */}
                <div className="mb-6 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Power Output</span>
                    <span className="font-medium">{charger.powerOutput} kW</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Charger Type</span>
                    <span className="font-medium">{charger.chargerType}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Distance</span>
                    <span className="font-medium">{charger.distance} miles</span>
                  </div>
                </div>

                {/* Book Button */}
                <Button asChild className="w-full" size="lg">
                  <Link href={`/chargers/${charger.id}/book`}>
                    Book Charging Session
                  </Link>
                </Button>

                <p className="mt-4 text-center text-xs text-muted-foreground">
                  You won&apos;t be charged until after your session
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
