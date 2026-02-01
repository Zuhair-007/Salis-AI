import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { IMAGES, mockJobs, assessmentPrepTips, interviewQuestions, growthPaths } from "@/data/mockData";

interface ChatSession {
  id: string;
  title: string;
  lastMessage: string;
  timestamp: Date;
  messages: Message[];
  responseIndex: number;
}

interface Message {
  id: string;
  content: string;
  sender: "user" | "ai";
  timestamp: Date;
}

interface Application {
  jobId: string;
  status: "applied" | "assessment" | "ai-interview" | "hr-interview" | "offer" | "rejected";
  appliedDate: Date;
  assessmentScore?: number;
  interviewScheduled?: Date;
}

// Scripted AI responses for the candidate chat - exact conversation flow
const candidateAiResponses = [
  `Hey Madiha — welcome back.\n\nFirst — nice work getting through the assessment and interview. I know those can be mentally heavy.\n\nHow are you feeling about it now that it's done?`,
  
  `That's a very normal post-interview feeling.\n\nFrom what I saw, you stayed structured even when questions got open-ended — which is a strong signal for this kind of role.`,
  
  `Yeah — and I'll answer this specifically based on how you work and what you seemed to enjoy during the interview.\n\nFor this role, your day would likely be a mix of:\n• Investigating system performance or reliability issues\n• Working with AI feature teams to productionize models\n• Reviewing architecture decisions across services\n• Debugging edge-case failures (you actually did well in these scenarios in the assessment)`,
  
  `And based on your interview — you seemed most comfortable when problems were framed as "why did this system behave like this?" rather than pure theory questions.\n\nThat's actually very aligned with how this team operates.`,
  
  `The team culture here is pretty collaborative. Most decisions happen through async discussions first, then quick syncs when needed.\n\nPeople tend to be direct but supportive — no one's going to let you struggle in silence, but they also won't micromanage.`,
  
  `In terms of growth, there's a lot of room to specialize or go broad depending on what interests you.\n\nSome people here have moved into:\n• Technical leadership\n• Platform architecture\n• ML infrastructure\n• Developer experience`,
  
  `Is there anything specific you'd like to know more about? I'm happy to dig into any area — the role, the team, the tech stack, or even just what the first few weeks might look like.`,
];

