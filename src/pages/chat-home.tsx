import { useState, useRef, useEffect } from "react";
import { Send, Sparkles } from "lucide-react";
import { ChatBubble } from "../components/chat-bubble";
import { GigCard } from "../components/gig-card";
import { ScamDetectorResult } from "../components/scam-detector-result";
import { SpendingPrediction } from "../components/spending-prediction";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: string;
  component?: "gig" | "scam" | "prediction";
  data?: any;
}

export function ChatHome() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Wetin dey sup! 👋 I'm Owo, your AI money guy. I fit help you find gigs, track your spending, detect scams, and show you opportunities. How I fit help you today?",
      isUser: false,
      timestamp: "10:00 AM",
    },
  ]);
  const [input, setInput] = useState("");
  const [isPremium] = useState(false); // Mock premium status
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      isUser: true,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    // Simulate AI response based on keywords
    setTimeout(() => {
      const lowerInput = input.toLowerCase();
      let response: Message;

      if (lowerInput.includes("gig") || lowerInput.includes("job") || lowerInput.includes("work")) {
        response = {
          id: (Date.now() + 1).toString(),
          text: "Great! I found some gigs that match your profile. Check them out below:",
          isUser: false,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          component: "gig",
          data: {
            title: "Social Media Manager",
            company: "Tech Startup Lagos",
            pay: "₦50,000/month",
            location: "Yaba, Lagos",
            duration: "Part-time (15hrs/week)",
            matchScore: 87,
          },
        };
      } else if (lowerInput.includes("scam") || lowerInput.includes("suspicious") || lowerInput.includes("check")) {
        response = {
          id: (Date.now() + 1).toString(),
          text: "Let me analyze that for you...",
          isUser: false,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          component: "scam",
          data: {
            scamProbability: 85,
            redFlags: [
              "Requests upfront payment",
              "Promises unrealistic returns (300% in 24hrs)",
              "Uses pressure tactics ('Limited time offer!')",
              "Poor grammar and spelling errors",
            ],
            advice: "This looks highly suspicious. Do NOT send money or share personal details. Report to EFCC if you've already engaged.",
          },
        };
      } else if (lowerInput.includes("money") || lowerInput.includes("balance") || lowerInput.includes("finish")) {
        if (isPremium) {
          response = {
            id: (Date.now() + 1).toString(),
            text: "Based on your spending pattern, here's your money runway:",
            isUser: false,
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            component: "prediction",
            data: {
              daysLeft: 4,
              currentBalance: 12000,
              dailyAverage: 3000,
            },
          };
        } else {
          response = {
            id: (Date.now() + 1).toString(),
            text: "Money prediction is a Premium feature! Upgrade to Pro for ₦500/month to unlock spending forecasts, priority alerts, and detailed scam reports. 🚀",
            isUser: false,
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          };
        }
      } else if (lowerInput.includes("spent") || lowerInput.includes("₦") || /\d+/.test(lowerInput)) {
        response = {
          id: (Date.now() + 1).toString(),
          text: `Got it! I've logged your expense. You've spent ₦2,800 today. Want to see your weekly breakdown?`,
          isUser: false,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
      } else {
        response = {
          id: (Date.now() + 1).toString(),
          text: "I can help you with:\n\n💼 Finding gigs (just tell me your skills)\n🛡️ Detecting scams (paste suspicious messages)\n💰 Tracking expenses (tell me what you spent)\n🎓 Opportunities (scholarships, grants, hackathons)\n📊 Money predictions (Premium feature)\n\nWhat would you like to do?",
          isUser: false,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
      }

      setMessages((prev) => [...prev, response]);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-full max-w-2xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-4 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Owo AI</h1>
              <p className="text-sm text-emerald-100">Your money assistant</p>
            </div>
          </div>
          {!isPremium && (
            <Badge className="bg-gradient-to-r from-amber-400 to-orange-500 text-white border-0">
              Free Plan
            </Badge>
          )}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {messages.map((message) => (
          <div key={message.id}>
            <ChatBubble
              message={message.text}
              isUser={message.isUser}
              timestamp={message.timestamp}
            />
            {message.component === "gig" && message.data && (
              <div className="mb-4">
                <GigCard {...message.data} />
              </div>
            )}
            {message.component === "scam" && message.data && (
              <ScamDetectorResult {...message.data} />
            )}
            {message.component === "prediction" && message.data && (
              <SpendingPrediction {...message.data} />
            )}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t bg-white p-4">
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            placeholder="Type your message... (e.g., 'Find me gigs' or 'Check this scam')"
            className="flex-1"
          />
          <Button
            onClick={handleSend}
            className="bg-emerald-600 hover:bg-emerald-700"
            disabled={!input.trim()}
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
        <p className="text-xs text-gray-500 mt-2 text-center">
          💡 Try: "I need a design gig" or "Check this: Make ₦100k daily!"
        </p>
      </div>
    </div>
  );
}
