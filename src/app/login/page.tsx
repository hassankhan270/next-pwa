"use client"

import Link from "next/link"
import { useState } from "react"
import { Card, CardContent, CardHeader } from "../../../components/ui/card"
import { Building2, Eye, EyeOff, ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"
import { Button } from "../../../components/ui/button"
import { Input } from "../../../components/ui/input"
import { Typography } from "../../../components/ui/typography"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../../../components/ui/form"

// Define form schema
const formSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
})

type FormData = z.infer<typeof formSchema>

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  // Initialize form
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  // Form submission handler
  const onSubmit = async (values: FormData) => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))
      console.log(values)
      router.push("/dashboard")
    } catch (error) {
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Form */}
      <div className="flex-1 flex items-center justify-center p-4 bg-white">
        <div className="w-full max-w-md space-y-6">
          {/* Back to Home */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 hover:text-teal-600 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 text-teal-600" />
            <Typography variant="small" color="muted" className="text-teal-600">Back to home</Typography>
          </Link>

          {/* Header */}
          <div className="space-y-2 text-center">
            <div className="flex items-center justify-center mb-6">
              <Building2 className="h-10 w-10 text-teal-600" />
              <Typography as="span" variant="large" className="ml-2 font-bold text-teal-600">DirectoryHub</Typography>
            </div>
            <Typography as="h1" variant="h2" className="text-teal-600">Welcome back</Typography>
            <Typography variant="muted" className="text-teal-600">
              Sign in to your account to continue building your community
            </Typography>
          </div>

          {/* Form */}
          <Card className="border-teal-100">
            <CardHeader className="space-y-1">
              <Typography as="h2" variant="h3" className="text-center text-teal-600">Sign In</Typography>
              <Typography variant="muted" className="text-center text-teal-600">
                Enter your credentials to access your directory dashboard
              </Typography>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          <Typography variant="small" className="text-gray-500 mb-2">
                            Email address
                          </Typography>
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Enter your email"
                            className="pr-10 bg-white placeholder:text-gray-300 text-gray-500"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          <Typography variant="small" className="text-gray-500 mb-2">
                            Password
                          </Typography>
                        </FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Input
                              placeholder="Enter your password"
                              type={showPassword ? "text" : "password"}
                              className="pr-10 bg-white placeholder:text-gray-300 text-gray-500"
                              {...field}
                            />
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                              onClick={() => setShowPassword(!showPassword)}
                            >
                              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </Button>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="flex items-center justify-between">
                    <Link
                      href="/forgot-password"
                      className="text-teal-600 hover:text-teal-700 hover:underline"
                    >
                      <Typography variant="small">Forgot your password?</Typography>
                    </Link>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-teal-600 hover:bg-teal-700"
                    disabled={isLoading}
                    size="lg"
                  >
                    {isLoading ? "Signing in..." : "Sign In"}
                  </Button>
                </form>
              </Form>

              <div className="mt-6 text-center">
                <Typography variant="small" className="text-gray-500">
                  Don't have an account?{" "}
                  <Link href="/register" className="text-teal-600 hover:text-teal-700 hover:underline font-medium">
                    Create one now
                  </Link>
                </Typography>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Right Side - Visual */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-600 via-teal-500 to-blue-500">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-20 w-40 h-40 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-32 right-32 w-48 h-48 bg-amber-300 rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-white rounded-full blur-2xl"></div>
          </div>

          {/* Content */}
          <div className="relative z-10 flex flex-col justify-center h-full p-12 text-white">
            <div className="max-w-md">
              <Typography as="h2" variant="h2" color="white" className="mb-6 text-white">
                Connect Your Community
              </Typography>
              <Typography variant="lead" color="white" className="opacity-90 mb-8 text-white">
                Join thousands of directory owners who trust DirectoryHub to power their local communities and business
                networks.
              </Typography>
              <div className="space-y-4">
                <Typography variant="small" color="white" className="flex items-center gap-3 opacity-90">
                  <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                  Beautiful visual directories
                </Typography>
                <Typography variant="small" color="white" className="flex items-center gap-3 opacity-90">
                  <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                  Easy embedding anywhere
                </Typography>
                <Typography variant="small" color="white" className="flex items-center gap-3 opacity-90">
                  <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                  Support local businesses
                </Typography>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
