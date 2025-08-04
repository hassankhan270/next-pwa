import { Button } from "./ui/button"
import { Card, CardContent, CardHeader } from "./ui/card"
import { Badge } from "./ui/badge"
import { ArrowRight, Building2, Palette, Code, CheckCircle, MapPin } from "lucide-react"
import { Typography } from "./ui/typography"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="px-4 lg:px-6 h-16 flex items-center border-b bg-white/95 backdrop-blur-sm sticky top-0 z-50">
        <Link className="flex items-center justify-center" href="/">
          <Building2 className="h-8 w-8 text-teal-600" />
          <Typography as="span" variant="large" className="ml-2 font-bold text-teal-600">DirectoryHub</Typography>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="#features">
            Features
          </Link>
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="#examples">
            Examples
          </Link>
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="#pricing">
            Pricing
          </Link>
        </nav>
        <div className="ml-6 flex gap-2">
          <Button variant="ghost" size="sm">
            Sign In
          </Button>
          <Button size="sm" className="bg-teal-600 hover:bg-teal-700">
            Get Started
          </Button>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-teal-600/20 via-blue-600/10 to-amber-500/20"></div>
          <div className="px-4 md:px-6 relative z-10">
            <div className="grid gap-6 lg:grid-cols-[1fr_500px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <Badge variant="secondary" className="w-fit bg-gradient-to-r from-teal-400 to-blue-500 text-white border-none px-4 py-1.5 rounded-full hover:opacity-90 transition-opacity">
                    Multi-Tenant Directory Platform
                  </Badge>
                  <Typography as="h1" variant="h1">
                    Create Beautiful <span className="text-teal-600">Visual Directories</span> That Connect Communities
                  </Typography>
                  <Typography variant="lead" color="muted">
                    Build stunning local business directories with visual category navigation. Perfect for beach towns,
                    downtown districts, and community hubs.
                  </Typography>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button size="lg" className="gap-2 bg-teal-600 hover:bg-teal-700">
                    Create Your Directory <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-teal-200 text-teal-700 hover:bg-teal-50 bg-transparent"
                  >
                    View Live Demo
                  </Button>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-teal-400/20 to-amber-400/20 rounded-lg blur-3xl"></div>
                  <div className="relative bg-white rounded-lg shadow-2xl border border-white/20 p-1">
                    {/* Mock Directory Interface */}
                    <div className="bg-gradient-to-br from-teal-500 to-blue-600 rounded-lg overflow-hidden">
                      <DirectoryPreview />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Live Directory Examples */}
        <section id="examples" className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-br from-slate-50 to-teal-50/30">
          <div className="px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <Typography as="h2" variant="h2" className="text-gray-500">See It In Action</Typography>
              <Typography variant="lead" color="muted" className="text-gray-500">
                Experience the beautiful visual directory interface your community will love
              </Typography>
            </div>

            {/* Full Directory Example */}
            <div className="max-w-4xl mx-auto">
              <Card className="overflow-hidden shadow-2xl border-0">
                <div className="bg-gradient-to-br from-teal-600 via-teal-500 to-blue-500 relative min-h-[600px]">
                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl"></div>
                    <div className="absolute bottom-20 right-20 w-40 h-40 bg-amber-300 rounded-full blur-3xl"></div>
                  </div>

                  {/* Header */}
                  <div className="relative z-10 text-center pt-12 pb-8">
                    <h1 className="text-4xl md:text-6xl font-bold text-white tracking-wider">EXPLORE</h1>
                    <h2 className="text-2xl md:text-4xl font-bold text-white/90 tracking-wider">DOWNTOWN DISTRICT</h2>
                    <div className="mt-4 inline-block bg-amber-400 text-slate-800 px-6 py-2 rounded-full font-semibold tracking-wide">
                      DISCOVER. SUPPORT. LOCAL.
                    </div>
                  </div>

                  {/* Category Grid */}
                  <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-4 p-6 max-w-3xl mx-auto">
                    {/* Local Dining */}
                    <div className="relative group cursor-pointer">
                      <div className="absolute inset-0 bg-gradient-to-br from-orange-400/80 to-red-500/80 rounded-lg"></div>
                      <div className="relative bg-black/20 rounded-lg p-6 h-32 flex items-center justify-center backdrop-blur-sm border border-white/20 hover:bg-black/30 transition-all">
                        <h3 className="text-2xl font-bold text-white tracking-wider text-center">LOCAL DINING</h3>
                      </div>
                    </div>

                    {/* Local Shopping */}
                    <div className="relative group cursor-pointer">
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-400/80 to-pink-500/80 rounded-lg"></div>
                      <div className="relative bg-black/20 rounded-lg p-6 h-32 flex items-center justify-center backdrop-blur-sm border border-white/20 hover:bg-black/30 transition-all">
                        <h3 className="text-2xl font-bold text-white tracking-wider text-center">LOCAL SHOPPING</h3>
                      </div>
                    </div>

                    {/* Local Services */}
                    <div className="relative group cursor-pointer">
                      <div className="absolute inset-0 bg-gradient-to-br from-green-400/80 to-emerald-500/80 rounded-lg"></div>
                      <div className="relative bg-black/20 rounded-lg p-6 h-32 flex items-center justify-center backdrop-blur-sm border border-white/20 hover:bg-black/30 transition-all">
                        <h3 className="text-2xl font-bold text-white tracking-wider text-center">LOCAL SERVICES</h3>
                      </div>
                    </div>

                    {/* Local Events */}
                    <div className="relative group cursor-pointer">
                      <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/80 to-orange-500/80 rounded-lg"></div>
                      <div className="relative bg-black/20 rounded-lg p-6 h-32 flex items-center justify-center backdrop-blur-sm border border-white/20 hover:bg-black/30 transition-all">
                        <h3 className="text-2xl font-bold text-white tracking-wider text-center">LOCAL EVENTS</h3>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Section */}
                  <div className="relative z-10 text-center pb-8">
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20">
                      <MapPin className="h-4 w-4 text-white" />
                      <span className="text-white text-sm">Downtown District • Main Street</span>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="w-full py-12 md:py-24 lg:py-32">
          <div className="px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <Typography as="h2" variant="h2">
                  Everything You Need for Visual Directories
                </Typography>
                <Typography variant="lead" color="muted">
                  Create directories that people love to explore with beautiful visual navigation and local focus.
                </Typography>
              </div>
            </div>
            <div className="mx-auto grid max-w-6xl gap-6 py-12 lg:grid-cols-3 lg:gap-8">
              <Card className="border-teal-100 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Palette className="h-6 w-6 text-teal-600" />
                    <Typography as="h3" variant="h4">Visual Category Design</Typography>
                  </div>
                  <Typography variant="muted">
                    Create stunning category overlays with custom backgrounds and typography
                  </Typography>
                </CardHeader>
                <CardContent className="space-y-2">
                  <ul className="space-y-1 text-sm">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-teal-500" />
                      <Typography variant="small">Gradient backgrounds & overlays</Typography>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-teal-500" />
                      <Typography variant="small">Custom fonts & text styling</Typography>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-teal-500" />
                      <Typography variant="small">Responsive grid layouts</Typography>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-teal-100 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Building2 className="h-6 w-6 text-teal-600" />
                    <Typography as="h3" variant="h4">Local Business Focus</Typography>
                  </div>
                  <Typography variant="muted">
                    Perfect for community directories that support local businesses
                  </Typography>
                </CardHeader>
                <CardContent className="space-y-2">
                  <ul className="space-y-1 text-sm">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-teal-500" />
                      <Typography variant="small">"Support Local" messaging</Typography>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-teal-500" />
                      <Typography variant="small">Community-focused design</Typography>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-teal-500" />
                      <Typography variant="small">Local event integration</Typography>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-teal-100 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Code className="h-6 w-6 text-teal-600" />
                    <Typography as="h3" variant="h4">Easy Embedding</Typography>
                  </div>
                  <Typography variant="muted">
                    Embed your beautiful directory anywhere with simple code
                  </Typography>
                </CardHeader>
                <CardContent className="space-y-2">
                  <ul className="space-y-1 text-sm">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-teal-500" />
                      <Typography variant="small">One-click embed generation</Typography>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-teal-500" />
                      <Typography variant="small">Responsive iframe code</Typography>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-teal-500" />
                      <Typography variant="small">Category-specific embeds</Typography>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Directory Types */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-br from-slate-50 to-blue-50/30">
          <div className="px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <Typography as="h2" variant="h2" className="text-gray-500">Perfect for Any Community</Typography>
                <Typography variant="lead" color="muted" className="text-gray-500">
                  Create beautiful directories for beach towns, downtown districts, neighborhoods, and more
                </Typography>
              </div>
            </div>
            <div className="mx-auto grid max-w-6xl gap-6 py-12 lg:grid-cols-2 lg:gap-8">
              <Card className="overflow-hidden border-0 shadow-lg border border-white">
                <div className="relative h-48 bg-gradient-to-br from-teal-400 via-blue-500 to-cyan-500">
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white">
                      <Typography as="h3" variant="h3" color="white">EXPLORE SEASIDE</Typography>
                      <Typography variant="small" color="white" className="opacity-90 tracking-wide">OCEAN. COMMUNITY. LOCAL.</Typography>
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <Typography as="h4" variant="h4" className="mb-2">Beach Community Directory</Typography>
                  <Typography variant="muted" className="mb-4">
                    Perfect for coastal towns with restaurants, rentals, activities, and local events.
                  </Typography>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary" className="bg-gradient-to-r from-orange-400 to-pink-500 text-white border-none px-4 py-1 rounded-full hover:opacity-90 transition-opacity">Beach Dining</Badge>
                    <Badge variant="secondary" className="bg-gradient-to-r from-blue-400 to-indigo-500 text-white border-none px-4 py-1 rounded-full hover:opacity-90 transition-opacity">Vacation Rentals</Badge>
                    <Badge variant="secondary" className="bg-gradient-to-r from-green-400 to-emerald-500 text-white border-none px-4 py-1 rounded-full hover:opacity-90 transition-opacity">Water Sports</Badge>
                    <Badge variant="secondary" className="bg-gradient-to-r from-purple-400 to-violet-500 text-white border-none px-4 py-1 rounded-full hover:opacity-90 transition-opacity">Local Events</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card className="overflow-hidden border-0 shadow-lg border border-white">
                <div className="relative h-48 bg-gradient-to-br from-purple-400 via-pink-500 to-rose-500">
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white">
                      <Typography as="h3" variant="h3" color="white">DISCOVER ARTS DISTRICT</Typography>
                      <Typography variant="small" color="white" className="opacity-90 tracking-wide">CREATE. INSPIRE. CONNECT.</Typography>
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <Typography as="h4" variant="h4" className="mb-2">Arts & Culture Directory</Typography>
                  <Typography variant="muted" className="mb-4">
                    Showcase galleries, studios, theaters, and creative spaces in your arts district.
                  </Typography>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary" className="bg-gradient-to-r from-rose-400 to-red-500 text-white border-none px-4 py-1 rounded-full hover:opacity-90 transition-opacity">Art Galleries</Badge>
                    <Badge variant="secondary" className="bg-gradient-to-r from-amber-400 to-orange-500 text-white border-none px-4 py-1 rounded-full hover:opacity-90 transition-opacity">Studios</Badge>
                    <Badge variant="secondary" className="bg-gradient-to-r from-teal-400 to-cyan-500 text-white border-none px-4 py-1 rounded-full hover:opacity-90 transition-opacity">Theaters</Badge>
                    <Badge variant="secondary" className="bg-gradient-to-r from-indigo-400 to-purple-500 text-white border-none px-4 py-1 rounded-full hover:opacity-90 transition-opacity">Workshops</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="w-full py-12 md:py-24 lg:py-32">
          <div className="px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <Typography as="h2" variant="h2">Simple, Transparent Pricing</Typography>
                <Typography variant="lead" color="muted">
                  Start free and scale as your community grows. No hidden fees, no surprises.
                </Typography>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl gap-6 py-12 lg:grid-cols-3 lg:gap-8">
              <Card>
                <CardHeader>
                  <Typography as="h3" variant="h4">Community</Typography>
                  <Typography variant="muted">Perfect for small local directories</Typography>
                  <Typography as="div" variant="h2">Free</Typography>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <Typography variant="small">1 Directory</Typography>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <Typography variant="small">Up to 50 listings</Typography>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <Typography variant="small">Basic visual themes</Typography>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <Typography variant="small">Community support</Typography>
                    </li>
                  </ul>
                  <Button className="w-full bg-teal-600 hover:bg-teal-700">Get Started</Button>
                </CardContent>
              </Card>

              <Card className="border-teal-200 relative">
                <Badge className="absolute -top-2 left-1/2 -translate-x-1/2 bg-teal-600">Most Popular</Badge>
                <CardHeader>
                  <Typography as="h3" variant="h4">Professional</Typography>
                  <Typography variant="muted">For growing community directories</Typography>
                  <Typography as="div" variant="h2">
                    $29<Typography as="span" variant="small" className="font-normal">/month</Typography>
                  </Typography>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <Typography variant="small">5 Directories</Typography>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <Typography variant="small">Unlimited listings</Typography>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <Typography variant="small">Custom visual themes</Typography>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <Typography variant="small">Advanced embedding</Typography>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <Typography variant="small">Priority support</Typography>
                    </li>
                  </ul>
                  <Button className="w-full bg-teal-600 hover:bg-teal-700">Start Free Trial</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <Typography as="h3" variant="h4">Enterprise</Typography>
                  <Typography variant="muted">For large organizations</Typography>
                  <Typography as="div" variant="h2">Custom</Typography>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <Typography variant="small">Unlimited directories</Typography>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <Typography variant="small">White-label options</Typography>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <Typography variant="small">Custom development</Typography>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <Typography variant="small">Dedicated support</Typography>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <Typography variant="small">SLA guarantee</Typography>
                    </li>
                  </ul>
                  <Button
                    className="w-full bg-teal-600 hover:bg-teal-700"
                  >
                    Contact Sales
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-br from-teal-600 to-blue-600 text-white">
          <div className="px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <Typography as="h2" variant="h2" color="white">Ready to Build Your Visual Directory?</Typography>
                <Typography variant="lead" color="white" className="opacity-90">
                  Join communities worldwide who use DirectoryHub to connect locals with businesses.
                </Typography>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button size="lg" className="gap-2 bg-white text-teal-600 hover:bg-white/90">
                  Start Building Today <ArrowRight className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white/20 text-white hover:bg-white/10 bg-transparent"
                >
                  Schedule Demo
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t bg-slate-50">
        <Typography variant="small" color="muted" className="text-gray-500">© 2024 DirectoryHub. All rights reserved.</Typography>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6 text-gray-500">
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            <Typography variant="small">Terms of Service</Typography>
          </Link>
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            <Typography variant="small">Privacy Policy</Typography>
          </Link>
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            <Typography variant="small">Contact</Typography>
          </Link>
        </nav>
      </footer>
    </div>
  )
}