export default function CandidatePlatform() {
  const navigate = useNavigate();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState("chat");
  const [chatSessions, setChatSessions] = useState<ChatSession[]>([
    { 
      id: "1", 
      title: "Job Search Help", 
      lastMessage: "I found some great matches!", 
      timestamp: new Date(),
      messages: [
        { id: "1", content: "Hey! 👋 Welcome back! I'm here to help you find your dream job. What would you like to explore today?", sender: "ai" as const, timestamp: new Date() },
      ],
      responseIndex: 0
    },
  ]);
  const [currentChat, setCurrentChat] = useState<string>("1");
  const [applications, setApplications] = useState<Application[]>([]);
  const [showAssessment, setShowAssessment] = useState(false);
  const [showInterview, setShowInterview] = useState(false);
  const [showAccommodations, setShowAccommodations] = useState(false);
  const [accommodations, setAccommodations] = useState("");
  const [assessmentJob, setAssessmentJob] = useState<string | null>(null);
  const [interviewJob, setInterviewJob] = useState<string | null>(null);
  const [assessmentComplete, setAssessmentComplete] = useState(false);
  const [interviewComplete, setInterviewComplete] = useState(false);
  const [interviewStep, setInterviewStep] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  // Get current chat session
  const currentChatSession = chatSessions.find(s => s.id === currentChat);
  const messages = currentChatSession?.messages || [];

  // Scroll to bottom when messages change
  useEffect(() => {
    if (scrollRef.current) {
      const scrollElement = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollElement) {
        scrollElement.scrollTop = scrollElement.scrollHeight;
      }
    }
  }, [messages]);

  const handleApply = (jobId: string) => {
    const job = mockJobs.find((j) => j.id === jobId);
    if (job) {
      setApplications((prev) => [
        ...prev,
        { jobId, status: job.hasAssessment ? "assessment" : "ai-interview", appliedDate: new Date() },
      ]);
      setActiveTab("applications");
    }
  };

  const startAssessment = (jobId: string) => {
    setAssessmentJob(jobId);
    setShowAccommodations(true);
  };

  const proceedToAssessment = () => {
    setShowAccommodations(false);
    setShowAssessment(true);
    setTimeout(() => {
      setAssessmentComplete(true);
      setApplications((prev) =>
        prev.map((app) =>
          app.jobId === assessmentJob
            ? { ...app, status: "ai-interview", assessmentScore: 87 }
            : app
        )
      );
    }, 3000);
  };

  const startInterview = (jobId: string) => {
    setInterviewJob(jobId);
    setShowInterview(true);
    setInterviewStep(0);
  };

  const handleInterviewAnswer = () => {
    setIsRecording(false);
    if (interviewStep < interviewQuestions.length - 1) {
      setInterviewStep((prev) => prev + 1);
    } else {
      setInterviewComplete(true);
      setApplications((prev) =>
        prev.map((app) =>
          app.jobId === interviewJob
            ? { ...app, status: "hr-interview", interviewScheduled: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000) }
            : app
        )
      );
    }
  };

  const createNewChat = () => {
    const newChat: ChatSession = {
      id: Date.now().toString(),
      title: "New Chat",
      lastMessage: "Start chatting...",
      timestamp: new Date(),
      messages: [], // Empty - no initial AI message
      responseIndex: 0
    };
    setChatSessions((prev) => [newChat, ...prev]);
    setCurrentChat(newChat.id);
    setActiveTab("chat");
  };

  const handleSendMessage = () => {
    if (!inputValue.trim() || isTyping) return;
    
    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      sender: "user",
      timestamp: new Date(),
    };
    
    // Update the current chat session with the user message
    setChatSessions(prev => prev.map(session => {
      if (session.id === currentChat) {
        return {
          ...session,
          messages: [...session.messages, userMessage],
          lastMessage: inputValue.slice(0, 30) + (inputValue.length > 30 ? "..." : "")
        };
      }
      return session;
    }));
    
    setInputValue("");
    setIsTyping(true);
    
    // Get the current response index for this chat
    const session = chatSessions.find(s => s.id === currentChat);
    const currentIndex = session?.responseIndex || 0;
    
    // Check if this is a "New Chat" (scripted conversation) or the original chat
    const isNewChat = session?.title === "New Chat";
    
    setTimeout(() => {
      if (isNewChat && currentIndex < candidateAiResponses.length) {
        // Scripted response for New Chat
        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          content: candidateAiResponses[currentIndex],
          sender: "ai",
          timestamp: new Date(),
        };
        
        setChatSessions(prev => prev.map(s => {
          if (s.id === currentChat) {
            const newMessages = [...s.messages, aiMessage];
            
            // Check if we need to send a follow-up message (indices 2 and 3 go together)
            if (currentIndex === 2) {
              setTimeout(() => {
                const followUpMessage: Message = {
                  id: (Date.now() + 2).toString(),
                  content: candidateAiResponses[3],
                  sender: "ai",
                  timestamp: new Date(),
                };
                setChatSessions(prev2 => prev2.map(s2 => {
                  if (s2.id === currentChat) {
                    return {
                      ...s2,
                      messages: [...s2.messages, followUpMessage],
                      responseIndex: 4
                    };
                  }
                  return s2;
                }));
                setIsTyping(false);
              }, 1500);
              return {
                ...s,
                messages: newMessages,
                responseIndex: currentIndex + 1
              };
            }
            
            return {
              ...s,
              messages: newMessages,
              responseIndex: currentIndex === 3 ? 4 : currentIndex + 1
            };
          }
          return s;
        }));
        
        if (currentIndex !== 2) {
          setIsTyping(false);
        }
      } else {
        // Default response for original chat or after scripted conversation ends
        const defaultResponse = isNewChat 
          ? "I'm here if you have any other questions about the role, team, or anything else! Feel free to ask. 😊"
          : "That's a great question! Based on your profile, I'd recommend focusing on roles that match your technical skills. Would you like me to show you some personalized recommendations? 🎯";
        
        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          content: defaultResponse,
          sender: "ai",
          timestamp: new Date(),
        };
        
        setChatSessions(prev => prev.map(s => {
          if (s.id === currentChat) {
            return {
              ...s,
              messages: [...s.messages, aiMessage]
            };
          }
          return s;
        }));
        setIsTyping(false);
      }
    }, 1200);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "applied": return "bg-blue-100 text-blue-700";
      case "assessment": return "bg-yellow-100 text-yellow-700";
      case "ai-interview": return "bg-purple-100 text-purple-700";
      case "hr-interview": return "bg-green-100 text-green-700";
      case "offer": return "bg-emerald-100 text-emerald-700";
      case "rejected": return "bg-red-100 text-red-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "applied": return "Applied";
      case "assessment": return "Assessment Pending";
      case "ai-interview": return "AI Interview";
      case "hr-interview": return "HR Interview Scheduled";
      case "offer": return "Offer Received! 🎉";
      case "rejected": return "Not Selected";
      default: return status;
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fc] flex">
      {/* Sidebar */}
      <div className="w-72 bg-white border-r border-[#e7e8f0] flex flex-col">
        {/* Logo */}
        <div className="p-4 border-b border-[#e7e8f0]">
          <div className="flex items-center gap-3">
            <img src={IMAGES.logo} alt="Salis AI" className="h-10 w-10" />
            <span className="text-xl font-bold text-[#121a6b]">Salis AI</span>
          </div>
        </div>

        {/* Chat Sessions */}
        <div className="p-4 border-b border-[#e7e8f0]">
          <Button
            onClick={createNewChat}
            className="w-full bg-[#121a6b] hover:bg-[#293079] mb-3"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
              <path d="M12 5v14M5 12h14"/>
            </svg>
            New Chat
          </Button>
          <p className="text-xs text-[#7075a6] mb-2">Chat with Salis</p>
          <ScrollArea className="h-40">
            <div className="space-y-1">
              {chatSessions.map((session) => (
                <button
                  key={session.id}
                  onClick={() => { setCurrentChat(session.id); setActiveTab("chat"); }}
                  className={`w-full text-left p-2 rounded-lg text-sm transition-colors ${
                    currentChat === session.id && activeTab === "chat"
                      ? "bg-[#e7e8f0] text-[#121a6b]"
                      : "hover:bg-[#f8f9fc] text-[#595e97]"
                  }`}
                >
                  <div className="font-medium truncate">{session.title}</div>
                  <div className="text-xs text-[#a0a3c3] truncate">{session.lastMessage}</div>
                </button>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {[
            { id: "dashboard", icon: "📊", label: "Dashboard" },
            { id: "applications", icon: "📝", label: "Applications", badge: applications.length },
            { id: "assessments", icon: "📋", label: "Assessments" },
            { id: "interviews", icon: "🎥", label: "Interviews" },
            { id: "mock-prep", icon: "🎯", label: "Mock Interview Prep" },
            { id: "growth", icon: "📈", label: "Growth Path" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 p-3 rounded-lg text-sm transition-colors ${
                activeTab === item.id
                  ? "bg-[#121a6b] text-white"
                  : "hover:bg-[#e7e8f0] text-[#595e97]"
              }`}
            >
              <span>{item.icon}</span>
              <span className="flex-1 text-left">{item.label}</span>
              {item.badge !== undefined && item.badge > 0 && (
                <Badge className="bg-[#414788] text-white">{item.badge}</Badge>
              )}
            </button>
          ))}
        </nav>

        {/* User Section */}
        <div className="p-4 border-t border-[#e7e8f0]">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-[#121a6b] rounded-full flex items-center justify-center text-white font-bold">
              M
            </div>
            <div className="flex-1">
              <div className="font-medium text-[#121a6b]">Madiha</div>
              <div className="text-xs text-[#7075a6]">candidate@test.com</div>
            </div>
          </div>
          <Button variant="outline" onClick={handleLogout} className="w-full border-[#b7bad2] text-[#595e97]">
            Logout
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white border-b border-[#e7e8f0] p-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-[#121a6b]">
                {activeTab === "chat" ? "Chat with Salis" : 
                 activeTab === "dashboard" ? "Your Dashboard" :
                 activeTab === "applications" ? "Your Applications" :
                 activeTab === "assessments" ? "Assessments" :
                 activeTab === "interviews" ? "Interviews" :
                 activeTab === "mock-prep" ? "Mock Interview Prep" :
                 "Growth Path"}
              </h1>
              <p className="text-[#7075a6]">
                {activeTab === "chat" ? "I'm here to help you succeed! 💪" : "Track your progress and opportunities"}
              </p>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-auto p-6">
          {/* Chat Tab */}
          {activeTab === "chat" && (
            <div className="h-full flex flex-col bg-white rounded-xl shadow-sm border border-[#e7e8f0]">
              <ScrollArea className="flex-1 p-4" ref={scrollRef}>
                <div className="space-y-4">
                  {messages.length === 0 ? (
                    <div className="text-center py-12 text-[#a0a3c3]">
                      <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-[#121a6b] to-[#414788] rounded-full flex items-center justify-center">
                        <img src={IMAGES.logo} alt="Salis" className="w-10 h-10" />
                      </div>
                      <p className="text-lg font-medium text-[#595e97]">Start a conversation</p>
                      <p className="text-sm">Type a message to begin chatting with Salis</p>
                    </div>
                  ) : (
                    messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                      >
                        {message.sender === "ai" && (
                          <div className="w-8 h-8 bg-gradient-to-br from-[#121a6b] to-[#414788] rounded-full flex items-center justify-center mr-2 flex-shrink-0">
                            <img src={IMAGES.logo} alt="AI" className="w-5 h-5" />
                          </div>
                        )}
                        <div
                          className={`max-w-[70%] rounded-2xl px-4 py-3 ${
                            message.sender === "user"
                              ? "bg-[#121a6b] text-white rounded-br-md"
                              : "bg-[#f8f9fc] border border-[#e7e8f0] text-[#121a6b] rounded-bl-md"
                          }`}
                        >
                          <p className="text-sm leading-relaxed whitespace-pre-line">{message.content}</p>
                        </div>
                      </div>
                    ))
                  )}
                  
                  {/* Typing Indicator */}
                  {isTyping && (
                    <div className="flex items-start">
                      <div className="w-8 h-8 bg-gradient-to-br from-[#121a6b] to-[#414788] rounded-full flex items-center justify-center mr-2">
                        <img src={IMAGES.logo} alt="AI" className="w-5 h-5" />
                      </div>
                      <div className="bg-[#f8f9fc] border border-[#e7e8f0] rounded-2xl rounded-bl-md px-4 py-3">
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
              <div className="p-4 border-t border-[#e7e8f0]">
                <div className="flex gap-2">
                  <Input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type your message..."
                    className="flex-1 border-[#b7bad2] focus:border-[#121a6b] rounded-full"
                    disabled={isTyping}
                  />
                  <Button 
                    onClick={handleSendMessage} 
                    disabled={isTyping || !inputValue.trim()}
                    className="bg-[#121a6b] hover:bg-[#293079] rounded-full px-6"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m22 2-7 20-4-9-9-4Z"/>
                      <path d="M22 2 11 13"/>
                    </svg>
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Dashboard Tab */}
          {activeTab === "dashboard" && (
            <div className="space-y-6">
              <div className="grid grid-cols-4 gap-4">
                {[
                  { label: "Applications", value: applications.length, icon: "📝", color: "bg-blue-50" },
                  { label: "Interviews", value: applications.filter(a => a.status === "ai-interview" || a.status === "hr-interview").length, icon: "🎥", color: "bg-purple-50" },
                  { label: "Match Score", value: "92%", icon: "🎯", color: "bg-green-50" },
                  { label: "Profile Views", value: "24", icon: "👀", color: "bg-yellow-50" },
                ].map((stat, i) => (
                  <Card key={i} className={`${stat.color} border-none`}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-[#7075a6]">{stat.label}</p>
                          <p className="text-2xl font-bold text-[#121a6b]">{stat.value}</p>
                        </div>
                        <span className="text-3xl">{stat.icon}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-[#121a6b]">Recommended for You ✨</h2>
                  <Button variant="outline" className="border-[#b7bad2] text-[#595e97]">
                    View All Jobs
                  </Button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {mockJobs.slice(0, 4).map((job) => (
                    <Card key={job.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader className="pb-2">
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-lg text-[#121a6b]">{job.title}</CardTitle>
                            <CardDescription>{job.department} • {job.location}</CardDescription>
                          </div>
                          <Badge className="bg-green-100 text-green-700">{job.matchPercentage}% Match</Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-[#7075a6] mb-3 line-clamp-2">{job.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-[#121a6b]">{job.salary}</span>
                          <Button
                            onClick={() => handleApply(job.id)}
                            disabled={applications.some((a) => a.jobId === job.id)}
                            className="bg-[#121a6b] hover:bg-[#293079]"
                          >
                            {applications.some((a) => a.jobId === job.id) ? "Applied ✓" : "Apply Now"}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Applications Tab */}
          {activeTab === "applications" && (
            <div className="space-y-4">
              {applications.length === 0 ? (
                <Card className="text-center py-12">
                  <CardContent>
                    <div className="text-6xl mb-4">📝</div>
                    <h3 className="text-xl font-semibold text-[#121a6b] mb-2">No Applications Yet</h3>
                    <p className="text-[#7075a6] mb-4">Start applying to jobs to track your progress here!</p>
                    <Button onClick={() => setActiveTab("dashboard")} className="bg-[#121a6b] hover:bg-[#293079]">
                      Browse Jobs
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                applications.map((app) => {
                  const job = mockJobs.find((j) => j.id === app.jobId);
                  if (!job) return null;
                  return (
                    <Card key={app.jobId} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-lg font-semibold text-[#121a6b]">{job.title}</h3>
                              <Badge className={getStatusColor(app.status)}>{getStatusLabel(app.status)}</Badge>
                            </div>
                            <p className="text-[#7075a6]">{job.department} • {job.location}</p>
                            {app.assessmentScore && (
                              <p className="text-sm text-green-600 mt-2">Assessment Score: {app.assessmentScore}%</p>
                            )}
                            {app.interviewScheduled && (
                              <p className="text-sm text-purple-600 mt-2">
                                HR Interview: {app.interviewScheduled.toLocaleDateString()}
                              </p>
                            )}
                          </div>
                          <div className="flex gap-2">
                            {app.status === "assessment" && (
                              <>
                                <Button variant="outline" className="border-[#b7bad2]">Prepare</Button>
                                <Button onClick={() => startAssessment(app.jobId)} className="bg-[#121a6b] hover:bg-[#293079]">
                                  Start Assessment
                                </Button>
                              </>
                            )}
                            {app.status === "ai-interview" && (
                              <>
                                <Button variant="outline" className="border-[#b7bad2]">Prepare</Button>
                                <Button onClick={() => startInterview(app.jobId)} className="bg-[#121a6b] hover:bg-[#293079]">
                                  Start Interview
                                </Button>
                              </>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })
              )}
            </div>
          )}

          {/* Assessments Tab */}
          {activeTab === "assessments" && (
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-[#121a6b]">Assessment Center</CardTitle>
                  <CardDescription>Complete assessments to move forward in your applications</CardDescription>
                </CardHeader>
                <CardContent>
                  {applications.filter(a => a.status === "assessment").length === 0 ? (
                    <div className="text-center py-8">
                      <div className="text-5xl mb-4">✅</div>
                      <p className="text-[#7075a6]">No pending assessments. Great job!</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {applications.filter(a => a.status === "assessment").map((app) => {
                        const job = mockJobs.find(j => j.id === app.jobId);
                        return job ? (
                          <div key={app.jobId} className="flex items-center justify-between p-4 bg-[#f8f9fc] rounded-lg">
                            <div>
                              <h4 className="font-medium text-[#121a6b]">{job.title}</h4>
                              <p className="text-sm text-[#7075a6]">Technical Assessment • ~45 minutes</p>
                            </div>
                            <Button onClick={() => startAssessment(app.jobId)} className="bg-[#121a6b] hover:bg-[#293079]">
                              Start
                            </Button>
                          </div>
                        ) : null;
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>

              {applications.some(a => a.assessmentScore) && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-[#121a6b]">Completed Assessments</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {applications.filter(a => a.assessmentScore).map((app) => {
                      const job = mockJobs.find(j => j.id === app.jobId);
                      return job ? (
                        <div key={app.jobId} className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                          <div>
                            <h4 className="font-medium text-[#121a6b]">{job.title}</h4>
                            <p className="text-sm text-green-600">Score: {app.assessmentScore}% • Passed ✓</p>
                          </div>
                          <Button variant="outline" className="border-green-300 text-green-700">View Report</Button>
                        </div>
                      ) : null;
                    })}
                  </CardContent>
                </Card>
              )}
            </div>
          )}

          {/* Interviews Tab */}
          {activeTab === "interviews" && (
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-[#121a6b]">Interview Center</CardTitle>
                  <CardDescription>Manage your upcoming and past interviews</CardDescription>
                </CardHeader>
                <CardContent>
                  {applications.filter(a => a.status === "ai-interview" || a.status === "hr-interview").length === 0 ? (
                    <div className="text-center py-8">
                      <div className="text-5xl mb-4">🎥</div>
                      <p className="text-[#7075a6]">No interviews scheduled yet.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {applications.filter(a => a.status === "ai-interview").map((app) => {
                        const job = mockJobs.find(j => j.id === app.jobId);
                        return job ? (
                          <div key={app.jobId} className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                            <div>
                              <h4 className="font-medium text-[#121a6b]">{job.title}</h4>
                              <p className="text-sm text-purple-600">AI Interview • Ready when you are</p>
                            </div>
                            <div className="flex gap-2">
                              <Button variant="outline" className="border-purple-300 text-purple-700">Prepare</Button>
                              <Button onClick={() => startInterview(app.jobId)} className="bg-[#121a6b] hover:bg-[#293079]">Start</Button>
                            </div>
                          </div>
                        ) : null;
                      })}
                      {applications.filter(a => a.status === "hr-interview").map((app) => {
                        const job = mockJobs.find(j => j.id === app.jobId);
                        return job ? (
                          <div key={app.jobId} className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                            <div>
                              <h4 className="font-medium text-[#121a6b]">{job.title}</h4>
                              <p className="text-sm text-green-600">HR Interview • {app.interviewScheduled?.toLocaleDateString()}</p>
                            </div>
                            <Badge className="bg-green-100 text-green-700">Scheduled</Badge>
                          </div>
                        ) : null;
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}

          {/* Mock Interview Prep Tab */}
          {activeTab === "mock-prep" && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-[#121a6b]">Mock Interview Practice 🎯</CardTitle>
                  <CardDescription>Practice makes perfect! Prepare for your interviews with AI-powered mock sessions.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { type: "Technical", icon: "💻", desc: "Coding and system design questions" },
                      { type: "Behavioral", icon: "🗣️", desc: "STAR method and soft skills" },
                      { type: "Case Study", icon: "📊", desc: "Problem-solving scenarios" },
                      { type: "Culture Fit", icon: "🤝", desc: "Company values and teamwork" },
                    ].map((mock) => (
                      <Card key={mock.type} className="hover:shadow-md transition-shadow cursor-pointer">
                        <CardContent className="p-6 text-center">
                          <div className="text-4xl mb-3">{mock.icon}</div>
                          <h4 className="font-semibold text-[#121a6b] mb-1">{mock.type}</h4>
                          <p className="text-sm text-[#7075a6]">{mock.desc}</p>
                          <Button className="mt-4 bg-[#121a6b] hover:bg-[#293079]">Start Practice</Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-[#121a6b]">Tips for Success 💡</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    {assessmentPrepTips.map((tip, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 bg-[#f8f9fc] rounded-lg">
                        <span className="text-xl">✨</span>
                        <p className="text-sm text-[#595e97]">{tip}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Growth Path Tab */}
          {activeTab === "growth" && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-[#121a6b]">Your Growth Journey 📈</CardTitle>
                  <CardDescription>Personalized learning paths to help you succeed</CardDescription>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="technical">
                    <TabsList className="mb-4">
                      <TabsTrigger value="technical">Technical Skills</TabsTrigger>
                      <TabsTrigger value="soft">Soft Skills</TabsTrigger>
                    </TabsList>
                    <TabsContent value="technical" className="space-y-4">
                      {growthPaths.technical.map((course, i) => (
                        <div key={i} className="flex items-center justify-between p-4 bg-[#f8f9fc] rounded-lg">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-[#121a6b] rounded-lg flex items-center justify-center text-white text-xl">💻</div>
                            <div>
                              <h4 className="font-medium text-[#121a6b]">{course.title}</h4>
                              <p className="text-sm text-[#7075a6]">{course.platform} • {course.duration}</p>
                            </div>
                          </div>
                          <Button variant="outline" className="border-[#b7bad2]">Start Learning</Button>
                        </div>
                      ))}
                    </TabsContent>
                    <TabsContent value="soft" className="space-y-4">
                      {growthPaths.softSkills.map((course, i) => (
                        <div key={i} className="flex items-center justify-between p-4 bg-[#f8f9fc] rounded-lg">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-[#414788] rounded-lg flex items-center justify-center text-white text-xl">🗣️</div>
                            <div>
                              <h4 className="font-medium text-[#121a6b]">{course.title}</h4>
                              <p className="text-sm text-[#7075a6]">{course.platform} • {course.duration}</p>
                            </div>
                          </div>
                          <Button variant="outline" className="border-[#b7bad2]">Start Learning</Button>
                        </div>
                      ))}
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>
          )}
        </main>
      </div>

      {/* Accommodations Dialog */}
      <Dialog open={showAccommodations} onOpenChange={setShowAccommodations}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-[#121a6b]">Special Accommodations 🤝</DialogTitle>
            <DialogDescription>
              We want to ensure you have the best experience. Please let us know if you need any accommodations.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Textarea
              placeholder="E.g., extra time, screen reader compatibility, breaks between sections..."
              value={accommodations}
              onChange={(e) => setAccommodations(e.target.value)}
              className="border-[#b7bad2] focus:border-[#121a6b]"
            />
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setShowAccommodations(false)} className="flex-1">Skip</Button>
              <Button onClick={proceedToAssessment} className="flex-1 bg-[#121a6b] hover:bg-[#293079]">Continue</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Assessment Dialog */}
      <Dialog open={showAssessment} onOpenChange={setShowAssessment}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-[#121a6b]">
              {assessmentComplete ? "Assessment Complete! 🎉" : "Assessment in Progress..."}
            </DialogTitle>
          </DialogHeader>
          {!assessmentComplete ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 mx-auto mb-4 border-4 border-[#121a6b] border-t-transparent rounded-full animate-spin"></div>
              <p className="text-[#7075a6]">Evaluating your responses...</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-6xl mb-4">🎉</div>
                <h3 className="text-2xl font-bold text-[#121a6b]">Score: 87%</h3>
                <p className="text-green-600">Congratulations! You passed!</p>
              </div>
              <Card className="bg-[#f8f9fc]">
                <CardContent className="p-4">
                  <h4 className="font-medium text-[#121a6b] mb-2">Assessment Report</h4>
                  <div className="space-y-2 text-sm">
                    <p className="text-green-600">✓ No unauthorized behavior detected</p>
                    <p className="text-[#7075a6]">• Strong problem-solving skills</p>
                    <p className="text-[#7075a6]">• Good time management</p>
                    <p className="text-[#7075a6]">• Consider reviewing system design concepts</p>
                  </div>
                </CardContent>
              </Card>
              <Button
                onClick={() => { setShowAssessment(false); setAssessmentComplete(false); }}
                className="w-full bg-[#121a6b] hover:bg-[#293079]"
              >
                Continue to AI Interview
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Interview Dialog */}
      <Dialog open={showInterview} onOpenChange={setShowInterview}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-[#121a6b]">
              {interviewComplete ? "Interview Complete! 🎉" : "AI Interview"}
            </DialogTitle>
          </DialogHeader>
          {!interviewComplete ? (
            <div className="space-y-4">
              <div className="aspect-video bg-gray-900 rounded-lg flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="w-20 h-20 mx-auto mb-4 bg-[#414788] rounded-full flex items-center justify-center text-3xl">👤</div>
                  <p>Your camera preview</p>
                </div>
              </div>

              <Card className="bg-[#e7e8f0]">
                <CardContent className="p-4">
                  <p className="text-sm text-[#7075a6] mb-1">Question {interviewStep + 1} of {interviewQuestions.length}</p>
                  <p className="text-[#121a6b] font-medium">{interviewQuestions[interviewStep]}</p>
                </CardContent>
              </Card>

              <div className="flex justify-center gap-4">
                <Button
                  onClick={() => setIsRecording(!isRecording)}
                  className={`px-8 py-6 rounded-full ${
                    isRecording ? "bg-red-500 hover:bg-red-600" : "bg-[#121a6b] hover:bg-[#293079]"
                  }`}
                >
                  {isRecording ? (
                    <>
                      <span className="w-3 h-3 bg-white rounded-full mr-2 animate-pulse"></span>
                      Recording...
                    </>
                  ) : (
                    "Start Recording"
                  )}
                </Button>
                {isRecording && (
                  <Button onClick={handleInterviewAnswer} variant="outline" className="px-8 py-6 rounded-full">
                    Submit Answer
                  </Button>
                )}
              </div>

              <Progress value={(interviewStep / interviewQuestions.length) * 100} className="h-2" />
            </div>
          ) : (
            <div className="text-center py-8">
              <img src={IMAGES.celebration} alt="Success" className="w-48 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-[#121a6b] mb-2">Great Job!</h3>
              <p className="text-[#7075a6] mb-4">
                Your interview has been submitted. You'll hear back from us within 3-5 business days.
              </p>
              <Button
                onClick={() => { setShowInterview(false); setInterviewComplete(false); setInterviewStep(0); }}
                className="bg-[#121a6b] hover:bg-[#293079]"
              >
                Back to Applications
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}