import { motion } from "motion/react";
import { Briefcase, MapPin, Clock } from "lucide-react";
import { Button } from "./ui/button";

interface GigCardProps {
  title: string;
  company: string;
  pay: string;
  location: string;
  duration: string;
  matchScore?: number;
}

export function GigCard({ title, company, pay, location, duration, matchScore }: GigCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900">{title}</h3>
          <p className="text-sm text-gray-600">{company}</p>
        </div>
        {matchScore && (
          <div className="bg-emerald-100 text-emerald-700 text-xs px-2 py-1 rounded-full">
            {matchScore}% match
          </div>
        )}
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Briefcase className="w-4 h-4" />
          <span className="font-medium text-emerald-600">{pay}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <MapPin className="w-4 h-4" />
          <span>{location}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Clock className="w-4 h-4" />
          <span>{duration}</span>
        </div>
      </div>

      <div className="flex gap-2">
        <Button className="flex-1 bg-emerald-600 hover:bg-emerald-700">
          Apply
        </Button>
        <Button variant="outline" className="flex-1">
          View
        </Button>
      </div>
    </motion.div>
  );
}
