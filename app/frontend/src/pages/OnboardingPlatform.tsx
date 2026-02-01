import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { IMAGES } from "@/data/mockData";

interface Message {
  id: string;
  content: string;
  sender: "user" | "ai";
  timestamp: Date;
}

interface JourneyStep {
  id: string;
  title: string;
  icon: string;
  status: "completed" | "in-progress" | "pending";
}

// Scripted AI responses - exact conversation flow
const aiResponses = [
  `Hey Madiha — welcome to Salis AI.\n\nI'm your onboarding buddy. I'll basically help you get settled in, set things up, and make sure nothing feels confusing or overwhelming in your first few days.\n\nHow are you feeling about starting? Excited? Nervous? Bit of both?`,
  
  `That's completely normal — most people feel exactly that.\n\nGood news is, we'll take things step by step. No info overload, no "figure it out yourself" moments.\n\nBefore I start preparing your onboarding setup, I want to understand how you work best — it helps me tailor everything.\n\nHow do you usually learn fastest? Videos, reading, trying things yourself, or mix?`,
  
  `Noted — visual learning first, documentation second.\n\nI'll prioritise walkthroughs, recorded demos, and architecture visuals for you.\n\n(Saved: Learning → Visual / Demo heavy)\n\nAlso I remember in your interview you mentioned you like working from office, how would you like me to set up your workplace?`,
  
  `Not random at all — that's actually super useful.\n\nI'll note:\n• Quiet workspace preference\n• Lower lighting preference where possible\n\nFor office days, I can request seating in lower brightness zones or near adjustable lighting if available.\n\n(Saved: Workspace → Quiet + Dim lighting preference)`,
  
  `😂 Back support is serious business — yes, we can arrange that.\n\nI'll submit a request for:\n• Adjustable height desk\n• Ergonomic chair check\n\nIf facilities need confirmation, I'll track it and update you.\n\n(Request logged: Ergonomic workspace setup)`,
  
  `Okay switching to practical setup for a sec —\n\nI can prepare your core tools so Day 1 is smooth:\nEmail, calendar, Slack, GitHub, dev environment baseline.\n\nDo you want me to pre-configure everything with recommended settings so you can jump straight in?`,
  
  `Completely agree — first days should be about people and product, not passwords.\n\nStarting setup prep now:\n• Email + calendar environment\n• Slack workspace\n• GitHub access\n• Engineering base tool config\n\n(Setup preparation started — progress tracked)`,
  
  `That's good to know early.\n\nIf you decide to relocate later, I can help with:\n• Commute optimisation suggestions\n• Company housing partner options\n• Area recommendations based on commute + lifestyle\n\nNo action needed now — just keeping it noted.\n\n(Saved: Possible future relocation consideration)`,
  
  `Before Day 1, I'll also prepare:\n• Compliance + document checks\n• Tool access confirmation\n• Visual-first learning roadmap\n• Team intro prep (so names aren't random faces)`,
  
  `Last thing — how do you like meeting new teams?\nJump straight into group calls?\nOr smaller intros first?`,
  
  `Got you. I'll give you the real version of who you'll work with most early on. So starting with your immediate circle on the Platform team:\n\n**Michael — Your Manager**\nSuper calm energy. Very "figure out your own path but I'm here if you need me".\nBig on clean architecture and long-term thinking.\nFun fact — he runs a Taco Tuesday ritual and people plan meetings around it. 🌮`,
  
  `**Priya — Senior Engineer** (you'll likely pair with her early)\nFull-stack but secretly loves backend performance tuning more than she admits.\nIf something is slow, she will find it.\nFun fact — currently holds the unofficial office record for number of plants on a desk. Last count was 17 and growing 🌱`,
  
  `Good. That's exactly the goal.\n\nStarting somewhere new shouldn't feel like walking into a room where everyone already knows each other.`,
  
  `Also — based on what you told me earlier about preferring quieter environments —\n\nI'll avoid overloading your first week with back-to-back social calls.\n\n(Adjusted: First week meeting density → Moderate / Focus-friendly)\n\n🎉 You're all set! Feel free to ask me anything anytime.`,
];

const journeyStepsData = [
  { id: "welcome", title: "Welcome & Introduction", icon: "💜" },
  { id: "personalize", title: "Personalize Your Experience", icon: "✨" },
  { id: "accounts", title: "Account Setup & Tools", icon: "⚙️" },
  { id: "company", title: "Company Introduction", icon: "🏢" },
  { id: "role", title: "Your Role & Team", icon: "👤" },
  { id: "team", title: "Meet Your Team", icon: "👥" },
  { id: "learning", title: "Learning & Resources", icon: "📚" },
  { id: "ready", title: "Ready to Go!", icon: "🚀" },
];

