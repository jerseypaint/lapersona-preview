import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function MyCreatorProfileSimple() {
  const { user, isLoading, isAuthenticated } = useAuth();
  const { toast } = useToast();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return <div>Please sign in</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardHeader>
            <CardTitle>Creator Profile Test</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Basic creator profile functionality working!</p>
            <Button onClick={() => toast({ title: "Test", description: "Working!" })}>
              Test Toast
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}