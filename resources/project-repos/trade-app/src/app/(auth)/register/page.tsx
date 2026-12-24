"use client";

import React, { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Mail, Lock, User, Eye, EyeOff, Zap, ShieldCheck, ArrowRight } from "lucide-react";
import { AxiosError } from "axios";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { authApi } from "@/services";
import { useAuthStore } from "@/store/auth.store";
import type { ApiError } from "@/types/api.types";

export default function RegisterPage() {
  const router = useRouter();
  const { toast } = useToast();
  const setAuth = useAuthStore((s) => s.setAuth);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{
    fullName?: string;
    email?: string;
    password?: string;
  }>({});

  const validate = (): boolean => {
    const errs: typeof errors = {};

    if (!fullName.trim()) {
      errs.fullName = "Full name is required";
    } else if (fullName.trim().length < 2) {
      errs.fullName = "Name must be at least 2 characters";
    }

    if (!email.trim()) {
      errs.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = "Please enter a valid email address";
    }

    if (!password) {
      errs.password = "Password is required";
    } else if (password.length < 8) {
      errs.password = "Password must be at least 8 characters";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      // 1. Sign up user
      const signupData = await authApi.signup({
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        password,
      });

      // If signup returns auth tokens directly:
      if (signupData?.accessToken) {
        setAuth(signupData.user, signupData.accessToken, signupData.refreshToken);
      } else {
        // Fallback: Login immediately to obtain tokens
        const loginData = await authApi.login({
          email: email.trim().toLowerCase(),
          password,
        });
        setAuth(loginData.user, loginData.accessToken, loginData.refreshToken);
      }

      toast(
        "success",
        "Terminal Account Provisioned",
        `Welcome to TradeApp, ${fullName}! ₹10,00,000 simulated margin has been allocated.`
      );
      router.push("/dashboard");
    } catch (err) {
      const error = err as AxiosError<ApiError>;
      const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Registration failed. Email may already be registered.";
      toast("error", "Registration Failed", message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-border-strong bg-surface/90 backdrop-blur-md shadow-2xl">
      <CardHeader className="space-y-2 pb-5">
        {/* Instant Liquidity Badge */}
        <div className="inline-flex items-center gap-2 rounded-md border border-emerald/30 bg-emerald/10 px-3 py-1 font-mono text-[11px] font-bold text-emerald self-start">
          <Zap className="h-3.5 w-3.5" />
          <span>INSTANT ₹10,00,000 VIRTUAL CAPITAL</span>
        </div>
        <CardTitle className="text-xl sm:text-2xl font-bold">Open Workstation Account</CardTitle>
        <CardDescription>
          Zero KYC required. Get instant access to sub-second paper order execution.
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit} noValidate>
        <CardContent className="space-y-4">
          <Input
            id="fullName"
            label="Full Name"
            placeholder="Nishu Sinha"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            error={errors.fullName}
            prefixElement={<User className="h-4 w-4" />}
            autoComplete="name"
            required
          />

          <Input
            id="email"
            label="Email Address"
            type="email"
            placeholder="trader@quant.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
            prefixElement={<Mail className="h-4 w-4" />}
            autoComplete="email"
            required
          />

          <div className="space-y-1.5">
            <label
              htmlFor="password"
              className="block text-xs font-mono font-medium text-text-secondary tracking-wide uppercase"
            >
              Password
            </label>
            <div className="relative flex items-center">
              <div className="absolute left-3 flex items-center pointer-events-none text-text-muted">
                <Lock className="h-4 w-4" />
              </div>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Minimum 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
                className={`w-full rounded-lg border border-border-subtle bg-surface px-3.5 py-2 pl-9 pr-10 text-sm text-text-primary placeholder:text-text-muted transition-colors font-sans focus:border-emerald focus:bg-surface-elevated focus:outline-none focus:ring-1 focus:ring-emerald ${
                  errors.password ? "border-crimson focus:border-crimson focus:ring-crimson" : ""
                }`}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 text-text-muted hover:text-text-primary cursor-pointer"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {errors.password ? (
              <p className="text-xs font-mono text-crimson">{errors.password}</p>
            ) : (
              <p className="text-[11px] font-mono text-text-muted">
                Must be at least 8 characters long.
              </p>
            )}
          </div>
        </CardContent>

        <CardFooter className="flex flex-col gap-4 pt-2">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full text-black font-bold tracking-wide"
            loading={loading}
          >
            <span>Create Account & Claim ₹10L</span>
            <ArrowRight className="h-4 w-4" />
          </Button>

          <div className="text-center font-mono text-xs text-text-secondary">
            Already have an account?{" "}
            <Link href="/login" className="text-emerald font-bold hover:underline">
              Sign In
            </Link>
          </div>
        </CardFooter>
      </form>
    </Card>
  );
}