// Directory Preview Component
function DirectoryPreview() {
  return (
    <div className="min-h-[400px] relative text-white">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-4 left-4 w-20 h-20 bg-white rounded-full blur-2xl"></div>
        <div className="absolute bottom-8 right-8 w-24 h-24 bg-amber-300 rounded-full blur-2xl"></div>
      </div>

      {/* Header */}
      <div className="relative z-10 text-center pt-8 pb-6">
        <Typography as="h1" variant="h3" color="white">EXPLORE</Typography>
        <Typography as="h2" variant="h4" color="white" className="opacity-90">YOUR COMMUNITY</Typography>
        <div className="mt-2 inline-block bg-amber-400 text-slate-800 px-4 py-1 rounded-full text-sm font-semibold tracking-wide">
          SUPPORT. LOVE. LOCAL.
        </div>
      </div>

      {/* Mini Category Grid */}
      <div className="relative z-10 grid grid-cols-2 gap-3 p-4 max-w-sm mx-auto">
        <div className="bg-orange-400/80 rounded-lg p-3 h-16 flex items-center justify-center backdrop-blur-sm border border-white/20">
          <Typography variant="small" color="white" className="font-bold text-center">LOCAL EATS</Typography>
        </div>
        <div className="bg-purple-400/80 rounded-lg p-3 h-16 flex items-center justify-center backdrop-blur-sm border border-white/20">
          <Typography variant="small" color="white" className="font-bold text-center">LOCAL SHOPS</Typography>
        </div>
        <div className="bg-green-400/80 rounded-lg p-3 h-16 flex items-center justify-center backdrop-blur-sm border border-white/20">
          <Typography variant="small" color="white" className="font-bold text-center">LOCAL FUN</Typography>
        </div>
        <div className="bg-yellow-400/80 rounded-lg p-3 h-16 flex items-center justify-center backdrop-blur-sm border border-white/20">
          <Typography variant="small" color="white" className="font-bold text-center">LOCAL EVENTS</Typography>
        </div>
      </div>
    </div>
  )
}
