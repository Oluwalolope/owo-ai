import { useState } from "react";
import { Search, Filter, Star } from "lucide-react";
import { OpportunityCard } from "../components/opportunity-card";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

const mockOpportunities = [
  {
    title: "Google Africa Developer Scholarship",
    type: "scholarship" as const,
    amount: "$5,000",
    deadline: "May 30, 2026",
    eligibility: ["Nigerian students", "Tech/Engineering majors", "Minimum 2.5 GPA"],
    isPremium: true,
  },
  {
    title: "Tony Elumelu Foundation Grant",
    type: "grant" as const,
    amount: "₦2,000,000",
    deadline: "June 15, 2026",
    eligibility: ["Age 18-35", "Business idea required", "African citizens"],
    isPremium: false,
  },
  {
    title: "Microsoft Summer Internship",
    type: "internship" as const,
    amount: "₦150,000/month",
    deadline: "April 30, 2026",
    eligibility: ["Computer Science students", "Year 2+", "Strong programming skills"],
    isPremium: true,
  },
  {
    title: "Cowrywise Campus Hackathon",
    type: "hackathon" as const,
    amount: "₦500,000 prize pool",
    deadline: "April 25, 2026",
    eligibility: ["University students", "Team of 2-4", "FinTech solutions"],
    isPremium: false,
  },
  {
    title: "MTN Foundation Science Scholarship",
    type: "scholarship" as const,
    amount: "₦200,000/year",
    deadline: "May 10, 2026",
    eligibility: ["Science/Engineering students", "CGPA 3.5+", "Nigerian universities"],
    isPremium: false,
  },
  {
    title: "Andela Learning Community",
    type: "internship" as const,
    amount: "Free training + job placement",
    deadline: "Rolling admissions",
    eligibility: ["Tech enthusiasts", "Commitment to 6-month program", "Any background"],
    isPremium: true,
  },
];

export function Opportunities() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const filteredOpportunities = mockOpportunities.filter((opp) => {
    const matchesSearch =
      opp.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      opp.type.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesTab = activeTab === "all" || opp.type === activeTab;

    return matchesSearch && matchesTab;
  });

  return (
    <div className="h-full overflow-y-auto bg-gray-50">
      <div className="max-w-2xl mx-auto p-4 pb-20">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Opportunities</h1>
          <p className="text-sm text-gray-600">
            Scholarships, grants, internships & more
          </p>
        </div>

        {/* Premium Notice */}
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-3">
            <Star className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-900 mb-1">
                Unlock Premium Opportunities
              </p>
              <p className="text-xs text-gray-700 mb-2">
                Get priority access to high-value scholarships and internships before they fill up.
              </p>
              <Button size="sm" className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white">
                Upgrade to Pro - ₦500/month
              </Button>
            </div>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="flex gap-2 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search opportunities..."
              className="pl-10 bg-white"
            />
          </div>
          <Button variant="outline" size="icon" className="bg-white">
            <Filter className="w-4 h-4" />
          </Button>
        </div>

        {/* Category Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
          <TabsList className="grid w-full grid-cols-5 bg-white">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="scholarship">Scholar.</TabsTrigger>
            <TabsTrigger value="grant">Grants</TabsTrigger>
            <TabsTrigger value="internship">Intern.</TabsTrigger>
            <TabsTrigger value="hackathon">Hacks</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-6">
            <div className="space-y-4">
              {filteredOpportunities.map((opp, index) => (
                <OpportunityCard key={index} {...opp} />
              ))}
            </div>

            {filteredOpportunities.length === 0 && (
              <div className="text-center py-12 bg-white rounded-lg">
                <p className="text-gray-500">No opportunities found.</p>
                <Button
                  onClick={() => {
                    setSearchTerm("");
                    setActiveTab("all");
                  }}
                  variant="link"
                  className="text-emerald-600 mt-2"
                >
                  Clear filters
                </Button>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
