"use client"

import { useState } from "react"
import { Search, MapPin, Building2, Eye, Star } from "lucide-react"
import Link from "next/link"
import { Button } from "../../../components/ui/button"
import { Card, CardContent } from "../../../components/ui/card"
import { Badge } from "../../../components/ui/badge"
import { Input } from "../../../components/ui/input"

export default function BrowseDirectories() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const directories = [
    {
      id: "CB-001",
      name: "Downtown Crystal Beach",
      description: "Local businesses and services in Crystal Beach downtown area",
      location: "Crystal Beach, FL",
      listings: 45,
      views: 1234,
      category: "Local Business",
      rating: 4.8,
      image: "/placeholder.svg?height=200&width=300",
      gradient: "from-teal-600 via-teal-500 to-blue-500",
    },
    {
      id: "SA-002",
      name: "Seaside Arts District",
      description: "Galleries, studios, and creative spaces by the ocean",
      location: "Seaside, CA",
      listings: 28,
      views: 892,
      category: "Arts & Culture",
      rating: 4.9,
      image: "/placeholder.svg?height=200&width=300",
      gradient: "from-purple-400 via-pink-500 to-rose-500",
    },
    {
      id: "MS-003",
      name: "Marina Services Hub",
      description: "Marine services, boat rentals, and waterfront dining",
      location: "Marina Bay, FL",
      listings: 32,
      views: 756,
      category: "Marine Services",
      rating: 4.7,
      image: "/placeholder.svg?height=200&width=300",
      gradient: "from-blue-400 via-cyan-500 to-teal-500",
    },
    {
      id: "UD-004",
      name: "Urban Downtown District",
      description: "City center businesses, restaurants, and professional services",
      location: "Downtown Miami, FL",
      listings: 67,
      views: 2341,
      category: "Urban Business",
      rating: 4.6,
      image: "/placeholder.svg?height=200&width=300",
      gradient: "from-gray-600 via-blue-600 to-indigo-600",
    },
    {
      id: "NH-005",
      name: "Riverside Neighborhood",
      description: "Local shops, cafes, and services in the Riverside community",
      location: "Riverside, CA",
      listings: 23,
      views: 445,
      category: "Neighborhood",
      rating: 4.5,
      image: "/placeholder.svg?height=200&width=300",
      gradient: "from-green-400 via-emerald-500 to-teal-500",
    },
    {
      id: "BC-006",
      name: "Beachfront Community",
      description: "Vacation rentals, beach activities, and coastal dining",
      location: "Gulf Shores, AL",
      listings: 38,
      views: 1567,
      category: "Beach Community",
      rating: 4.8,
      image: "/placeholder.svg?height=200&width=300",
      gradient: "from-amber-400 via-orange-500 to-red-500",
    },
  ]

  const categories = [
    "all",
    "Local Business",
    "Arts & Culture",
    "Marine Services",
    "Urban Business",
    "Neighborhood",
    "Beach Community",
  ]

  const filteredDirectories = directories.filter((directory) => {
    const matchesSearch =
      directory.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      directory.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      directory.location.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "all" || directory.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-blue-50">
      {/* Header */}
      <div className="bg-white border-b border-teal-100">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Building2 className="h-10 w-10 text-teal-600" />
              <span className="ml-2 text-2xl font-bold text-teal-600">DirectoryHub</span>
            </div>
            <h1 className="text-4xl font-bold tracking-tight mb-4 text-teal-600">Explore Community Directories</h1>
            <p className="text-xl text-teal-600 max-w-2xl mx-auto">
              Discover local businesses, services, and communities in beautiful visual directories
            </p>
          </div>

          {/* Search and Filter */}
          <div className="max-w-4xl mx-auto space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground text-gray-400" />
              <Input
                placeholder="Search directories by name, location, or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="px-10 bg-white placeholder:text-gray-400 text-gray-500"
                />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className={
                    "border-teal-200 text-white hover:text-teal-700 bg-teal-600 hover:bg-teal-50"
                  }
                >
                  {category === "all" ? "All Categories" : category}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Directory Grid */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredDirectories.map((directory) => (
            <Link key={directory.id} href={`/browse/${directory.id}`}>
              <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-0 bg-white">
                {/* Directory Preview */}
                <div className={`relative h-48 bg-gradient-to-br ${directory.gradient}`}>
                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-4 left-4 w-16 h-16 bg-white rounded-full blur-2xl"></div>
                    <div className="absolute bottom-6 right-6 w-20 h-20 bg-amber-300 rounded-full blur-2xl"></div>
                  </div>

                  {/* Directory Header */}
                  <div className="relative z-10 p-6 text-white">
                    <div className="text-center">
                      <h2 className="text-xl font-bold tracking-wider mb-1">EXPLORE</h2>
                      <h3 className="text-lg font-bold text-white/90 tracking-wider mb-2">
                        {directory.name.toUpperCase()}
                      </h3>
                      <div className="inline-block bg-amber-400 text-slate-800 px-3 py-1 rounded-full text-xs font-semibold tracking-wide">
                        DISCOVER. SUPPORT. LOCAL.
                      </div>
                    </div>
                  </div>

                  {/* Mini Category Preview */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-white/20 backdrop-blur-sm rounded p-2 text-center">
                        <span className="text-xs font-bold text-white">LOCAL EATS</span>
                      </div>
                      <div className="bg-white/20 backdrop-blur-sm rounded p-2 text-center">
                        <span className="text-xs font-bold text-white">LOCAL SHOPS</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Directory Info */}
                <CardContent className="p-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary" className="bg-teal-100 text-teal-800">
                        {directory.category}
                      </Badge>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium text-gray-500">{directory.rating}</span>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold text-lg mb-1 text-black">{directory.name}</h3>
                      <p className="text-muted-foreground text-sm text-gray-500">{directory.description}</p>
                    </div>

                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <MapPin className="h-4 w-4" />
                      {directory.location}
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <Building2 className="h-3 w-3" />
                          {directory.listings} listings
                        </span>
                        <span className="flex items-center gap-1">
                          <Eye className="h-3 w-3" />
                          {directory.views} views
                        </span>
                      </div>
                      <Button size="sm" className="bg-teal-600 hover:bg-teal-700">
                        Explore
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* No Results */}
        {filteredDirectories.length === 0 && (
          <div className="text-center py-12">
            <Building2 className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No directories found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-br from-teal-600 to-blue-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Want to create your own directory?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of community builders who use DirectoryHub to connect locals with businesses
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-teal-600 hover:bg-white/90">
              <Link href="/auth/register">Start Building Today</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white/20 text-white hover:bg-white/10 bg-transparent"
            >
              <Link href="/auth/login">Sign In</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