export default function OnboardingPlatform() {
  const navigate = useNavigate();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [journeySteps, setJourneySteps] = useState<JourneyStep[]>(
    journeyStepsData.map((s, i) => ({ 
      ...s, 
      status: i === 0 ? "in-progress" : "pending" as "completed" | "in-progress" | "pending"
    }))
  );
  const [progress, setProgress] = useState(0);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showToast, setShowToast] = useState(true);
  const [responseIndex, setResponseIndex] = useState(0);

  useEffect(() => {
    // Initial welcome message
    setTimeout(() => {
      setMessages([{
        id: "1",
        content: aiResponses[0],
        sender: "ai",
        timestamp: new Date(),
      }]);
      setResponseIndex(1);
    }, 800);

    // Hide toast after 5 seconds
    const toastTimer = setTimeout(() => setShowToast(false), 5000);
    return () => clearTimeout(toastTimer);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      const scrollElement = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollElement) {
        scrollElement.scrollTop = scrollElement.scrollHeight;
      }
    }
  }, [messages]);

  const updateProgress = (index: number) => {
    // Map response index to journey step
    const stepMapping: { [key: number]: number } = {
      1: 0, 2: 1, 3: 1, 4: 2, 5: 2, 6: 3, 7: 3, 8: 4, 9: 4, 10: 5, 11: 5, 12: 6, 13: 7, 14: 7
    };
    
    const currentStep = stepMapping[index] || 0;
    const newProgress = Math.min(((index) / 14) * 100, 100);
    setProgress(newProgress);

    // Update journey steps
    setJourneySteps(prev => prev.map((step, i) => ({
      ...step,
      status: i < currentStep ? "completed" : i === currentStep ? "in-progress" : "pending"
    })));
  };

  const handleSendMessage = () => {
    if (!inputValue.trim() || isTyping) return;
    
    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      sender: "user",
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    
    // Show typing indicator and send next AI response
    setIsTyping(true);
    
    const currentIndex = responseIndex;
    
    // Handle special cases where AI sends multiple messages
    const multiMessageIndices = [5, 8, 10]; // Indices where AI sends 2 messages in a row
    
    setTimeout(() => {
      if (currentIndex < aiResponses.length) {
        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          content: aiResponses[currentIndex],
          sender: "ai",
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, aiMessage]);
        setResponseIndex(currentIndex + 1);
        updateProgress(currentIndex + 1);
        
        // Check if we need to send a follow-up message
        if (multiMessageIndices.includes(currentIndex)) {
          setTimeout(() => {
            if (currentIndex + 1 < aiResponses.length) {
              const followUpMessage: Message = {
                id: (Date.now() + 2).toString(),
                content: aiResponses[currentIndex + 1],
                sender: "ai",
                timestamp: new Date(),
              };
              setMessages(prev => [...prev, followUpMessage]);
              setResponseIndex(currentIndex + 2);
              updateProgress(currentIndex + 2);
            }
            setIsTyping(false);
          }, 1500);
        } else {
          setIsTyping(false);
        }
      } else {
        // Conversation complete - default response
        const defaultMessage: Message = {
          id: (Date.now() + 1).toString(),
          content: "I'm here if you need anything else! Feel free to ask me any questions about Salis AI, your team, or anything else. 😊",
          sender: "ai",
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, defaultMessage]);
        setIsTyping(false);
      }
    }, 1200);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fc] flex">
      {/* Left Sidebar - Fixed Position */}
      <div className="w-64 bg-white border-r border-[#e7e8f0] flex flex-col fixed left-0 top-0 bottom-0 z-10">
        {/* AI Buddy Header */}
        <div className="p-4 border-b border-[#e7e8f0]">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-[#121a6b] to-[#414788] rounded-full flex items-center justify-center">
                <img src={IMAGES.logo} alt="AI Buddy" className="w-8 h-8" />
              </div>
              <span className="absolute bottom-0 right-0 h-3 w-3 bg-green-500 rounded-full border-2 border-white"></span>
            </div>
            <div>
              <h3 className="font-semibold text-[#121a6b]">AI Buddy</h3>
              <p className="text-xs text-[#7075a6]">Always here to help!</p>
            </div>
          </div>
        </div>

        {/* Progress */}
        <div className="p-4 border-b border-[#e7e8f0]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-[#121a6b]">Your Progress</span>
            <span className="text-sm font-bold text-[#121a6b]">{Math.round(progress)}%</span>
          </div>
          <div className="h-2 bg-[#e7e8f0] rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-[#121a6b] to-[#414788] transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Onboarding Journey */}
        <div className="flex-1 p-4 overflow-auto">
          <h4 className="text-xs font-semibold text-[#7075a6] uppercase tracking-wider mb-3">
            Onboarding Journey
          </h4>
          <div className="space-y-1">
            {journeySteps.map((step, index) => (
              <div
                key={step.id}
                className={`flex items-center gap-3 p-2 rounded-lg transition-colors ${
                  step.status === "in-progress" ? "bg-[#e7e8f0]" : ""
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                    step.status === "completed"
                      ? "bg-green-500 text-white"
                      : step.status === "in-progress"
                      ? "bg-[#121a6b] text-white"
                      : "bg-[#e7e8f0] text-[#7075a6]"
                  }`}
                >
                  {step.status === "completed" ? "✓" : index + 1}
                </div>
                <div className="flex-1">
                  <p className={`text-sm ${
                    step.status === "in-progress" ? "text-[#121a6b] font-medium" : "text-[#595e97]"
                  }`}>
                    {step.title}
                  </p>
                  {step.status === "in-progress" && (
                    <p className="text-xs text-[#7075a6]">in progress...</p>
                  )}
                </div>
                <span className="text-sm">{step.icon}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Tips */}
        <div className="p-4 m-4 bg-[#fef3f3] rounded-xl border border-[#fecaca]">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-red-400">💜</span>
            <span className="text-sm font-medium text-[#121a6b]">Quick Tips</span>
          </div>
          <p className="text-xs text-[#7075a6]">
            Take your time! There's no rush. I'm here whenever you need me 😊
          </p>
        </div>
      </div>

      {/* Main Chat Area - with left margin for fixed sidebar */}
      <div className="flex-1 flex flex-col ml-64">
        {/* Header */}
        <header className="bg-white border-b border-[#e7e8f0] p-4 sticky top-0 z-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#121a6b] to-[#414788] rounded-full flex items-center justify-center">
                <img src={IMAGES.logo} alt="AI" className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-[#121a6b]">Your AI Onboarding Buddy</h1>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span className="text-xs text-[#7075a6]">Online and ready to help!</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge className="bg-[#121a6b] text-white">
                🎓 Employee Onboarding
              </Badge>
              <button className="p-2 hover:bg-[#e7e8f0] rounded-lg transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7075a6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="3"/>
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
                </svg>
              </button>
              <button onClick={handleLogout} className="p-2 hover:bg-[#e7e8f0] rounded-lg transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7075a6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                  <polyline points="16 17 21 12 16 7"/>
                  <line x1="21" y1="12" x2="9" y2="12"/>
                </svg>
              </button>
            </div>
          </div>
        </header>

        {/* Chat Messages */}
        <ScrollArea className="flex-1 p-6" ref={scrollRef}>
          <div className="max-w-3xl mx-auto space-y-6 pb-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
                {message.sender === "ai" && (
                  <div className="w-8 h-8 bg-gradient-to-br from-[#121a6b] to-[#414788] rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                    <img src={IMAGES.logo} alt="AI" className="w-5 h-5" />
                  </div>
                )}
                <div className={`max-w-[80%] ${message.sender === "user" ? "order-first mr-3" : ""}`}>
                  <div
                    className={`rounded-2xl px-4 py-3 ${
                      message.sender === "user"
                        ? "bg-[#121a6b] text-white rounded-br-md"
                        : "bg-white border border-[#e7e8f0] text-[#121a6b] rounded-bl-md shadow-sm"
                    }`}
                  >
                    <p className="text-sm leading-relaxed whitespace-pre-line">{message.content}</p>
                  </div>
                  <p className={`text-xs mt-1 ${message.sender === "user" ? "text-right" : ""} text-[#a0a3c3]`}>
                    {formatTime(message.timestamp)}
                  </p>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex items-start">
                <div className="w-8 h-8 bg-gradient-to-br from-[#121a6b] to-[#414788] rounded-full flex items-center justify-center mr-3">
                  <img src={IMAGES.logo} alt="AI" className="w-5 h-5" />
                </div>
                <div className="bg-white border border-[#e7e8f0] rounded-2xl rounded-bl-md px-4 py-3 shadow-sm">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-[#7075a6] rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                    <span className="w-2 h-2 bg-[#7075a6] rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                    <span className="w-2 h-2 bg-[#7075a6] rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="bg-white border-t border-[#e7e8f0] p-4">
          <div className="max-w-3xl mx-auto">
            <div className="flex gap-3">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message or ask me anything..."
                className="flex-1 border-[#e7e8f0] focus:border-[#121a6b] rounded-full px-4"
                disabled={isTyping}
              />
              <Button
                onClick={handleSendMessage}
                disabled={isTyping || !inputValue.trim()}
                className="bg-[#121a6b] hover:bg-[#293079] rounded-full px-6 disabled:opacity-50"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m22 2-7 20-4-9-9-4Z"/>
                  <path d="M22 2 11 13"/>
                </svg>
              </Button>
            </div>
            <p className="text-center text-xs text-[#a0a3c3] mt-2">
              😊 I'm here 24/7 to help you! Ask me anything, anytime.
            </p>
          </div>
        </div>
      </div>

      {/* Welcome Toast */}
      {showToast && (
        <div className="fixed bottom-6 right-6 bg-white rounded-xl shadow-lg border border-[#e7e8f0] p-4 max-w-xs animate-in slide-in-from-right-5 duration-300 z-20">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#121a6b] to-[#414788] rounded-full flex items-center justify-center flex-shrink-0">
              <img src={IMAGES.logo} alt="Salis" className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-[#121a6b]">Welcome to Salis AI! 🎉</h4>
              <p className="text-sm text-[#7075a6]">Your AI buddy is ready to help you get started!</p>
            </div>
            <button
              onClick={() => setShowToast(false)}
              className="text-[#a0a3c3] hover:text-[#595e97]"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </div>
  );
}