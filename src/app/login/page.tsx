"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, Lock, AlertCircle } from "lucide-react";
import { logActivity } from "@/lib/audit-logger";
import { isAuthenticated } from "@/lib/auth";

// Hardcoded credentials (no DB/API)
const HARDCODED_USERNAME = "admin";
const HARDCODED_PASSWORD = "123456";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Check authentication once on mount
  useEffect(() => {
    if (isAuthenticated()) {
      const redirectTo = searchParams.get('redirect') || '/admin';
      router.replace(redirectTo);
    }
  }, [router, searchParams]);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;

    setIsLoading(true);
    setError(null);

    const valid =
      username.trim() === HARDCODED_USERNAME && password === HARDCODED_PASSWORD;

    if (valid) {
      const user = {
        id: 1,
        username: HARDCODED_USERNAME,
        email: "admin@mpsepang.gov.my",
        full_name: "Admin",
        role: "admin",
        status: "active",
      };
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("token", "authenticated");
      document.cookie =
        "auth_token=authenticated; path=/; max-age=604800; SameSite=Lax";
      window.dispatchEvent(new Event("userUpdated"));
      logActivity({
        action: "LOGIN",
        category: "SECURITY",
        resource: "Authentication",
        description: `User logged in: ${user.username}`,
        status: "SUCCESS",
      });
      router.push(searchParams.get("redirect") || "/admin");
    } else {
      setError("Invalid username or password.");
      logActivity({
        action: "LOGIN",
        category: "SECURITY",
        resource: "Authentication",
        description: `Failed login attempt: ${username || "(no username)"}`,
        status: "FAILED",
      });
    }
    setIsLoading(false);
  }, [username, password, isLoading, router, searchParams]);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative bg-cover bg-center bg-no-repeat bg-[url('/471421296_122101437548700221_4896284757673213399_n.jpg')]">
      <div className="absolute inset-0 bg-black/40" />
      <Card className="w-full max-w-md relative z-10">
        <CardHeader className="space-y-1 text-center">
          <div className="flex justify-center mb-4">
            <Image
              src="/images-2.png"
              alt="aRFi Cloud"
              width={120}
              height={120}
              className="object-contain"
              priority
              loading="eager"
            />
          </div>
          <CardTitle className="text-3xl font-bold">aRFi Cloud IOC Dashboard</CardTitle>
          <CardDescription>Sign in to your account to continue</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                <Input
                  id="username"
                  type="text"
                  placeholder="Enter your username"
                  className="pl-9"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  disabled={isLoading}
                  autoFocus
                  autoComplete="username"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  className="pl-9"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={isLoading}
                  autoComplete="current-password"
                />
              </div>
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  <Lock className="mr-2 h-4 w-4" />
                  Sign In
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

function LoginFormFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative bg-cover bg-center bg-no-repeat bg-[url('/471421296_122101437548700221_4896284757673213399_n.jpg')]">
      <div className="absolute inset-0 bg-black/40" />
      <Card className="w-full max-w-md relative z-10">
        <CardHeader className="space-y-1 text-center">
          <div className="flex justify-center mb-4">
            <Image src="/images-2.png" alt="aRFi Cloud" width={120} height={120} className="object-contain" priority />
          </div>
          <CardTitle className="text-3xl font-bold">aRFi Cloud IOC Dashboard</CardTitle>
          <CardDescription>Sign in to your account to continue</CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center py-8">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </CardContent>
      </Card>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginFormFallback />}>
      <LoginForm />
    </Suspense>
  );
}

