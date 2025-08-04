"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Building2, ArrowLeft, Shield, RefreshCw } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "../../../components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../components/ui/card"
import { Input } from "../../../components/ui/input"

export default function VerifyOTPPage() {
  const [otp, setOtp] = useState(["", "", "", "", "", ""])
  const [isLoading, setIsLoading] = useState(false)
  const [isResending, setIsResending] = useState(false)
  const [timeLeft, setTimeLeft] = useState(60)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])
  const router = useRouter()

  // Countdown timer
  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [timeLeft])

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return

    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const otpString = otp.join("")
    if (otpString.length !== 6) return

    setIsLoading(true)

    // Simulate OTP verification
    setTimeout(() => {
      setIsLoading(false)
      router.push("/reset-password")
    }, 1000)
  }

  const handleResendOTP = async () => {
    setIsResending(true)
    setTimeLeft(60)

    // Simulate resending OTP
    setTimeout(() => {
      setIsResending(false)
    }, 1000)
  }

  const isOtpComplete = otp.every((digit) => digit !== "")

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Form */}
      <div className="flex-1 flex items-center justify-center p-4 bg-white">
        <div className="w-full max-w-md space-y-6">
          {/* Back to Forgot Password */}
          <Link
            href="/forgot-password"
            className="inline-flex items-center gap-2 text-sm text-teal-600 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to forgot password
          </Link>

          {/* Header */}
          <div className="space-y-2 text-center">
            <div className="flex items-center justify-center mb-6">
              <Building2 className="h-10 w-10 text-teal-600" />
              <span className="ml-2 text-2xl font-bold text-teal-600">DirectoryHub</span>
            </div>
            <div className="flex items-center justify-center mb-4">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center">
                <Shield className="h-8 w-8 text-teal-600" />
              </div>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-teal-600">Verify your email</h1>
            <p className="text-muted-foreground text-teal-600">
              We've sent a 6-digit verification code to your email address. Enter it below to continue.
            </p>
          </div>

          {/* Form */}
          <Card className="border-teal-100">
            <CardHeader className="space-y-1">
              <CardTitle className="text-2xl text-center text-teal-600">Enter Verification Code</CardTitle>
              <CardDescription className="text-center text-teal-600">
                Please enter the 6-digit code sent to your email
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* OTP Input */}
                <div className="flex justify-center gap-2">
                  {otp.map((digit, index) => (
                    <Input
                      key={index}
                      ref={(el: HTMLInputElement | null) => {
                        if (el) {
                          inputRefs.current[index] = el
                        }
                      }}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      className="w-12 h-12 text-center text-lg font-semibold focus:ring-teal-500 focus:border-teal-500 bg-white placeholder:text-gray-300 text-gray-500"
                    />
                  ))}
                </div>

                <Button
                  type="submit"
                  className="w-full bg-teal-600 hover:bg-teal-700"
                  disabled={isLoading || !isOtpComplete}
                  size="lg"
                >
                  {isLoading ? "Verifying..." : "Verify Code"}
                </Button>
              </form>

              {/* Resend Code */}
              <div className="mt-6 text-center">
                <p className="text-sm text-muted-foreground mb-2 text-gray-500">Didn't receive the code?</p>
                {timeLeft > 0 ? (
                  <p className="text-sm text-muted-foreground">
                    Resend code in <span className="font-medium text-teal-600">{timeLeft}s</span>
                  </p>
                ) : (
                  <Button
                    variant="ghost"
                    onClick={handleResendOTP}
                    disabled={isResending}
                    className="text-teal-600 hover:text-teal-700 hover:bg-teal-50"
                  >
                    {isResending ? (
                      <>
                        <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                        Resending...
                      </>
                    ) : (
                      "Resend verification code"
                    )}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Right Side - Visual */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-600 via-blue-500 to-cyan-500">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-32 right-20 w-40 h-40 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 left-32 w-48 h-48 bg-amber-300 rounded-full blur-3xl"></div>
          </div>

          {/* Content */}
          <div className="relative z-10 flex flex-col justify-center h-full p-12 text-white">
            <div className="max-w-md">
              <h2 className="text-4xl font-bold mb-6">Almost There!</h2>
              <p className="text-xl text-white/90 mb-8">
                We're just making sure it's really you. This extra step helps keep your directory and community data
                secure.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                  <span className="text-white/90">Secure verification process</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                  <span className="text-white/90">Protect your account</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                  <span className="text-white/90">Quick and easy</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
