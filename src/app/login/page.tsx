"use client";

import { useState } from "react";
import { MainNavigation } from "@/components/layout/main-navigation";
import { Footer } from "@/components/layout/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

export default function LoginPage() {
  const [activeTab, setActiveTab] = useState("investor");

  return (
    <div className="min-h-screen flex flex-col">
      <MainNavigation />
      <main className="flex-1 flex items-center justify-center py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto">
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
                    <div className="space-y-2">
                      <Label htmlFor="investor-email">Email</Label>
                      <Input
                        id="investor-email"
                        type="email"
                        placeholder="Enter your email"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="investor-password">Password</Label>
                      <Input
                        id="investor-password"
                        type="password"
                        placeholder="Enter your password"
                        required
                      />
                    </div>
                    <Button className="w-full" size="lg">
                      Sign In as Investor
                    </Button>
                    <div className="text-center">
                      <Button variant="link" className="text-sm">
                        Forgot password?
                      </Button>
                    </div>
                  </TabsContent>

                  <TabsContent value="worker" className="space-y-4 mt-6">
                    <div className="space-y-2">
                      <Label htmlFor="worker-username">Username</Label>
                      <Input
                        id="worker-username"
                        type="text"
                        placeholder="Enter your username"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="worker-password">Password</Label>
                      <Input
                        id="worker-password"
                        type="password"
                        placeholder="Enter your password"
                        required
                      />
                    </div>
                    <Button className="w-full" size="lg">
                      Sign In as Worker
                    </Button>
                    <div className="text-center">
                      <Button variant="link" className="text-sm">
                        Forgot password?
                      </Button>
                    </div>
                  </TabsContent>

                  <TabsContent value="admin" className="space-y-4 mt-6">
                    <div className="space-y-2">
                      <Label htmlFor="admin-email">Admin Email</Label>
                      <Input
                        id="admin-email"
                        type="email"
                        placeholder="Enter admin email"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="admin-password">Admin Password</Label>
                      <Input
                        id="admin-password"
                        type="password"
                        placeholder="Enter admin password"
                        required
                      />
                    </div>
                    <Button className="w-full" size="lg">
                      Sign In as Admin
                    </Button>
                    <div className="text-center">
                      <Button variant="link" className="text-sm">
                        Forgot password?
                      </Button>
                    </div>
                  </TabsContent>
                </Tabs>

                <div className="mt-6 pt-6 border-t">
                  <p className="text-center text-sm text-muted-foreground">
                    Don't have an account?{" "}
                    <Button variant="link" className="p-0 h-auto text-sm">
                      Contact support
                    </Button>
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
} 