"use client"

import { useState } from "react"
import { Card, CardContent } from "../../../../components/ui/card"
import { Input } from "../../../../components/ui/input"
import { Button } from "../../../../components/ui/button"
import { Badge } from "../../../../components/ui/badge"
import { Search, MapPin, Phone, Clock, Star, ArrowLeft, Grid, List, ExternalLink } from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"

export default function DirectoryView() {
  const params = useParams()
  const directoryId = params.directoryId as string
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  // Mock directory data - in real app, this would be fetched based on directoryId
  const directory = {
    id: directoryId,
    name: "Downtown Crystal Beach",
    description: "Local businesses and services in Crystal Beach downtown area",
    location: "Crystal Beach, FL",
    gradient: "from-teal-600 via-teal-500 to-blue-500",
  }

  const categories = [
    { name: "Local Dining", color: "from-orange-400 to-red-500", count: 12 },
    { name: "Local Shopping", color: "from-purple-400 to-pink-500", count: 8 },
    { name: "Local Services", color: "from-green-400 to-emerald-500", count: 15 },
    { name: "Local Events", color: "from-yellow-400 to-orange-500", count: 10 },
  ]

  const listings = [
    {
      id: 1,
      name: "Ocean View Restaurant",
      description: "Fresh seafood with stunning ocean views and locally sourced ingredients",
      category: "Local Dining",
      address: "123 Beach Boulevard, Crystal Beach, FL",
      phone: "(555) 123-4567",
      website: "www.oceanviewrestaurant.com",
      hours: "Mon-Sun: 11AM-10PM",
      rating: 4.8,
      reviews: 124,
      image: "https://images.unsplash.com/photo-1559339352-11d035aa65de",
      featured: true,
    },
    {
      id: 2,
      name: "Beachside Surf Shop",
      description: "Complete surf gear, board rentals, and professional surf lessons",
      category: "Local Shopping",
      address: "456 Coastal Drive, Crystal Beach, FL",
      phone: "(555) 234-5678",
      website: "www.beachsidesurfshop.com",
      hours: "Mon-Sun: 9AM-7PM",
      rating: 4.6,
      reviews: 89,
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8",
      featured: false,
    },
    {
      id: 3,
      name: "Crystal Beach Dental",
      description: "Family dentistry with modern technology and gentle care",
      category: "Local Services",
      address: "789 Main Street, Crystal Beach, FL",
      phone: "(555) 345-6789",
      website: "www.crystalbeachdental.com",
      hours: "Mon-Fri: 8AM-5PM",
      rating: 4.9,
      reviews: 67,
      image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09",
      featured: false,
    },
    {
      id: 4,
      name: "Sunset Beach Market",
      description: "Local produce, artisanal goods, and fresh seafood market",
      category: "Local Shopping",
      address: "321 Harbor Way, Crystal Beach, FL",
      phone: "(555) 456-7890",
      website: "www.sunsetbeachmarket.com",
      hours: "Mon-Sun: 7AM-8PM",
      rating: 4.7,
      reviews: 156,
      image: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec",
      featured: true,
    },
    {
      id: 5,
      name: "Beach Yoga Studio",
      description: "Oceanfront yoga classes and wellness workshops",
      category: "Local Services",
      address: "654 Seashore Lane, Crystal Beach, FL",
      phone: "(555) 567-8901",
      website: "www.beachyogastudio.com",
      hours: "Mon-Sun: 6AM-8PM",
      rating: 4.8,
      reviews: 92,
      image: "https://images.unsplash.com/photo-1521133573892-e44906baee46",
      featured: false,
    },
    {
      id: 6,
      name: "Crystal Beach Art Gallery",
      description: "Local artists showcasing coastal-inspired artwork and sculptures",
      category: "Local Shopping",
      address: "987 Gallery Row, Crystal Beach, FL",
      phone: "(555) 678-9012",
      website: "www.crystalbeachartgallery.com",
      hours: "Tue-Sun: 10AM-6PM",
      rating: 4.9,
      reviews: 78,
      image: "https://images.unsplash.com/photo-1577720580479-7d839d829c73",
      featured: false,
    },
  ]

  const filteredListings = listings.filter((listing) => {
    const matchesSearch =
      listing.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      listing.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "all" || listing.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Directory Header */}
      <div className={`relative bg-gradient-to-br ${directory.gradient} text-white`}>
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-40 h-40 bg-amber-300 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-white rounded-full blur-2xl"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 py-16">
          {/* Back Button */}
          <Button asChild variant="ghost" className="text-white hover:bg-white/10 mb-8">
            <Link href="/browse">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Browse
            </Link>
          </Button>

          {/* Directory Title */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold tracking-wider mb-4">EXPLORE</h1>
            <h2 className="text-2xl md:text-4xl font-bold text-white/90 tracking-wider mb-6">
              {directory.name.toUpperCase()}
            </h2>
            <div className="inline-block bg-amber-400 text-slate-800 px-6 py-2 rounded-full font-semibold tracking-wide">
              DISCOVER. SUPPORT. LOCAL.
            </div>
            <p className="text-white/90 mt-4 max-w-2xl mx-auto">{directory.description}</p>
            <div className="flex items-center justify-center gap-2 mt-4 text-white/80">
              <MapPin className="h-4 w-4" />
              <span>{directory.location}</span>
            </div>
          </div>

          {/* Category Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {categories.map((category, index) => (
              <div
                key={index}
                className="relative group cursor-pointer"
                onClick={() => setSelectedCategory(category.name)}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-80 rounded-lg`}></div>
                <div className="relative bg-black/20 rounded-lg p-6 h-32 flex items-center justify-center backdrop-blur-sm border border-white/20 hover:bg-black/30 transition-all">
                  <div className="text-center">
                    <h3 className="text-xl font-bold text-white tracking-wider">{category.name.toUpperCase()}</h3>
                    <p className="text-white/80 text-sm mt-1">{category.count} listings</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground text-gray-400" />
              <Input
                placeholder="Search listings..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-white placeholder:text-gray-300 text-gray-500 px-10 placeholder:text-gray-400"
                />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              <Button
                variant={'outline'}
                size="sm"
                onClick={() => setSelectedCategory("all")}
                className={
                  "border-teal-200 text-white hover:text-teal-700 bg-teal-600 hover:bg-teal-50"
                }
              >
                All Categories
              </Button>
              {categories.map((category) => (
                <Button
                  key={category.name}
                  variant={'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(category.name)}
                  className={
                    "border-teal-200 text-white hover:text-teal-700 bg-teal-600 hover:bg-teal-50"
                  }
                >
                  {category.name}
                </Button>
              ))}
            </div>

            {/* View Toggle */}
            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === "grid" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className={viewMode === "grid" ? "bg-teal-600 hover:bg-teal-700" : ""}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("list")}
                className={viewMode === "list" ? "bg-teal-600 hover:bg-teal-700" : ""}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Listings */}
      <div className="container mx-auto px-4 py-8">
        {viewMode === "grid" ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredListings.map((listing) => (
              <Card key={listing.id} className="overflow-hidden hover:shadow-lg transition-shadow border-teal-100">
                {listing.featured && (
                  <div className="bg-amber-400 text-amber-900 text-xs font-semibold px-3 py-1 text-center">
                    FEATURED LISTING
                  </div>
                )}
                <div className="relative h-48">
                  <img
                    src={listing.image || "/placeholder.svg"}
                    alt={listing.name}
                    className="w-full h-full object-cover"
                  />
                  <Badge className="absolute top-2 left-2 bg-teal-600">{listing.category}</Badge>
                </div>
                <CardContent className="p-6">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <h3 className="font-semibold text-lg text-black">{listing.name}</h3>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium text-gray-500">{listing.rating}</span>
                        <span className="text-xs text-muted-foreground text-gray-500">({listing.reviews})</span>
                      </div>
                    </div>

                    <p className="text-muted-foreground text-sm text-gray-500">{listing.description}</p>

                    <div className="space-y-2 text-sm text-muted-foreground text-gray-500">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-gray-500" />
                        <span className="text-gray-500">{listing.address}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4" />
                        <span>{listing.phone}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        <span>{listing.hours}</span>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Button asChild size="sm" className="flex-1 bg-teal-600 hover:bg-teal-700">
                        <Link href={`/listing/${listing.id}`}>View Details</Link>
                      </Button>
                      <Button asChild variant="outline" size="sm">
                        <a href={`https://${listing.website}`} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredListings.map((listing) => (
              <Card key={listing.id} className="border-teal-100 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex gap-6">
                    <img
                      src={listing.image || "/placeholder.svg"}
                      alt={listing.name}
                      className="w-24 h-24 rounded-lg object-cover"
                    />
                    <div className="flex-1 space-y-2">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-lg text-black">{listing.name}</h3>
                            {listing.featured && (
                              <Badge className="bg-amber-100 text-amber-800 text-xs">Featured</Badge>
                            )}
                            <Badge variant="outline" className="text-xs">
                              {listing.category}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-1 mb-2">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm font-medium text-gray-500">{listing.rating}</span>
                            <span className="text-xs text-muted-foreground text-gray-500 ">({listing.reviews} reviews)</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button asChild size="sm" className="bg-teal-600 hover:bg-teal-700">
                            <Link href={`/listing/${listing.id}`}>View Details</Link>
                          </Button>
                          <Button asChild variant="outline" size="sm">
                            <a href={`https://${listing.website}`} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="h-4 w-4" />
                            </a>
                          </Button>
                        </div>
                      </div>

                      <p className="text-muted-foreground text-sm text-gray-500">{listing.description}</p>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-gray-500" />
                          <span className="text-gray-500">{listing.address}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4 text-gray-500" />
                          <span className="text-gray-500">{listing.phone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-gray-500" />
                          <span className="text-gray-500">{listing.hours}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* No Results */}
        {filteredListings.length === 0 && (
          <div className="text-center py-12">
            <Search className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No listings found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  )
}
