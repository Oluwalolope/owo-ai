import { motion } from "motion/react";
import { AlertTriangle, ShieldCheck, AlertCircle } from "lucide-react";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";

interface ScamDetectorResultProps {
  scamProbability: number;
  redFlags: string[];
  advice: string;
}

export function ScamDetectorResult({ scamProbability, redFlags, advice }: ScamDetectorResultProps) {
  const getRiskLevel = () => {
    if (scamProbability >= 70) return { label: "High Risk", color: "bg-red-100 text-red-700" };
    if (scamProbability >= 40) return { label: "Medium Risk", color: "bg-orange-100 text-orange-700" };
    return { label: "Low Risk", color: "bg-green-100 text-green-700" };
  };

  const riskLevel = getRiskLevel();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl p-4 shadow-md border border-gray-200 my-4"
    >
      <div className="flex items-center gap-2 mb-4">
        {scamProbability >= 70 ? (
          <AlertTriangle className="w-5 h-5 text-red-600" />
        ) : scamProbability >= 40 ? (
          <AlertCircle className="w-5 h-5 text-orange-600" />
        ) : (
          <ShieldCheck className="w-5 h-5 text-green-600" />
        )}
        <h3 className="font-semibold text-gray-900">Scam Analysis</h3>
      </div>

      {/* Scam Probability Meter */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600">Scam Probability</span>
          <Badge className={riskLevel.color}>{riskLevel.label}</Badge>
        </div>
        <div className="flex items-center gap-3">
          <Progress 
            value={scamProbability} 
            className="flex-1"
          />
          <span className="text-lg font-semibold text-gray-900">{scamProbability}%</span>
        </div>
      </div>

      {/* Red Flags */}
      {redFlags.length > 0 && (
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-gray-900 mb-2">🚩 Red Flags Detected:</h4>
          <ul className="space-y-1">
            {redFlags.map((flag, index) => (
              <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                <span className="text-red-500">•</span>
                <span>{flag}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Advice */}
      <div className="bg-blue-50 rounded-lg p-3 border border-blue-100">
        <p className="text-sm text-blue-900">
          <span className="font-semibold">Recommendation: </span>
          {advice}
        </p>
      </div>
    </motion.div>
  );
}
