import { ModeAwareContent } from "@/components/ModeAwareContent";
import { useAppMode } from "@/contexts/AppModeContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User, UserCheck, ShieldCheck, RotateCcw } from "lucide-react";

export default function ModeDemo() {
  const { mode, setMode, isCreatorMode, isSubscriberMode, isAdminMode } = useAppMode();

  return (
    <div className="min-h-screen bg-white">
      {/* Mode Selection Header */}
      <div className="bg-gray-50 border-b-2 border-black p-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-6">
            <h1 className="text-4xl font-bold text-black mb-4">App Mode Demonstration</h1>
            <p className="text-gray-600 text-lg mb-6">
              Switch between different user modes to see how the platform adapts to different user roles and perspectives
            </p>
          </div>

          <div className="flex justify-center gap-4 mb-6">
            <Button
              onClick={() => setMode('creator')}
              className={`flex items-center gap-2 px-6 py-3 font-medium ${
                isCreatorMode 
                  ? 'bg-purple-600 text-white hover:bg-purple-700' 
                  : 'bg-white text-purple-600 border-2 border-purple-600 hover:bg-purple-50'
              }`}
            >
              <User className="h-5 w-5" />
              Creator Mode
              {isCreatorMode && <Badge className="bg-white text-purple-600 ml-2">Active</Badge>}
            </Button>

            <Button
              onClick={() => setMode('subscriber')}
              className={`flex items-center gap-2 px-6 py-3 font-medium ${
                isSubscriberMode 
                  ? 'bg-blue-600 text-white hover:bg-blue-700' 
                  : 'bg-white text-blue-600 border-2 border-blue-600 hover:bg-blue-50'
              }`}
            >
              <UserCheck className="h-5 w-5" />
              Subscriber Mode
              {isSubscriberMode && <Badge className="bg-white text-blue-600 ml-2">Active</Badge>}
            </Button>

            <Button
              onClick={() => setMode('admin')}
              className={`flex items-center gap-2 px-6 py-3 font-medium ${
                isAdminMode 
                  ? 'bg-red-600 text-white hover:bg-red-700' 
                  : 'bg-white text-red-600 border-2 border-red-600 hover:bg-red-50'
              }`}
            >
              <ShieldCheck className="h-5 w-5" />
              Admin Mode
              {isAdminMode && <Badge className="bg-white text-red-600 ml-2">Active</Badge>}
            </Button>
          </div>

          <div className="text-center">
            <Card className="inline-block bg-white border-2 border-black">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    {isCreatorMode && <User className="h-5 w-5 text-purple-600" />}
                    {isSubscriberMode && <UserCheck className="h-5 w-5 text-blue-600" />}
                    {isAdminMode && <ShieldCheck className="h-5 w-5 text-red-600" />}
                    <span className="font-medium text-black">
                      Currently viewing as: {mode.charAt(0).toUpperCase() + mode.slice(1)}
                    </span>
                  </div>
                  <Badge 
                    className={`${
                      isCreatorMode ? 'bg-purple-100 text-purple-800' :
                      isSubscriberMode ? 'bg-blue-100 text-blue-800' :
                      'bg-red-100 text-red-800'
                    }`}
                  >
                    {isCreatorMode && 'Content Creator Interface'}
                    {isSubscriberMode && 'Subscriber Experience'}
                    {isAdminMode && 'Administrative Control'}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Mode-Aware Content */}
      <ModeAwareContent 
        title="Platform Experience" 
        description="The content below changes based on your selected mode, demonstrating how the platform adapts to different user roles."
      />

      {/* Features Explanation */}
      <div className="bg-gray-50 border-t-2 border-black p-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-black mb-6 text-center">Mode Features</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-white border-2 border-purple-600">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-purple-600">
                  <User className="h-5 w-5" />
                  Creator Mode
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-600">
                  <li>• Content creation tools</li>
                  <li>• Analytics dashboard</li>
                  <li>• Revenue tracking</li>
                  <li>• Community management</li>
                  <li>• Upload and publishing</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-white border-2 border-blue-600">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-blue-600">
                  <UserCheck className="h-5 w-5" />
                  Subscriber Mode
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-600">
                  <li>• Content discovery</li>
                  <li>• Creator following</li>
                  <li>• Chat room access</li>
                  <li>• Exclusive content</li>
                  <li>• Interaction features</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-white border-2 border-red-600">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-red-600">
                  <ShieldCheck className="h-5 w-5" />
                  Admin Mode
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-600">
                  <li>• Platform analytics</li>
                  <li>• User management</li>
                  <li>• Content moderation</li>
                  <li>• System configuration</li>
                  <li>• Revenue oversight</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}