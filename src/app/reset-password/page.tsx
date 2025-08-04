"use client"

import { useState } from "react"
import { Building2, Eye, EyeOff, CheckCircle, Lock } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader } from "../../../components/ui/card"
import { Input } from "../../../components/ui/input"
import { Button } from "../../../components/ui/button"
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
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords must match",
  path: ["confirmPassword"],
})

type FormData = z.infer<typeof formSchema>

export default function ResetPasswordPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const router = useRouter()

  // Initialize form
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
    password: "",
    confirmPassword: "",
    },
  })

  // Form submission handler
  const onSubmit = async (values: FormData) => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))
      console.log(values)
      setIsSuccess(true)
    } catch (error) {
      console.error(error)
    } finally {
      setIsLoading(false)
  }
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-teal-50 to-blue-50">
        <div className="w-full max-w-md space-y-6">
          <Card className="border-teal-100 text-center">
            <CardHeader className="space-y-4">
              <div className="flex items-center justify-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
              </div>
              <div>
                <Typography as="h1" variant="h2">Password Reset Successful!</Typography>
                <Typography variant="muted" className="mt-2">
                  Your password has been successfully updated. You can now sign in with your new password.
                </Typography>
              </div>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full bg-teal-600 hover:bg-teal-700" size="lg">
                <Link href="/login">Continue to Sign In</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Form */}
      <div className="flex-1 flex items-center justify-center p-4 bg-white">
        <div className="w-full max-w-md space-y-6">
          {/* Header */}
          <div className="space-y-2 text-center">
            <div className="flex items-center justify-center mb-6">
              <Building2 className="h-10 w-10 text-teal-600" />
              <Typography as="span" variant="large" className="ml-2 font-bold text-teal-600">DirectoryHub</Typography>
            </div>
            <div className="flex items-center justify-center mb-4">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center">
                <Lock className="h-8 w-8 text-teal-600" />
              </div>
            </div>
            <Typography as="h1" variant="h2" className="text-teal-600">Create new password</Typography>
            <Typography variant="muted" className="text-teal-600">
              Your new password must be different from your previous password and meet our security requirements.
            </Typography>
          </div>

          {/* Form */}
          <Card className="border-teal-100">
            <CardHeader className="space-y-1">
              <Typography as="h2" variant="h3" className="text-center text-teal-600">Reset Your Password</Typography>
              <Typography variant="muted" className="text-center text-teal-600">Enter your new password below</Typography>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          <Typography variant="small" className="text-gray-500 mb-2">
                            New Password
                          </Typography>
                        </FormLabel>
                        <FormControl>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your new password"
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

                  <FormField
                    control={form.control}
                    name="confirmPassword"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          <Typography variant="small" className="text-gray-500 mb-2">
                            Confirm New Password
                          </Typography>
                        </FormLabel>
                        <FormControl>
                  <div className="relative">
                    <Input
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm your new password"
                      className="pr-10 bg-white placeholder:text-gray-300 text-gray-500"
                              {...field}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                              {showConfirmPassword ? (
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

                {/* Password Requirements */}
                <div className="space-y-2">
                  <Typography variant="small" className="font-medium text-gray-500">Password must contain:</Typography>
                  <div className="space-y-1">
                    <Typography variant="small" color="muted" className="flex items-center gap-2 text-gray-500">
                      <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
                      At least 8 characters
                    </Typography>
                    <Typography variant="small" color="muted" className="flex items-center gap-2 text-gray-500">
                      <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
                      One uppercase letter
                    </Typography>
                    <Typography variant="small" color="muted" className="flex items-center gap-2 text-gray-500">
                      <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
                      One lowercase letter
                    </Typography>
                    <Typography variant="small" color="muted" className="flex items-center gap-2 text-gray-500">
                      <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
                      One number
                    </Typography>
                  </div>
                </div>

                  <Button
                    type="submit"
                    className="w-full bg-teal-600 hover:bg-teal-700"
                    disabled={isLoading}
                    size="lg"
                  >
                  {isLoading ? "Updating password..." : "Update Password"}
                </Button>
              </form>
              </Form>

              <div className="mt-6 text-center">
                <Typography variant="small" className="text-gray-500">
                  Remember your password?{" "}
                  <Link href="/login" className="text-teal-600 hover:text-teal-700 hover:underline font-medium">
                    Sign in instead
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
          </div>

          {/* Content */}
          <div className="relative z-10 flex flex-col justify-center h-full p-12 text-white">
            <div className="max-w-md">
              <Typography as="h2" variant="h2" color="white" className="mb-6">Secure Your Account</Typography>
              <Typography variant="lead" color="white" className="opacity-90 mb-8">
                Create a strong password to protect your directory and keep your community data safe and secure.
              </Typography>
              <div className="space-y-4">
                <Typography variant="small" color="white" className="flex items-center gap-3 opacity-90">
                  <CheckCircle className="w-5 h-5 text-amber-400" />
                  Enhanced security
                </Typography>
                <Typography variant="small" color="white" className="flex items-center gap-3 opacity-90">
                  <CheckCircle className="w-5 h-5 text-amber-400" />
                  Protected community data
                </Typography>
                <Typography variant="small" color="white" className="flex items-center gap-3 opacity-90">
                  <CheckCircle className="w-5 h-5 text-amber-400" />
                  Peace of mind
                </Typography>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
