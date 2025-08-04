"use client"

import { useState } from "react"

import {
  Building2,
  Plus,
  Search,
  Filter,
  Eye,
  Settings,
  MoreHorizontal,
  MapPin,
  Calendar,
  Globe,
  Trash2,
  Edit,
  Copy,
} from "lucide-react"
import Link from "next/link"

import { Card, CardContent, CardHeader, CardTitle } from "../../../../components/ui/card"
import { Input } from "../../../../components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../../components/ui/select"
import { Button } from "../../../../components/ui/button"
import { Badge } from "../../../../components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "../../../../components/ui/dropdown-menu"

export default function DirectoriesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  const directories = [
    {
      id: "CB-001",
      name: "Downtown Crystal Beach",
      description: "Local businesses and services in Crystal Beach downtown area",
      location: "Crystal Beach, FL",
      category: "Local Business",
      template: "Beach Community",
      status: "active",
      listings: 45,
      views: 1234,
      listers: 23,
      created: "2024-01-15",
      lastUpdated: "2 hours ago",
      theme: "Coastal",
      embedCode: "CB-001",
      isPublic: true,
      allowSubmissions: true,
      requireApproval: true,
      gradient: "from-teal-600 via-teal-500 to-blue-500",
    },
    {
      id: "SA-002",
      name: "Seaside Arts District",
      description: "Galleries, studios, and creative spaces by the ocean",
      location: "Seaside, CA",
      category: "Arts & Culture",
      template: "Arts & Culture",
      status: "active",
      listings: 28,
      views: 892,
      listers: 15,
      created: "2024-01-20",
      lastUpdated: "1 day ago",
      theme: "Vibrant",
      embedCode: "SA-002",
      isPublic: true,
      allowSubmissions: true,
      requireApproval: false,
      gradient: "from-purple-400 via-pink-500 to-rose-500",
    },
    {
      id: "MS-003",
      name: "Marina Services Hub",
      description: "Marine services, boat rentals, and waterfront dining",
      location: "Marina Bay, FL",
      category: "Marine Services",
      template: "Marine Services",
      status: "draft",
      listings: 12,
      views: 456,
      listers: 8,
      created: "2024-02-01",
      lastUpdated: "3 days ago",
      theme: "Nature",
      embedCode: "MS-003",
      isPublic: false,
      allowSubmissions: false,
      requireApproval: true,
      gradient: "from-blue-400 via-cyan-500 to-teal-500",
    },
    {
      id: "UD-004",
      name: "Urban Downtown District",
      description: "City center businesses, restaurants, and professional services",
      location: "Downtown Miami, FL",
      category: "Urban Business",
      template: "Downtown District",
      status: "active",
      listings: 67,
      views: 2341,
      listers: 34,
      created: "2024-01-10",
      lastUpdated: "5 hours ago",
      theme: "Urban",
      embedCode: "UD-004",
      isPublic: true,
      allowSubmissions: true,
      requireApproval: true,
      gradient: "from-gray-600 via-blue-600 to-indigo-600",
    },
    {
      id: "NH-005",
      name: "Riverside Neighborhood",
      description: "Local shops, cafes, and services in the Riverside community",
      location: "Riverside, CA",
      category: "Neighborhood",
      template: "Neighborhood",
      status: "paused",
      listings: 23,
      views: 445,
      listers: 12,
      created: "2024-01-25",
      lastUpdated: "1 week ago",
      theme: "Nature",
      embedCode: "NH-005",
      isPublic: false,
      allowSubmissions: true,
      requireApproval: true,
      gradient: "from-green-400 via-emerald-500 to-teal-500",
    },
  ]

  const stats = [
    { label: "Total Directories", value: "5", change: "+2 this month", icon: Building2 },
    { label: "Active Directories", value: "3", change: "+1 this week", icon: Globe },
    { label: "Total Listings", value: "175", change: "+23 this week", icon: MapPin },
    { label: "Total Views", value: "5.4K", change: "+18% this month", icon: Eye },
  ]

  const filteredDirectories = directories.filter((directory) => {
    const matchesSearch =
      directory.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      directory.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      directory.location.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus = statusFilter === "all" || directory.status === statusFilter
    const matchesCategory = categoryFilter === "all" || directory.category === categoryFilter

    return matchesSearch && matchesStatus && matchesCategory
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "draft":
        return "bg-yellow-100 text-yellow-800"
      case "paused":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="bg-white">
      <div className="space-y-8 mx-10 py-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-teal-600">Directories</h1>
            <p className="text-muted-foreground text-teal-600">Manage your community directories and track performance</p>
          </div>
          <Button asChild className="bg-teal-600 hover:bg-teal-700">
            <Link href="/admin/directories/create">
              <Plus className="h-4 w-4 mr-2" />
              Create Directory
            </Link>
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Card key={index} className="border-teal-100">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-black">{stat.label}</CardTitle>
                <stat.icon className="h-4 w-4 text-teal-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-black">{stat.value}</div>
                <p className="text-xs text-muted-foreground text-black">{stat.change}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Filters and Search */}
        <Card className="border-teal-100">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground text-gray-500" />
                <Input
                  placeholder="Search directories..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 focus:ring-teal-500 focus:border-teal-500 bg-white placeholder:text-gray-400 text-gray-500"
                />
              </div>

              {/* Filters */}
              <div className="flex gap-2">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-32 bg-white placeholder:text-gray-400 text-gray-500 focus:ring-teal-500 focus:border-teal-500">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent className="bg-white text-gray-500">
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="paused">Paused</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-40 bg-white placeholder:text-gray-400 text-gray-500 focus:ring-teal-500 focus:border-teal-500">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent className="bg-white text-gray-500">
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="Local Business">Local Business</SelectItem>
                    <SelectItem value="Arts & Culture">Arts & Culture</SelectItem>
                    <SelectItem value="Marine Services">Marine Services</SelectItem>
                    <SelectItem value="Urban Business">Urban Business</SelectItem>
                    <SelectItem value="Neighborhood">Neighborhood</SelectItem>
                  </SelectContent>
                </Select>

                <Button
                  variant="outline"
                  className="bg-white text-gray-500 hover:bg-gray-100 hover:text-gray-900 focus:ring-teal-500 focus:border-teal-500"
                  size="sm"
                  onClick={() => {
                    setSearchQuery("")
                    setStatusFilter("all")
                    setCategoryFilter("all")
                  }}
                >
                  <Filter className="h-4 w-4 mr-2" />
                  Clear
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Directories Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredDirectories.map((directory) => (
            <Card key={directory.id} className="overflow-hidden border-teal-100 hover:shadow-lg transition-shadow">
              {/* Directory Preview */}
              <div className={`relative h-32 bg-gradient-to-br ${directory.gradient} border-teal-100`}>
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-2 left-2 w-8 h-8 bg-white rounded-full blur-xl"></div>
                  <div className="absolute bottom-3 right-3 w-10 h-10 bg-amber-300 rounded-full blur-xl"></div>
                </div>

                {/* Status Badge */}
                <Badge className={`absolute top-3 left-3 ${getStatusColor(directory.status)}`}>
                  {directory.status}
                </Badge>

                {/* Actions Menu */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="absolute top-3 right-3 text-white hover:bg-white/20">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuItem asChild>
                      <Link href={`/admin/directories/${directory.id}`}>
                        <Settings className="mr-2 h-4 w-4" />
                        Manage
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href={`/browse/${directory.id}`}>
                        <Eye className="mr-2 h-4 w-4" />
                        Preview
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Copy className="mr-2 h-4 w-4" />
                      Copy Embed Code
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                      <Edit className="mr-2 h-4 w-4" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-red-600">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                {/* Directory Title */}
                <div className="absolute bottom-3 left-3 text-white">
                  <h3 className="font-bold text-sm tracking-wider">{directory.name.toUpperCase()}</h3>
                  <p className="text-xs opacity-90">{directory.embedCode}</p>
                </div>
              </div>

              {/* Directory Info */}
              <CardContent className="p-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className="bg-teal-100 text-teal-800 text-xs">
                      {directory.category}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {directory.theme}
                    </Badge>
                  </div>

                  <div>
                    <p className="text-sm text-muted-foreground line-clamp-2 text-gray-500">{directory.description}</p>
                  </div>

                  <div className="flex items-center gap-1 text-xs text-muted-foreground text-gray-500">
                    <MapPin className="h-3 w-3" />
                    {directory.location}
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-gray-100 text-gray-500">
                    <div className="text-center">
                      <div className="text-sm font-semibold">{directory.listings}</div>
                      <div className="text-xs text-muted-foreground text-gray-500">Listings</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-semibold">{directory.views}</div>
                      <div className="text-xs text-muted-foreground text-gray-500">Views</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-semibold">{directory.listers}</div>
                      <div className="text-xs text-muted-foreground text-gray-500">Listers</div>
                    </div>
                  </div>

                  {/* Settings Indicators */}
                  <div className="flex items-center gap-2 pt-2 border-t border-gray-100 text-gray-500">
                    {directory.isPublic && (
                      <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                        Public
                      </Badge>
                    )}
                    {directory.allowSubmissions && (
                      <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700 border-blue-200">
                        Open Submissions
                      </Badge>
                    )}
                    {directory.requireApproval && (
                      <Badge variant="outline" className="text-xs bg-amber-50 text-amber-700 border-amber-200">
                        Approval Required
                      </Badge>
                    )}
                  </div>

                  {/* Last Updated */}
                  <div className="flex items-center justify-between text-xs text-muted-foreground pt-2">
                    <span className="flex items-center gap-1 text-gray-500">
                      <Calendar className="h-3 w-3 text-gray-500" />
                      Updated {directory.lastUpdated}
                    </span>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 pt-2">
                    <Button asChild size="sm" className="flex-1 bg-teal-600 hover:bg-teal-700">
                      <Link href={`/admin/directories/${directory.id}`}>
                        <Settings className="h-3 w-3 mr-1" />
                        Manage
                      </Link>
                    </Button>
                    <Button asChild variant="outline" size="sm" className="flex-1 bg-transparent text-gray-500">
                      <Link href={`/browse/${directory.id}`}>
                        <Eye className="h-3 w-3 mr-1" />
                        Preview
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredDirectories.length === 0 && (
          <Card className="border-teal-100">
            <CardContent className="text-center py-12">
              <Building2 className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No directories found</h3>
              <p className="text-muted-foreground mb-4">
                {searchQuery || statusFilter !== "all" || categoryFilter !== "all"
                  ? "Try adjusting your search or filter criteria"
                  : "Create your first directory to get started"}
              </p>
              {!searchQuery && statusFilter === "all" && categoryFilter === "all" && (
                <Button asChild className="bg-teal-600 hover:bg-teal-700">
                  <Link href="/admin/directories/create">
                    <Plus className="h-4 w-4 mr-2" />
                    Create Directory
                  </Link>
                </Button>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
