import { Search, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ChargerCard } from "@/components/charger-card";
import { chargers } from "@/lib/mock-data";

/**
 * Charger Listings Page
 * 
 * Displays all available chargers in a grid layout.
 * Uses mock data from lib/mock-data.ts
 * 
 * TODO: Replace mock data with API call to fetch chargers
 * TODO: Add filtering functionality (by price, distance, charger type)
 * TODO: Add search functionality
 */
export default function ChargersPage() {
  return (
    <div className="min-h-screen px-4 py-8">
      <div className="mx-auto max-w-7xl">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold text-foreground">
            Find a Charger
          </h1>
          <p className="text-muted-foreground">
            Browse {chargers.length} chargers near you
          </p>
        </div>

        {/* Search and Filter Bar */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search by location or host name..."
              className="pl-10"
              // TODO: Add search functionality with useState
            />
          </div>

          {/* Filter Button */}
          <Button variant="outline" className="gap-2">
            <SlidersHorizontal className="h-4 w-4" />
            Filters
            {/* TODO: Add filter dropdown/modal with options for:
                - Price range
                - Distance
                - Charger type (Level 1, Level 2, DC Fast)
                - Amenities
            */}
          </Button>
        </div>

        {/* Charger Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {chargers.map((charger) => (
            <ChargerCard key={charger.id} charger={charger} />
          ))}
        </div>

        {/* Empty State - shown when no chargers match filters */}
        {chargers.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-lg text-muted-foreground">
              No chargers found. Try adjusting your filters.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
