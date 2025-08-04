"use client"

import { useState } from "react"
import { Button } from "../../../components/ui/button"
import { Card, CardContent, CardHeader } from "../../../components/ui/card"
import { Input } from "../../../components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../components/ui/select"
import { Building2, Eye, EyeOff, ArrowLeft, CheckCircle } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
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
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  userType: z.string().min(1, "Please select a role"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
})

type FormData = z.infer<typeof formSchema>

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  // Initialize form
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      userType: undefined,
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
      
      // Redirect based on user type
      switch (values.userType) {
        case "admin":
          router.push("/admin/onboarding")
          break
        case "lister":
          router.push("/lister/onboarding")
          break
        default:
          router.push("/browse")
      }
    } catch (error) {
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Visual */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-600 via-blue-500 to-cyan-500">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-32 right-20 w-40 h-40 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 left-32 w-48 h-48 bg-amber-300 rounded-full blur-3xl"></div>
            <div className="absolute top-1/3 right-1/3 w-32 h-32 bg-white rounded-full blur-2xl"></div>
          </div>

          {/* Content */}
          <div className="relative z-10 flex flex-col justify-center h-full p-12 text-white">
            <div className="max-w-md">
              <Typography as="h2" variant="h2" color="white" className="mb-6">
                Start Building Today
              </Typography>
              <Typography variant="lead" color="white" className="opacity-90 mb-8">
                Create beautiful directories that connect your community with local businesses, events, and services.
              </Typography>
              <div className="space-y-4">
                <Typography variant="small" color="white" className="flex items-center gap-3 opacity-90">
                  <CheckCircle className="w-5 h-5 text-amber-400" />
                  Free to start, scale as you grow
                </Typography>
                <Typography variant="small" color="white" className="flex items-center gap-3 opacity-90">
                  <CheckCircle className="w-5 h-5 text-amber-400" />
                  No technical skills required
                </Typography>
                <Typography variant="small" color="white" className="flex items-center gap-3 opacity-90">
                  <CheckCircle className="w-5 h-5 text-amber-400" />
                  Launch in minutes
                </Typography>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex-1 flex items-center justify-center p-4 bg-white">
        <div className="w-full max-w-md space-y-6 text-teal-600">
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
            <Typography as="h1" variant="h2" className="text-teal-600">Create your account</Typography>
            <Typography variant="muted" className="text-teal-600">
              Join thousands of directory owners and business listers
            </Typography>
          </div>

          {/* Form */}
          <Card className="border-teal-100">
            <CardHeader className="space-y-1">
              <Typography as="h2" variant="h3" className="text-center text-teal-600">Get Started</Typography>
              <Typography variant="muted" className="text-center text-teal-600">
                Choose your role and create your account to begin
              </Typography>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="firstName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>
                            <Typography variant="small" className="text-gray-500 mb-2">
                              First name
                            </Typography>
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="John"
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
                      name="lastName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>
                            <Typography variant="small" className="text-gray-500 mb-2">
                              Last name
                            </Typography>
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Doe"
                              className="pr-10 bg-white placeholder:text-gray-300 text-gray-500"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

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
                            type="email"
                            placeholder="john@example.com"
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
                    name="userType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          <Typography variant="small" className="text-gray-500 mb-2">
                            I want to
                          </Typography>
                        </FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="pr-10 bg-white placeholder:text-gray-300 text-gray-500">
                              <SelectValue placeholder="Select your role" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="bg-gray-50">
                            <SelectItem value="admin" className="text-gray-500">Create and manage directories</SelectItem>
                            <SelectItem value="lister" className="text-gray-500">List my business</SelectItem>
                            <SelectItem value="user" className="text-gray-500">Browse directories</SelectItem>
                          </SelectContent>
                        </Select>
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
                              type={showPassword ? "text" : "password"}
                              placeholder="Create a strong password"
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
                              {showPassword ? (
                                <EyeOff className="h-4 w-4 text-gray-500" />
                              ) : (
                                <Eye className="h-4 w-4 text-gray-500" />
                              )}
                            </Button>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    className="w-full bg-teal-600 hover:bg-teal-700"
                    disabled={isLoading}
                    size="lg"
                  >
                    {isLoading ? "Creating account..." : "Create Account"}
                  </Button>
                </form>
              </Form>

              <div className="mt-6 text-center">
                <Typography variant="small" className="text-gray-500">
                  Already have an account?{" "}
                  <Link href="/login" className="text-teal-600 hover:text-teal-700 hover:underline font-medium">
                    Sign in instead
                  </Link>
                </Typography>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
