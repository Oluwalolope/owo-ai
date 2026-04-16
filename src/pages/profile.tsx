import { useState } from "react";
import { User, Crown, CreditCard, Bell, Shield, HelpCircle, LogOut, ChevronRight } from "lucide-react";
import { Card, CardContent } from "../components/ui/card";
import { Switch } from "../components/ui/switch";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Separator } from "../components/ui/separator";

export function Profile() {
  const [isPremium] = useState(false); // Mock premium status
  const [notifications, setNotifications] = useState({
    opportunities: true,
    lowBalance: true,
    gigMatches: false,
  });

  const userStats = {
    gigsApplied: 12,
    scamsDetected: 5,
    expensesTracked: 143,
    daysActive: 45,
  };

  return (
    <div className="h-full overflow-y-auto bg-gray-50">
      <div className="max-w-2xl mx-auto p-4 pb-20">
        {/* Profile Header */}
        <Card className="mb-6 bg-gradient-to-br from-emerald-500 to-teal-600 text-white border-0">
          <CardContent className="pt-6 pb-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                <User className="w-8 h-8" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold">UNILAG Student</h2>
                <p className="text-sm text-emerald-100">student@unilag.edu.ng</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              {isPremium ? (
                <Badge className="bg-gradient-to-r from-amber-400 to-orange-500 text-white border-0">
                  <Crown className="w-3 h-3 mr-1" />
                  Pro Member
                </Badge>
              ) : (
                <Badge className="bg-white/20 backdrop-blur-sm text-white border-0">
                  Free Plan
                </Badge>
              )}
              <span className="text-xs text-emerald-100">• Member since Mar 2026</span>
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <Card>
            <CardContent className="pt-4 pb-4">
              <p className="text-2xl font-bold text-emerald-600">{userStats.gigsApplied}</p>
              <p className="text-xs text-gray-600">Gigs Applied</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4 pb-4">
              <p className="text-2xl font-bold text-red-600">{userStats.scamsDetected}</p>
              <p className="text-xs text-gray-600">Scams Detected</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4 pb-4">
              <p className="text-2xl font-bold text-blue-600">{userStats.expensesTracked}</p>
              <p className="text-xs text-gray-600">Expenses Tracked</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4 pb-4">
              <p className="text-2xl font-bold text-purple-600">{userStats.daysActive}</p>
              <p className="text-xs text-gray-600">Days Active</p>
            </CardContent>
          </Card>
        </div>

        {/* Upgrade to Premium */}
        {!isPremium && (
          <Card className="mb-6 bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-orange-200">
            <CardContent className="pt-6 pb-6">
              <div className="flex items-start gap-3 mb-4">
                <Crown className="w-6 h-6 text-orange-500 flex-shrink-0" />
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 mb-1">Upgrade to Pro</h3>
                  <p className="text-sm text-gray-700 mb-3">
                    Unlock spending predictions, priority opportunity alerts, and detailed scam reports.
                  </p>
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-3xl font-bold text-gray-900">₦500</span>
                    <span className="text-sm text-gray-600">/month</span>
                  </div>
                  <Button className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white">
                    <CreditCard className="w-4 h-4 mr-2" />
                    Upgrade Now
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Settings Sections */}
        <Card className="mb-6">
          <CardContent className="pt-6 pb-6">
            <h3 className="font-semibold text-gray-900 mb-4">Notifications</h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Bell className="w-4 h-4 text-gray-600" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Opportunity Alerts</p>
                    <p className="text-xs text-gray-500">Get notified of new scholarships & grants</p>
                  </div>
                </div>
                <Switch
                  checked={notifications.opportunities}
                  onCheckedChange={(checked) =>
                    setNotifications({ ...notifications, opportunities: checked })
                  }
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Bell className="w-4 h-4 text-gray-600" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Low Balance Warning</p>
                    <p className="text-xs text-gray-500">Alert when money is running low</p>
                  </div>
                </div>
                <Switch
                  checked={notifications.lowBalance}
                  onCheckedChange={(checked) =>
                    setNotifications({ ...notifications, lowBalance: checked })
                  }
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Bell className="w-4 h-4 text-gray-600" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Gig Matches</p>
                    <p className="text-xs text-gray-500">New job opportunities for you</p>
                  </div>
                </div>
                <Switch
                  checked={notifications.gigMatches}
                  onCheckedChange={(checked) =>
                    setNotifications({ ...notifications, gigMatches: checked })
                  }
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="mb-6">
          <CardContent className="pt-6 pb-6">
            <h3 className="font-semibold text-gray-900 mb-4">Account</h3>
            
            <div className="space-y-3">
              <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <User className="w-4 h-4 text-gray-600" />
                  <span className="text-sm text-gray-900">Edit Profile</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </button>

              <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <Shield className="w-4 h-4 text-gray-600" />
                  <span className="text-sm text-gray-900">Privacy & Security</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </button>

              <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <HelpCircle className="w-4 h-4 text-gray-600" />
                  <span className="text-sm text-gray-900">Help & Support</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Logout */}
        <Button variant="outline" className="w-full text-red-600 hover:text-red-700 hover:bg-red-50">
          <LogOut className="w-4 h-4 mr-2" />
          Log Out
        </Button>

        {/* Footer Info */}
        <div className="text-center mt-6 mb-4">
          <p className="text-xs text-gray-500">Owo AI v1.0.0</p>
          <p className="text-xs text-gray-400 mt-1">
            Made with 💚 for Nigerian students
          </p>
        </div>
      </div>
    </div>
  );
}
