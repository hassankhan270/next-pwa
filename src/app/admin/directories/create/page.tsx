"use client"

import type React from "react"

import { useState } from "react"
import { ArrowLeft, Plus, X, Palette, Building2 } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Label } from "../../../../../components/ui/label"
import { Input } from "../../../../../components/ui/input"
import { Badge } from "../../../../../components/ui/badge"
import { Button } from "../../../../../components/ui/button"
import { Switch } from "../../../../../components/ui/switch"
import { Textarea } from "../../../../../components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../../../components/ui/card"


export default function CreateDirectoryPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [categories, setCategories] = useState([
    { id: 1, name: "Local Dining", color: "from-orange-400 to-red-500" },
    { id: 2, name: "Local Shopping", color: "from-purple-400 to-pink-500" },
    { id: 3, name: "Local Services", color: "from-green-400 to-emerald-500" },
    { id: 4, name: "Local Events", color: "from-yellow-400 to-orange-500" },
  ])
  const [newCategory, setNewCategory] = useState("")
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    location: "",
    template: "",
    theme: "",
    isPublic: true,
    allowSubmissions: true,
    requireApproval: true,
  })

  const templates = [
    { id: "beach-community", name: "Beach Community", description: "Perfect for coastal towns and beach areas" },
    { id: "downtown-district", name: "Downtown District", description: "Urban business districts and city centers" },
    { id: "arts-culture", name: "Arts & Culture", description: "Creative districts and cultural hubs" },
    { id: "neighborhood", name: "Neighborhood", description: "Local residential area businesses" },
    { id: "custom", name: "Custom", description: "Start from scratch with full customization" },
  ]

  const themes = [
    { id: "coastal", name: "Coastal", colors: "Teal & Blue" },
    { id: "urban", name: "Urban", colors: "Gray & Blue" },
    { id: "nature", name: "Nature", colors: "Green & Brown" },
    { id: "vibrant", name: "Vibrant", colors: "Purple & Pink" },
    { id: "sunset", name: "Sunset", colors: "Orange & Red" },
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate directory creation
    setTimeout(() => {
      setIsLoading(false)
      router.push("/admin/directories")
    }, 2000)
  }

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const addCategory = () => {
    if (newCategory.trim()) {
      const colors = [
        "from-blue-400 to-cyan-500",
        "from-indigo-400 to-purple-500",
        "from-pink-400 to-rose-500",
        "from-amber-400 to-yellow-500",
      ]
      setCategories((prev) => [
        ...prev,
        {
          id: Date.now(),
          name: newCategory.trim(),
          color: colors[Math.floor(Math.random() * colors.length)],
        },
      ])
      setNewCategory("")
    }
  }

  const removeCategory = (id: number) => {
    setCategories((prev) => prev.filter((cat) => cat.id !== id))
  }

  return (
    <div className="bg-white">
      <div className="max-w-4xl mx-auto space-y-8 py-10">
        {/* Header */}
        <div className="flex items-center gap-4 text-teal-600">
          <Button asChild variant="ghost" size="sm">
            <Link href="/admin/directories">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Directories
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-teal-600">Create New Directory</h1>
            <p className="text-muted-foreground text-teal-600">Build a beautiful directory for your community</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic Information */}
          <Card className="border-teal-100 ">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-black">
                <Building2 className="h-5 w-5 text-gray-500" />
                Basic Information
              </CardTitle>
              <CardDescription className="text-gray-500">Set up the foundation of your directory</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2 text-gray-500">
                  <Label htmlFor="name">Directory Name *</Label>
                  <Input
                    id="name"
                    placeholder="e.g., Downtown Crystal Beach"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    required
                    className="pr-10 bg-white placeholder:text-gray-300 text-gray-500"
                    />
                </div>
                <div className="space-y-2 text-gray-500">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    placeholder="e.g., Crystal Beach, FL"
                    value={formData.location}
                    onChange={(e) => handleInputChange("location", e.target.value)}
                    className="pr-10 bg-white placeholder:text-gray-300 text-gray-500"
                    />
                </div>
              </div>
              <div className="space-y-2 text-gray-500">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe what your directory is about and who it serves..."
                  value={formData.description}
                  onChange={(e) => handleInputChange("description", e.target.value)}
                  className="pr-10 bg-white placeholder:text-gray-300 text-gray-500"
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {/* Template Selection */}
          <Card className="border-teal-100">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-black">
                <Palette className="h-5 w-5 text-gray-500" />
                Choose Template
              </CardTitle>
              <CardDescription className="text-gray-500">Select a template that matches your community type</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {templates.map((template) => (
                  <div
                    key={template.id}
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      formData.template === template.id
                        ? "border-teal-500 bg-teal-50"
                        : "border-gray-200 hover:border-teal-300"
                    }`}
                    onClick={() => handleInputChange("template", template.id)}
                  >
                    <h3 className="font-semibold mb-2 text-gray-500">{template.name}</h3>
                    <p className="text-sm text-muted-foreground text-gray-500">{template.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Theme Selection */}
          <Card className="border-teal-100">
            <CardHeader>
              <CardTitle className="text-black">Color Theme</CardTitle>
              <CardDescription className="text-gray-500">Choose colors that represent your community</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {themes.map((theme) => (
                  <div
                    key={theme.id}
                    className={`p-3 border-2 rounded-lg cursor-pointer transition-all ${
                      formData.theme === theme.id
                        ? "border-teal-500 bg-teal-50"
                        : "border-gray-200 hover:border-teal-300"
                    }`}
                    onClick={() => handleInputChange("theme", theme.id)}
                  >
                    <div className="w-full h-8 bg-gradient-to-r from-teal-400 to-blue-500 rounded mb-2"></div>
                    <h4 className="font-medium text-sm text-gray-500">{theme.name}</h4>
                    <p className="text-xs text-muted-foreground text-gray-500">{theme.colors}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Categories */}
          <Card className="border-teal-100">
            <CardHeader>
              <CardTitle className="text-black">Directory Categories</CardTitle>
              <CardDescription className="text-gray-500">Define the main categories for your directory listings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Badge key={category.id} variant="secondary" className="flex items-center gap-2 px-3 py-1 text-gray-500">
                    <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${category.color} `}></div>
                    {category.name}
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="h-4 w-4 p-0 hover:bg-transparent "
                      onClick={() => removeCategory(category.id)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </Badge>
                ))}
              </div>
              <div className="flex gap-2">
                <Input
                  placeholder="Add new category..."
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addCategory())}
                  className="pr-10 bg-white placeholder:text-gray-300 text-gray-500"
                />
                <Button type="button" onClick={addCategory} variant="outline" className="bg-white text-gray-500">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Settings */}
          <Card className="border-teal-100">
            <CardHeader>
              <CardTitle className="text-black">Directory Settings</CardTitle>
              <CardDescription className="text-gray-500">Configure how your directory works</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-gray-500">Public Directory</Label>
                  <p className="text-sm text-muted-foreground text-gray-500">Allow anyone to view your directory</p>
                </div>
                <Switch
                  checked={formData.isPublic}
                  onCheckedChange={(checked) => handleInputChange("isPublic", checked)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Submit */}
          <div className="flex justify-end gap-4">
            <Button asChild variant="outline" className="bg-white text-gray-500">
              <Link href="/admin/directories">Cancel</Link>
            </Button>
            <Button type="submit" className="bg-teal-600 hover:bg-teal-700" disabled={isLoading}>
              {isLoading ? "Creating Directory..." : "Create Directory"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
