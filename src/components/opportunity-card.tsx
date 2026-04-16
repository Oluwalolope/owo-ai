import { motion } from "motion/react";
import { Trophy, Calendar, DollarSign, CheckCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

interface OpportunityCardProps {
  title: string;
  type: "scholarship" | "grant" | "internship" | "hackathon";
  amount?: string;
  deadline: string;
  eligibility: string[];
  isPremium?: boolean;
}

export function OpportunityCard({ 
  title, 
  type, 
  amount, 
  deadline, 
  eligibility,
  isPremium 
}: OpportunityCardProps) {
  const typeColors = {
    scholarship: "bg-purple-100 text-purple-700",
    grant: "bg-blue-100 text-blue-700",
    internship: "bg-emerald-100 text-emerald-700",
    hackathon: "bg-orange-100 text-orange-700",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <Trophy className="w-4 h-4 text-emerald-600" />
            <Badge className={typeColors[type]}>{type}</Badge>
            {isPremium && (
              <Badge className="bg-gradient-to-r from-amber-400 to-orange-500 text-white">
                Pro
              </Badge>
            )}
          </div>
          <h3 className="font-semibold text-gray-900">{title}</h3>
        </div>
      </div>

      {amount && (
        <div className="flex items-center gap-2 mb-2 text-emerald-600">
          <DollarSign className="w-4 h-4" />
          <span className="font-semibold">{amount}</span>
        </div>
      )}

      <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
        <Calendar className="w-4 h-4" />
        <span>Deadline: {deadline}</span>
      </div>

      <div className="mb-4">
        <p className="text-xs text-gray-500 mb-2">Eligibility:</p>
        <div className="space-y-1">
          {eligibility.map((item, index) => (
            <div key={index} className="flex items-start gap-2 text-xs text-gray-700">
              <CheckCircle className="w-3 h-3 text-emerald-600 mt-0.5 flex-shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
        Learn More
      </Button>
    </motion.div>
  );
}
