import { useState } from "react";
import { TrendingUp, TrendingDown, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

const mockExpenseData = [
  { category: "Food", amount: 15000, color: "#10b981" },
  { category: "Transport", amount: 8000, color: "#3b82f6" },
  { category: "Data/Airtime", amount: 5000, color: "#8b5cf6" },
  { category: "Entertainment", amount: 3000, color: "#f59e0b" },
  { category: "Books/Materials", amount: 7000, color: "#ec4899" },
  { category: "Other", amount: 2000, color: "#6b7280" },
];

const recentTransactions = [
  { id: 1, description: "Jollof rice & chicken", amount: 1500, category: "Food", date: "Apr 15" },
  { id: 2, description: "Bolt to Yaba", amount: 800, category: "Transport", date: "Apr 15" },
  { id: 3, description: "MTN 2GB data", amount: 1000, category: "Data/Airtime", date: "Apr 14" },
  { id: 4, description: "Movie ticket", amount: 2500, category: "Entertainment", date: "Apr 14" },
  { id: 5, description: "Chemistry textbook", amount: 4500, category: "Books/Materials", date: "Apr 13" },
  { id: 6, description: "Lunch at cafeteria", amount: 500, category: "Food", date: "Apr 13" },
];

export function Expenses() {
  const [activeTab, setActiveTab] = useState("week");
  
  const totalSpent = mockExpenseData.reduce((sum, item) => sum + item.amount, 0);
  const weeklyChange = 12; // Mock percentage change

  return (
    <div className="h-full overflow-y-auto bg-gray-50">
      <div className="max-w-2xl mx-auto p-4 pb-20">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Spending Tracker</h1>
          <p className="text-sm text-gray-600">Track where your money dey go</p>
        </div>

        {/* Summary Card */}
        <Card className="mb-6 bg-gradient-to-br from-emerald-500 to-teal-600 text-white border-0">
          <CardContent className="pt-6">
            <p className="text-sm text-emerald-100 mb-1">Total Spent This Week</p>
            <p className="text-4xl font-bold mb-2">₦{totalSpent.toLocaleString()}</p>
            <div className="flex items-center gap-1 text-sm">
              {weeklyChange > 0 ? (
                <>
                  <TrendingUp className="w-4 h-4" />
                  <span>{weeklyChange}% more than last week</span>
                </>
              ) : (
                <>
                  <TrendingDown className="w-4 h-4" />
                  <span>{Math.abs(weeklyChange)}% less than last week</span>
                </>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Period Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="week">Week</TabsTrigger>
            <TabsTrigger value="month">Month</TabsTrigger>
            <TabsTrigger value="year">Year</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-6">
            {/* Spending Breakdown Chart */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="text-lg">Spending by Category</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={mockExpenseData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="amount"
                    >
                      {mockExpenseData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value: number) => `₦${value.toLocaleString()}`}
                    />
                  </PieChart>
                </ResponsiveContainer>

                {/* Category Breakdown */}
                <div className="mt-4 space-y-3">
                  {mockExpenseData.map((item) => (
                    <div key={item.category} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="text-sm text-gray-700">{item.category}</span>
                      </div>
                      <span className="text-sm font-semibold text-gray-900">
                        ₦{item.amount.toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Recent Transactions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentTransactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between py-2 border-b last:border-0"
                >
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">
                      {transaction.description}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-gray-500">{transaction.category}</span>
                      <span className="text-xs text-gray-400">•</span>
                      <span className="text-xs text-gray-500 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {transaction.date}
                      </span>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-gray-900">
                    ₦{transaction.amount.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Add Note */}
        <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-3">
          <p className="text-sm text-blue-800">
            💬 <span className="font-semibold">Quick tip:</span> Go to Chat and type "Spent ₦500 on lunch" to log expenses instantly!
          </p>
        </div>
      </div>
    </div>
  );
}
