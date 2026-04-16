import { motion } from "motion/react";
import { AlertTriangle, TrendingDown, MessageSquare } from "lucide-react";
import { Progress } from "./ui/progress";
import { Button } from "./ui/button";

interface SpendingPredictionProps {
  daysLeft: number;
  currentBalance: number;
  dailyAverage: number;
}

export function SpendingPrediction({ daysLeft, currentBalance, dailyAverage }: SpendingPredictionProps) {
  const formatCurrency = (amount: number) => {
    return `₦${amount.toLocaleString()}`;
  };

  const runwayPercentage = Math.min((daysLeft / 30) * 100, 100);
  const isLowBalance = daysLeft <= 5;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`rounded-xl p-4 shadow-md border-2 my-4 ${
        isLowBalance 
          ? "bg-red-50 border-red-200" 
          : "bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200"
      }`}
    >
      <div className="flex items-center gap-2 mb-4">
        {isLowBalance ? (
          <AlertTriangle className="w-5 h-5 text-red-600" />
        ) : (
          <TrendingDown className="w-5 h-5 text-purple-600" />
        )}
        <h3 className="font-semibold text-gray-900">
          {isLowBalance ? "⚠️ Low Balance Warning" : "Money Runway Prediction"}
        </h3>
      </div>

      <div className="bg-white rounded-lg p-4 mb-4">
        <div className="text-center mb-3">
          <p className="text-sm text-gray-600 mb-1">You have approximately</p>
          <p className={`text-3xl font-bold ${isLowBalance ? "text-red-600" : "text-purple-600"}`}>
            {daysLeft} days
          </p>
          <p className="text-sm text-gray-600">of spending left</p>
        </div>

        <Progress value={runwayPercentage} className="mb-3" />

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-500">Current Balance</p>
            <p className="font-semibold text-gray-900">{formatCurrency(currentBalance)}</p>
          </div>
          <div>
            <p className="text-gray-500">Daily Average</p>
            <p className="font-semibold text-gray-900">{formatCurrency(dailyAverage)}</p>
          </div>
        </div>
      </div>

      {isLowBalance && (
        <div className="space-y-2">
          <p className="text-sm text-gray-700">
            📉 Your money might run out soon. Consider reaching out for support.
          </p>
          <Button 
            className="w-full bg-emerald-600 hover:bg-emerald-700"
            onClick={() => {
              // Mock action - would open a pre-drafted message template
              alert("Opening pre-drafted message to parents...");
            }}
          >
            <MessageSquare className="w-4 h-4 mr-2" />
            Draft Message to Parents
          </Button>
        </div>
      )}
    </motion.div>
  );
}
