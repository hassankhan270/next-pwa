"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "../../../../components/ui/card"
import { Button } from "../../../../components/ui/button"
import { Badge } from "../../../../components/ui/badge"
import { Textarea } from "../../../../components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "../../../../components/ui/avatar"
import {
  MapPin,
  Phone,
  Clock,
  Star,
  ArrowLeft,
  ExternalLink,
  Mail,
  Globe,
  Calendar,
  Heart,
  Share2,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  Navigation,
} from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"

export default function ListingDetailPage() {
  const params = useParams()
  const listingId = params.listingId as string
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [showReviewForm, setShowReviewForm] = useState(false)
  const [newReview, setNewReview] = useState({ rating: 5, comment: "" })

  // Mock listing data - in real app, this would be fetched based on listingId
  const listing = {
    id: listingId,
    name: "Ocean View Restaurant",
    description:
      "Experience the finest coastal dining with our fresh seafood menu and breathtaking ocean views. Our locally sourced ingredients and expert culinary team create unforgettable dining experiences for locals and visitors alike.",
    category: "Local Dining",
    directory: "Downtown Crystal Beach",
    directoryId: "CB-001",
    address: "123 Beach Boulevard, Crystal Beach, FL 32550",
    phone: "(555) 123-4567",
    email: "info@oceanviewrestaurant.com",
    website: "www.oceanviewrestaurant.com",
    hours: {
      monday: "11:00 AM - 10:00 PM",
      tuesday: "11:00 AM - 10:00 PM",
      wednesday: "11:00 AM - 10:00 PM",
      thursday: "11:00 AM - 10:00 PM",
      friday: "11:00 AM - 11:00 PM",
      saturday: "10:00 AM - 11:00 PM",
      sunday: "10:00 AM - 10:00 PM",
    },
    rating: 4.8,
    reviewCount: 124,
    priceRange: "$$$",
    tags: ["Seafood", "Ocean View", "Local Favorite", "Romantic", "Family Friendly"],
    amenities: ["Outdoor Seating", "Full Bar", "Parking Available", "Wheelchair Accessible", "WiFi", "Live Music"],
    images: [
      'https://images.unsplash.com/photo-1577720580479-7d839d829c73',
      'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3',
      'https://images.unsplash.com/photo-1629909613654-28e377c37b09',
      'https://images.unsplash.com/photo-1606811841689-23dfddce3e95',
      'https://images.unsplash.com/photo-1559339352-11d035aa65de',
      'https://images.unsplash.com/photo-1537047902294-62a40c20a6ae',
      'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17',  
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8',
      'https://images.unsplash.com/photo-1472851294608-062f824d29cc',
      'https://images.unsplash.com/photo-1491933382434-500287f9b54b',
      'https://images.unsplash.com/photo-1544161515-4ab6ce6db874',
      'https://images.unsplash.com/photo-1521133573892-e44906baee46',
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48'    

      ],
    owner: {
      name: "Maria Rodriguez",
      title: "Owner & Head Chef",
      image: "/placeholder.svg?height=100&width=100",
      bio: "With over 15 years of culinary experience, Maria brings authentic coastal flavors to every dish.",
    },
    specialOffers: [
      {
        title: "Happy Hour",
        description: "50% off appetizers and drink specials",
        time: "Monday-Friday 4:00-6:00 PM",
        valid: "Ongoing",
      },
      {
        title: "Sunday Brunch",
        description: "All-you-can-eat seafood brunch buffet",
        time: "Sundays 10:00 AM - 2:00 PM",
        valid: "Every Sunday",
      },
    ],
    coordinates: { lat: 30.3935, lng: -86.8073 },
  }

  const reviews = [
    {
      id: 1,
      author: "Sarah Johnson",
      avatar: "/placeholder.svg?height=40&width=40",
      rating: 5,
      date: "2 days ago",
      comment:
        "Absolutely incredible dining experience! The seafood was fresh and perfectly prepared. The ocean view during sunset was magical. Service was attentive without being intrusive. Will definitely be back!",
      helpful: 12,
    },
    {
      id: 2,
      author: "Mike Chen",
      avatar: "/placeholder.svg?height=40&width=40",
      rating: 4,
      date: "1 week ago",
      comment:
        "Great food and atmosphere. The lobster bisque was outstanding. Only minor complaint was the wait time, but it was worth it. The staff was very friendly and knowledgeable about the menu.",
      helpful: 8,
    },
    {
      id: 3,
      author: "Emily Davis",
      avatar: "/placeholder.svg?height=40&width=40",
      rating: 5,
      date: "2 weeks ago",
      comment:
        "Perfect spot for a romantic dinner! The ambiance is beautiful, especially at sunset. The chef's special was amazing and the wine selection is excellent. Highly recommend making a reservation.",
      helpful: 15,
    },
    {
      id: 4,
      author: "Robert Wilson",
      avatar: "/placeholder.svg?height=40&width=40",
      rating: 4,
      date: "3 weeks ago",
      comment:
        "Solid restaurant with good food and service. The view is definitely the highlight. Prices are reasonable for the quality. The outdoor seating is perfect for nice weather.",
      helpful: 6,
    },
  ]

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % listing.images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + listing.images.length) % listing.images.length)
  }

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle review submission
    console.log("Review submitted:", newReview)
    setShowReviewForm(false)
    setNewReview({ rating: 5, comment: "" })
  }

  const renderStars = (rating: number, size: "sm" | "md" | "lg" = "md") => {
    const sizeClasses = {
      sm: "h-3 w-3",
      md: "h-4 w-4",
      lg: "h-5 w-5",
    }

    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${sizeClasses[size]} ${star <= rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 text-teal-600">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button asChild variant="ghost">
              <Link href={`/browse/${listing.directoryId}`}>
                <ArrowLeft className="h-4 w-4 mr-2 text-teal-600" />
                Back to {listing.directory}
              </Link>
            </Button>
            <div className="flex items-center gap-2 ">
              <Button variant="outline" size="sm" className="bg-white text-teal-600">
                <Heart className="h-4 w-4 mr-2 text-teal-600" />
                Save
              </Button>
              <Button variant="outline" size="sm" className="bg-white text-teal-600">
                <Share2 className="h-4 w-4 mr-2 text-teal-600" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-2 grid-cols-1 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image Gallery */}
            <Card className="overflow-hidden border-teal-100">
              <div className="relative h-96 w-auto">
                <img
                  src={listing.images[currentImageIndex] || "/placeholder.svg"}
                  alt={`${listing.name} - Image ${currentImageIndex + 1}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20"></div>

                {/* Navigation Arrows */}
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800"
                  onClick={prevImage}
                >
                  <ChevronLeft className="h-4 w-4 text-teal-600" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800"
                  onClick={nextImage}
                >
                  <ChevronRight className="h-4 w-4 text-teal-600" />
                </Button>

                {/* Image Counter */}
                <div className="absolute bottom-4 right-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm text-teal-600">
                  {currentImageIndex + 1} / {listing.images.length}
                </div>

                {/* Category Badge */}
                <Badge className="absolute top-4 left-4 bg-teal-600 text-white">{listing.category}</Badge>
              </div>

              {/* Thumbnail Strip */}
              <div className="p-4 bg-white text-teal-600">
                <div className="flex gap-2 overflow-x-auto">
                  {listing.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                        index === currentImageIndex ? "border-teal-500" : "border-gray-200 hover:border-teal-300"
                      }`}
                    >
                      <img
                        src={image || "/placeholder.svg"}
                        alt={`Thumbnail ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </Card>

            {/* Basic Information */}
            <Card className="border-teal-100">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-3xl mb-2 text-black">{listing.name}</CardTitle>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex items-center gap-2">
                        {renderStars(listing.rating, "lg")}
                        <span className="text-lg font-semibold text-teal-600">{listing.rating}</span>
                        <span className="text-muted-foreground text-teal-600">({listing.reviewCount} reviews)</span>
                      </div>
                      <Badge variant="outline" className="text-sm">
                        {listing.priceRange}
                      </Badge>
                    </div>
                  </div>
                </div>
                <p className="text-muted-foreground text-lg leading-relaxed text-gray-500">{listing.description}</p>
              </CardHeader>
              <CardContent>
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {listing.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary" className="bg-teal-100 text-teal-800">
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Amenities */}
                <div>
                  <h3 className="font-semibold mb-3 text-teal-600">Amenities</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {listing.amenities.map((amenity, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm">
                        <div className="w-2 h-2 bg-teal-600 rounded-full"></div>
                        <span className="text-teal-600">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Special Offers */}
            {listing.specialOffers.length > 0 && (
              <Card className="border-amber-200 bg-amber-50/50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-amber-800">
                    <Calendar className="h-5 w-5" />
                    Special Offers
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {listing.specialOffers.map((offer, index) => (
                      <div key={index} className="p-4 bg-white rounded-lg border border-amber-200">
                        <h4 className="font-semibold text-amber-900 mb-1">{offer.title}</h4>
                        <p className="text-amber-800 mb-2">{offer.description}</p>
                        <div className="flex items-center gap-4 text-sm text-amber-700">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {offer.time}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {offer.valid}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Owner/Staff */}
            <Card className="border-teal-100">
              <CardHeader>
                <CardTitle className="text-black">Meet the Team</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4 text-teal-600">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={listing.owner.image || "/placeholder.svg"} alt={listing.owner.name} />
                    <AvatarFallback>{listing.owner.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-semibold text-lg text-black">{listing.owner.name}</h4>
                    <p className="text-teal-600 font-medium">{listing.owner.title}</p>
                    <p className="text-muted-foreground text-sm mt-1 text-gray-500">{listing.owner.bio}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Reviews Section */}
            <Card className="border-teal-100">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2 text-black">
                    <MessageSquare className="h-5 w-5 text-teal-600" />
                    Reviews ({listing.reviewCount})
                  </CardTitle>
                  <Button onClick={() => setShowReviewForm(!showReviewForm)} className="bg-teal-600 hover:bg-teal-700">
                    Write Review
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {/* Review Form */}
                {showReviewForm && (
                  <form onSubmit={handleReviewSubmit} className="mb-6 p-4 bg-teal-50 rounded-lg border border-teal-200 text-teal-600">
                    <h4 className="font-semibold mb-3 text-teal-600">Write a Review</h4>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2 text-teal-600">Rating</label>
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setNewReview({ ...newReview, rating: star })}
                              className="p-1"
                            >
                              <Star
                                className={`h-6 w-6 ${
                                  star <= newReview.rating
                                    ? "fill-yellow-400 text-yellow-400"
                                    : "text-gray-300 hover:text-yellow-400"
                                }`}
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Your Review</label>
                        <Textarea
                          placeholder="Share your experience..."
                          value={newReview.comment}
                          onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                          rows={4}
                          className="focus:ring-teal-500 focus:border-teal-500"
                        />
                      </div>
                      <div className="flex gap-2">
                        <Button type="submit" className="bg-teal-600 hover:bg-teal-700">
                          Submit Review
                        </Button>
                        <Button type="button" variant="outline" onClick={() => setShowReviewForm(false)}>
                          Cancel
                        </Button>
                      </div>
                    </div>
                  </form>
                )}

                {/* Reviews List */}
                <div className="space-y-6">
                  {reviews.map((review) => (
                    <div key={review.id} className="border-b border-gray-100 pb-6 last:border-b-0">
                      <div className="flex items-start gap-4 text-teal-600">
                        <Avatar>
                          <AvatarImage src={review.avatar || "/placeholder.svg"} alt={review.author} />
                          <AvatarFallback>{review.author.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h5 className="font-semibold text-black">{review.author}</h5>
                            {renderStars(review.rating)}
                            <span className="text-sm text-muted-foreground text-gray-500">{review.date}</span>
                          </div>
                          <p className="text-muted-foreground mb-3 leading-relaxed text-gray-500">{review.comment}</p>
                          <div className="flex items-center gap-4">
                            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-teal-600">
                              <Heart className="h-4 w-4 mr-1" />
                              Helpful ({review.helpful})
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Information */}
            <Card className="border-teal-100">
              <CardHeader>
                <CardTitle className="text-black">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-teal-600" />
                    <div>
                      <p className="font-medium text-teal-600">Address</p>
                      <p className="text-sm text-muted-foreground text-teal-600">{listing.address}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-teal-600" />
                    <div>
                      <p className="font-medium text-teal-600">Phone</p>
                      <a href={`tel:${listing.phone}`} className="text-sm text-teal-600 hover:underline">
                        {listing.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-teal-600" />
                    <div>
                      <p className="font-medium text-teal-600">Email</p>
                      <a href={`mailto:${listing.email}`} className="text-sm text-teal-600 hover:underline">
                        {listing.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Globe className="h-5 w-5 text-teal-600" />
                    <div>
                      <p className="font-medium text-teal-600">Website</p>
                      <a
                        href={`https://${listing.website}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-teal-600 hover:underline"
                      >
                        {listing.website}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200 space-y-2">
                  <Button asChild className="w-full bg-teal-600 hover:bg-teal-700">
                    <a href={`tel:${listing.phone}`}>
                      <Phone className="h-4 w-4 mr-2" />
                      Call Now
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="w-full border-teal-200 text-teal-700 hover:bg-teal-50 bg-transparent"
                  >
                    <a href={`https://${listing.website}`} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Visit Website
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="w-full border-teal-200 text-teal-700 hover:bg-teal-50 bg-transparent"
                  >
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(listing.address)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Navigation className="h-4 w-4 mr-2" />
                      Get Directions
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Hours */}
            <Card className="border-teal-100">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-black">
                  <Clock className="h-5 w-5 text-teal-600" />
                  Hours of Operation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {Object.entries(listing.hours).map(([day, hours]) => (
                    <div key={day} className="flex justify-between items-center">
                      <span className="font-medium capitalize text-teal-600">{day}</span>
                      <span className="text-sm text-muted-foreground text-gray-500">{hours}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Map Placeholder */}
            <Card className="border-teal-100">
              <CardHeader>
                <CardTitle className="text-black">Location</CardTitle>
              </CardHeader>
            
              <CardContent>
                <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center">
                  <div className="text-center text-muted-foreground text-teal-600">
                    <MapPin className="h-8 w-8 mx-auto mb-2 text-teal-600" />
                    <p className="text-sm text-teal-600">Interactive Map</p>
                    <p className="text-xs text-teal-600">Click for directions</p>
                  </div>
                </div>
                <Button
                  asChild
                  variant="outline"
                  className="w-full mt-3 border-teal-200 text-teal-700 hover:bg-teal-50 bg-transparent"
                >
                  <a
                    href={`https://maps.google.com/?q=${listing.coordinates.lat},${listing.coordinates.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Navigation className="h-4 w-4 mr-2" />
                    Open in Maps
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
