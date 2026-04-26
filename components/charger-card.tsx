import Link from "next/link";
import { MapPin, Zap, Star } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { formatCurrency, type Charger } from "@/lib/mock-data";

/**
 * ChargerCard Component
 * 
 * Displays a summary of a charger listing.
 * Used on the charger listings page.
 */
interface ChargerCardProps {
  charger: Charger;
}

export function ChargerCard({ charger }: ChargerCardProps) {
  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-lg">
      <CardContent className="p-4">
        {/* Host Info */}
        <div className="mb-3 flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarFallback className="bg-primary/10 text-primary">
              {charger.hostAvatar}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium text-foreground">{charger.hostName}</p>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
              <span>{charger.rating}</span>
              <span>({charger.reviewCount} reviews)</span>
            </div>
          </div>
        </div>

        {/* Location */}
        <div className="mb-3 flex items-start gap-2 text-sm text-muted-foreground">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{charger.address}</span>
        </div>

        {/* Charger Details */}
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <Badge variant="secondary" className="gap-1">
            <Zap className="h-3 w-3" />
            {charger.chargerType}
          </Badge>
          <Badge variant="outline">{charger.powerOutput} kW</Badge>
          <Badge variant="outline">{charger.distance} mi away</Badge>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-bold text-primary">
            {formatCurrency(charger.pricePerKwh)}
          </span>
          <span className="text-sm text-muted-foreground">/ kWh</span>
        </div>
      </CardContent>

      <CardFooter className="border-t bg-muted/30 p-4">
        <Button asChild className="w-full">
          <Link href={`/chargers/${charger.id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
