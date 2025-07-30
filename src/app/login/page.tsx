"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

export default function LoginPage() {
  const [activeTab, setActiveTab] = useState("investor");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  // Check if we're in development mode
  const isDevelopment = process.env.NODE_ENV === "development";

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // TODO: Implement actual authentication logic
    console.log("Login attempt:", { email, password, role: isDevelopment ? activeTab : "auto-detected" });
    
    // Redirect to appropriate dashboard
    const role = isDevelopment ? activeTab : "investor"; // Default to investor for now
    router.push(`/dashboard/${role}`);
    
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-green-50 p-4">
      <div className="w-full max-w-md">
        <Card className="shadow-lg">
          <CardHeader className="text-center space-y-4">
            <div className="flex justify-center">
              <Image
                src="/logo.svg"
                alt="McDermott"
                width={48}
                height={48}
                className="h-12 w-12"
              />
            </div>
            <div>
              <CardTitle className="text-2xl">Welcome Back</CardTitle>
              <p className="text-muted-foreground mt-2">
                Sign in to your McDermott account
              </p>
            </div>
          </CardHeader>
          <CardContent>
            {isDevelopment ? (
              // Development mode: Show role tabs
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="investor">
                    <Badge variant="outline" className="text-xs">Investor</Badge>
                  </TabsTrigger>
                  <TabsTrigger value="worker">
                    <Badge variant="outline" className="text-xs">Worker</Badge>
                  </TabsTrigger>
                  <TabsTrigger value="admin">
                    <Badge variant="outline" className="text-xs">Admin</Badge>
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="investor" className="space-y-4 mt-6">
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="investor-email">Email</Label>
                      <Input
                        id="investor-email"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="investor-password">Password</Label>
                      <Input
                        id="investor-password"
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                      {isLoading ? "Signing In..." : "Sign In as Investor"}
                    </Button>
                  </form>
                  <div className="text-center">
                    <Button variant="link" className="text-sm">
                      Forgot password?
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="worker" className="space-y-4 mt-6">
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="worker-username">Username</Label>
                      <Input
                        id="worker-username"
                        type="text"
                        placeholder="Enter your username"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="worker-password">Password</Label>
                      <Input
                        id="worker-password"
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                      {isLoading ? "Signing In..." : "Sign In as Worker"}
                    </Button>
                  </form>
                  <div className="text-center">
                    <Button variant="link" className="text-sm">
                      Forgot password?
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="admin" className="space-y-4 mt-6">
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="admin-email">Admin Email</Label>
                      <Input
                        id="admin-email"
                        type="email"
                        placeholder="Enter admin email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="admin-password">Admin Password</Label>
                      <Input
                        id="admin-password"
                        type="password"
                        placeholder="Enter admin password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                      {isLoading ? "Signing In..." : "Sign In as Admin"}
                    </Button>
                  </form>
                  <div className="text-center">
                    <Button variant="link" className="text-sm">
                      Forgot password?
                    </Button>
                  </div>
                </TabsContent>
              </Tabs>
            ) : (
              // Production mode: Single login form
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                  {isLoading ? "Signing In..." : "Sign In"}
                </Button>
                <div className="text-center">
                  <Button variant="link" className="text-sm">
                    Forgot password?
                  </Button>
                </div>
              </form>
            )}

            <div className="mt-6 pt-6 border-t">
              <p className="text-center text-sm text-muted-foreground">
                Don&apos;t have an account?{" "}
                <Button variant="link" className="p-0 h-auto text-sm">
                  Contact support
                </Button>
              </p>
            </div>

            {isDevelopment && (
              <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-xs text-yellow-800 text-center">
                  🚧 Development Mode: Role selection enabled for testing
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}