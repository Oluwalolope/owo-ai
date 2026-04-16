import { useState } from "react";
import { Search, Filter } from "lucide-react";
import { GigCard } from "../components/gig-card";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";

const mockGigs = [
  {
    title: "Social Media Manager",
    company: "Tech Startup Lagos",
    pay: "₦50,000/month",
    location: "Yaba, Lagos",
    duration: "Part-time (15hrs/week)",
    matchScore: 87,
  },
  {
    title: "Graphic Designer",
    company: "Creative Agency",
    pay: "₦40,000 - ₦60,000/month",
    location: "Remote",
    duration: "Freelance",
    matchScore: 92,
  },
  {
    title: "Content Writer",
    company: "Marketing Firm",
    pay: "₦2,000/article",
    location: "Remote",
    duration: "Per project",
    matchScore: 78,
  },
  {
    title: "Data Entry Clerk",
    company: "Financial Services",
    pay: "₦35,000/month",
    location: "Ikeja, Lagos",
    duration: "Part-time (10hrs/week)",
    matchScore: 65,
  },
  {
    title: "Photography Assistant",
    company: "Event Company",
    pay: "₦15,000/event",
    location: "VI, Lagos",
    duration: "Weekend gigs",
    matchScore: 71,
  },
];

export function Gigs() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredGigs = mockGigs.filter(
    (gig) =>
      gig.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      gig.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-2xl mx-auto p-4">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Available Gigs</h1>
          <p className="text-sm text-gray-600">
            {filteredGigs.length} opportunities matched to your profile
          </p>
        </div>

        {/* Search & Filter */}
        <div className="flex gap-2 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search gigs..."
              className="pl-10"
            />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="w-4 h-4" />
          </Button>
        </div>

        {/* Info Badge */}
        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3 mb-4">
          <p className="text-sm text-emerald-800">
            💡 <span className="font-semibold">Tip:</span> Chat with Owo to update your skills and get better matches!
          </p>
        </div>

        {/* Gigs List */}
        <div className="space-y-4">
          {filteredGigs.map((gig, index) => (
            <GigCard key={index} {...gig} />
          ))}
        </div>

        {filteredGigs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No gigs found matching your search.</p>
            <Button
              onClick={() => setSearchTerm("")}
              variant="link"
              className="text-emerald-600 mt-2"
            >
              Clear search
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
