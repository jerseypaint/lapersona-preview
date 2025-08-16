import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PenTool, TrendingUp, Crown, Plus } from "lucide-react";

export default function FashionNewsEditorialWhite() {
  const [isWriting, setIsWriting] = useState(false);
  
  const liveMetrics = {
    readers: 15247,
    engagement: 8.3,
    revenue: 2450
  };

  return (
    <div className="min-h-screen bg-white text-black">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center border border-black">
              <PenTool className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-black">Fashion Editorial Hub</h1>
              <p className="text-lg text-gray-600">The definitive platform for fashion editors and writers</p>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4 lg:gap-6">
              <div className="flex items-center gap-2 text-sm">
                <div className="w-2 h-2 bg-black rounded-full"></div>
                <span className="text-black">{liveMetrics.readers.toLocaleString()} active readers</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <TrendingUp className="h-4 w-4 text-black" />
                <span className="text-black">{liveMetrics.engagement.toFixed(1)}% engagement</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Crown className="h-4 w-4 text-black" />
                <span className="text-black">${liveMetrics.revenue.toFixed(0)} revenue</span>
              </div>
            </div>
            <Button 
              onClick={() => setIsWriting(!isWriting)}
              className="bg-black text-white flex-shrink-0"
            >
              <Plus className="h-4 w-4 mr-2" />
              {isWriting ? 'Cancel' : 'New Article'}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <Card className="bg-white border-black">
              <CardHeader>
                <CardTitle className="text-black">Editorial Tools</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <Button variant="outline" className="w-full border-black text-black">
                    AI Article Generator
                  </Button>
                  <Button variant="outline" className="w-full border-black text-black">
                    Photo Library
                  </Button>
                  <Button variant="outline" className="w-full border-black text-black">
                    Analytics Studio
                  </Button>
                  <Button variant="outline" className="w-full border-black text-black">
                    SEO Optimizer
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-3">
            <Card className="bg-white border-black">
              <CardHeader>
                <CardTitle className="text-black">Main Content Area</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {isWriting ? (
                    <div className="p-8 border-2 border-dashed border-gray-300 rounded-lg text-center">
                      <PenTool className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-xl font-semibold text-black mb-2">Article Editor</h3>
                      <p className="text-gray-600">Start writing your fashion article here...</p>
                    </div>
                  ) : (
                    <div className="p-8 text-center">
                      <h3 className="text-xl font-semibold text-black mb-4">Welcome to Fashion Editorial Hub</h3>
                      <p className="text-gray-600 mb-6">
                        Create compelling fashion content with AI-powered tools and professional templates.
                      </p>
                      <Button 
                        onClick={() => setIsWriting(true)}
                        className="bg-black text-white"
                      >
                        Start Writing
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}