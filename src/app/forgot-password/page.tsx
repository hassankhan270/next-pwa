"use client"

import { useState } from "react"
import { Button } from "../../../components/ui/button"
import { Card, CardContent, CardHeader } from "../../../components/ui/card"
import { Input } from "../../../components/ui/input"
import { Building2, ArrowLeft, Mail, CheckCircle } from "lucide-react"
import { Typography } from "../../../components/ui/typography"
import Link from "next/link"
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
})

type FormData = z.infer<typeof formSchema>

export default function ForgotPasswordPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  // Initialize form
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  })

  // Form submission handler
  const onSubmit = async (values: FormData) => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))
      console.log(values)
      setIsSubmitted(true)
    } catch (error) {
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-teal-50 to-blue-50">
        <div className="w-full max-w-md space-y-6">
          <Card className="border-teal-100 text-center">
            <CardHeader className="space-y-4">
              <div className="flex items-center justify-center">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center">
                  <Mail className="h-8 w-8 text-teal-600" />
                </div>
              </div>
              <div>
                <Typography as="h1" variant="h2">Check your email</Typography>
                <Typography variant="muted" className="mt-2">
                  We've sent a password reset link to <strong>{form.getValues("email")}</strong>
                </Typography>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <Typography variant="small" color="muted">
                Didn't receive the email? Check your spam folder or try again with a different email address.
              </Typography>
              <div className="space-y-2">
                <Button
                  onClick={() => setIsSubmitted(false)}
                  variant="outline"
                  className="w-full border-teal-200 text-teal-700 hover:bg-teal-50 bg-transparent"
                >
                  Try different email
                </Button>
                <Button asChild className="w-full bg-teal-600 hover:bg-teal-700">
                  <Link href="/login">Back to sign in</Link>
                </Button>
              </div>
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
          {/* Back to Login */}
          <Link
            href="/login"
            className="inline-flex items-center gap-2 hover:text-teal-600 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 text-teal-600" />
            <Typography variant="small" color="muted" className="text-teal-600">Back to sign in</Typography>
          </Link>

          {/* Header */}
          <div className="space-y-2 text-center">
            <div className="flex items-center justify-center mb-6">
              <Building2 className="h-10 w-10 text-teal-600" />
              <Typography as="span" variant="large" className="ml-2 font-bold text-teal-600">DirectoryHub</Typography>
            </div>
            <Typography as="h1" variant="h2" className="text-teal-600">Forgot your password?</Typography>
            <Typography variant="muted" className="text-teal-600">
              No worries! Enter your email address and we'll send you a link to reset your password.
            </Typography>
          </div>

          {/* Form */}
          <Card className="border-teal-100">
            <CardHeader className="space-y-1">
              <Typography as="h2" variant="h3" className="text-center text-teal-600">Reset Password</Typography>
              <Typography variant="muted" className="text-center text-teal-600">
                Enter your email address to receive a reset link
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
                    type="email"
                    placeholder="Enter your email address"
                            className="pr-10 bg-white placeholder:text-gray-300 text-gray-500"
                            {...field}
                  />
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
                  {isLoading ? "Sending reset link..." : "Send Reset Link"}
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
              <Typography as="h2" variant="h2" color="white" className="mb-6 text-white">We've Got You Covered</Typography>
              <Typography variant="lead" color="white" className="opacity-90 mb-8 text-white">
                Forgot your password? It happens to the best of us. We'll help you get back to building your community
                directory in no time.
              </Typography>
              <div className="space-y-4">
                <Typography variant="small" color="white" className="flex items-center gap-3 opacity-90">
                  <CheckCircle className="w-5 h-5 text-amber-400" />
                  Secure password reset
                </Typography>
                <Typography variant="small" color="white" className="flex items-center gap-3 opacity-90">
                  <CheckCircle className="w-5 h-5 text-amber-400" />
                  Quick email delivery
                </Typography>
                <Typography variant="small" color="white" className="flex items-center gap-3 opacity-90">
                  <CheckCircle className="w-5 h-5 text-amber-400" />
                  Back to building in minutes
                </Typography>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
