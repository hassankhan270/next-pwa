import { ListingCard } from "./listing-card"
import type { ListingImage } from "@/lib/listing-images"

interface ListingGridProps {
  listings: ListingImage[]
  className?: string
}

export function ListingGrid({ listings, className }: ListingGridProps) {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ${className}`}>
      {listings.map((listing) => (
        <ListingCard key={listing.id} listing={listing} />
      ))}
    </div>
  )
} 