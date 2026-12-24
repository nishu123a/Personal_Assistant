"use client";

import React, { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Mail, Lock, KeyRound, ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { AxiosError } from "axios";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { authApi } from "@/services";
import type { ApiError } from "@/types/api.types";

type RecoveryStep = "email" | "reset";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [step, setStep] = useState<RecoveryStep>("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{
    email?: string;
    otp?: string;
    newPassword?: string;
  }>({});

  const validateEmailStep = (): boolean => {
    const errs: typeof errors = {};
    if (!email.trim()) {
      errs.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = "Please enter a valid email address";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateResetStep = (): boolean => {
    const errs: typeof errors = {};
    if (!otp.trim()) {
      errs.otp = "OTP code is required";
    } else if (otp.trim().length !== 6) {
      errs.otp = "OTP must be exactly 6 digits";
    }

    if (!newPassword) {
      errs.newPassword = "New password is required";
    } else if (newPassword.length < 8) {
      errs.newPassword = "Password must be at least 8 characters";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSendOtp = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateEmailStep()) return;

    setLoading(true);
    try {
      await authApi.requestPasswordRecovery({ email: email.trim().toLowerCase() });
      toast(
        "info",
        "Recovery Code Dispatched",
        `A 6-digit recovery OTP has been sent to ${email}.`
      );
      setStep("reset");
    } catch (err) {
      const error = err as AxiosError<ApiError>;
      const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Could not initiate recovery. Please verify the email address.";
      toast("error", "Recovery Failed", message);
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateResetStep()) return;

    setLoading(true);
    try {
      await authApi.resetPassword({
        email: email.trim().toLowerCase(),
        otp: otp.trim(),
        newPassword,
      });

      toast(
        "success",
        "Password Reset Successful",
        "Your password has been updated. You can now sign in."
      );
      router.push("/login");
    } catch (err) {
      const error = err as AxiosError<ApiError>;
      const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Invalid OTP code or expired token. Please try again.";
      toast("error", "Reset Failed", message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-border-strong bg-surface/90 backdrop-blur-md shadow-2xl">
      <CardHeader className="space-y-2 pb-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-amber/30 bg-amber/10 text-amber mb-2">
          <KeyRound className="h-5 w-5" />
        </div>
        <CardTitle className="text-xl sm:text-2xl font-bold">
          {step === "email" ? "Password Recovery" : "Reset Credentials"}
        </CardTitle>
        <CardDescription>
          {step === "email"
            ? "Enter your registered email address to receive a 6-digit verification code."
            : `Enter the 6-digit OTP code sent to ${email} and choose a new password.`}
        </CardDescription>
      </CardHeader>

      {step === "email" ? (
        <form onSubmit={handleSendOtp} noValidate>
          <CardContent className="space-y-4">
            <Input
              id="email"
              label="Registered Email"
              type="email"
              placeholder="trader@quant.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
              prefixElement={<Mail className="h-4 w-4" />}
              autoComplete="email"
              required
            />
          </CardContent>

          <CardFooter className="flex flex-col gap-4 pt-2">
            <Button
              type="submit"
              variant="amber"
              size="lg"
              className="w-full text-black font-bold tracking-wide"
              loading={loading}
            >
              <span>Send Verification Code</span>
              <ArrowRight className="h-4 w-4" />
            </Button>

            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-1.5 font-mono text-xs text-text-secondary hover:text-text-primary transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Sign In</span>
            </Link>
          </CardFooter>
        </form>
      ) : (
        <form onSubmit={handleResetPassword} noValidate>
          <CardContent className="space-y-4">
            <Input
              id="otp"
              label="6-Digit OTP Code"
              placeholder="123456"
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
              error={errors.otp}
              prefixElement={<KeyRound className="h-4 w-4" />}
              className="font-mono text-base tracking-widest text-center"
              required
            />

            <Input
              id="newPassword"
              label="New Password"
              type="password"
              placeholder="Minimum 8 characters"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              error={errors.newPassword}
              prefixElement={<Lock className="h-4 w-4" />}
              autoComplete="new-password"
              hint="Must be at least 8 characters long."
              required
            />
          </CardContent>

          <CardFooter className="flex flex-col gap-4 pt-2">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full text-black font-bold tracking-wide"
              loading={loading}
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>Confirm Password Reset</span>
            </Button>

            <button
              type="button"
              onClick={() => setStep("email")}
              className="font-mono text-xs text-text-secondary hover:text-text-primary cursor-pointer"
            >
              Change Email Address
            </button>
          </CardFooter>
        </form>
      )}
    </Card>
  );
}

