"use client";

import React, { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Mail, Lock, Eye, EyeOff, Terminal, ArrowRight } from "lucide-react";
import { AxiosError } from "axios";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { authApi } from "@/services";
import { useAuthStore } from "@/store/auth.store";
import type { ApiError } from "@/types/api.types";

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const setAuth = useAuthStore((s) => s.setAuth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const validate = (): boolean => {
    const errs: typeof errors = {};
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
      const data = await authApi.login({
        email: email.trim().toLowerCase(),
        password,
      });

      setAuth(data.user, data.accessToken, data.refreshToken);
      toast("success", "Authentication Successful", `Welcome back, ${data.user.fullName}`);
      router.push("/dashboard");
    } catch (err) {
      const error = err as AxiosError<ApiError>;
      const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Invalid credentials or connection rejected.";
      toast("error", "Sign In Failed", message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-border-strong bg-surface/90 backdrop-blur-md shadow-2xl">
      <CardHeader className="space-y-2 pb-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-emerald/30 bg-emerald/10 text-emerald mb-2">
          <Terminal className="h-5 w-5" />
        </div>
        <CardTitle className="text-xl sm:text-2xl font-bold">Terminal Sign In</CardTitle>
        <CardDescription>
          Access your institutional simulated workstation and streaming paper portfolio.
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit} noValidate>
        <CardContent className="space-y-4">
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
            <div className="flex items-center justify-between">
              <label
                htmlFor="password"
                className="block text-xs font-mono font-medium text-text-secondary tracking-wide uppercase"
              >
                Password
              </label>
              <Link
                href="/forgot-password"
                className="font-mono text-xs text-emerald hover:underline"
                tabIndex={-1}
              >
                Forgot Password?
              </Link>
            </div>
            <div className="relative flex items-center">
              <div className="absolute left-3 flex items-center pointer-events-none text-text-muted">
                <Lock className="h-4 w-4" />
              </div>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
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
            {errors.password && (
              <p className="text-xs font-mono text-crimson">{errors.password}</p>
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
            <span>Launch Session</span>
            <ArrowRight className="h-4 w-4" />
          </Button>

          <div className="text-center font-mono text-xs text-text-secondary">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-emerald font-bold hover:underline">
              Create Account
            </Link>
          </div>
        </CardFooter>
      </form>
    </Card>
  );
}

