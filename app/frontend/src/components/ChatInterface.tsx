import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { IMAGES } from "@/data/mockData";

interface Message {
  id: string;
  content: string;
  sender: "user" | "ai";
  timestamp: Date;
}

interface ChatInterfaceProps {
  initialMessages?: Message[];
  onSendMessage?: (message: string) => void;
  placeholder?: string;
  showVoiceInput?: boolean;
  aiName?: string;
  className?: string;
}

export default function ChatInterface({
  initialMessages = [],
  onSendMessage,
  placeholder = "Type your message...",
  showVoiceInput = true,
  aiName = "Salis",
  className = "",
}: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    
    if (onSendMessage) {
      onSendMessage(inputValue);
    }

    // Simulate AI typing
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: getAIResponse(inputValue),
        sender: "ai",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
    }, 1500);
  };

  const getAIResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();
    if (input.includes("job") || input.includes("role") || input.includes("position")) {
      return "I'd love to help you find the perfect role! Based on your profile, I've found some exciting opportunities that match your skills. Would you like me to show you the top recommendations? 🎯";
    }
    if (input.includes("interview") || input.includes("prepare")) {
      return "Great question! I can help you prepare for your upcoming interview. Would you like to do a mock interview session, or would you prefer some tips and common questions for your specific role? 💪";
    }
    if (input.includes("assessment") || input.includes("test")) {
      return "I'm here to help you succeed in your assessment! Before we begin, do you have any special accommodations you'd like me to note? I want to make sure you're set up for success. ✨";
    }
    if (input.includes("help") || input.includes("what can you do")) {
      return "I'm your personal AI companion throughout your journey! I can help you find jobs, prepare for interviews, track your applications, and even assist with onboarding. What would you like to explore? 🚀";
    }
    return "That's interesting! I'm here to make your experience as smooth as possible. Is there anything specific I can help you with today? Whether it's finding jobs, preparing for interviews, or just chatting - I'm all ears! 😊";
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      // Simulate voice recording
      setTimeout(() => {
        setIsRecording(false);
        setInputValue("I'm looking for software engineering roles");
      }, 2000);
    }
  };

  return (
    <div className={`flex flex-col h-full bg-white rounded-xl shadow-sm border border-[#b7bad2] ${className}`}>
      {/* Chat Header */}
      <div className="flex items-center gap-3 p-4 border-b border-[#e7e8f0]">
        <div className="relative">
          <Avatar className="h-10 w-10 border-2 border-[#121a6b]">
            <AvatarFallback className="bg-gradient-to-br from-[#121a6b] to-[#414788] text-white font-bold">
              S
            </AvatarFallback>
          </Avatar>
          <span className="absolute bottom-0 right-0 h-3 w-3 bg-green-500 rounded-full border-2 border-white"></span>
        </div>
        <div>
          <h3 className="font-semibold text-[#121a6b]">{aiName}</h3>
          <p className="text-xs text-[#7075a6]">Always here to help ✨</p>
        </div>
      </div>

      {/* Messages Area */}
      <ScrollArea className="flex-1 p-4" ref={scrollRef}>
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                  message.sender === "user"
                    ? "bg-[#121a6b] text-white rounded-br-md"
                    : "bg-[#e7e8f0] text-[#121a6b] rounded-bl-md"
                }`}
              >
                <p className="text-sm leading-relaxed">{message.content}</p>
                <span className={`text-xs mt-1 block ${message.sender === "user" ? "text-[#a0a3c3]" : "text-[#7075a6]"}`}>
                  {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </span>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-[#e7e8f0] rounded-2xl rounded-bl-md px-4 py-3">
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
      <div className="p-4 border-t border-[#e7e8f0]">
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              placeholder={placeholder}
              className="pr-12 border-[#b7bad2] focus:border-[#121a6b] focus:ring-[#121a6b] rounded-full"
            />
            {showVoiceInput && (
              <button
                onClick={toggleRecording}
                className={`absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full transition-all ${
                  isRecording ? "bg-red-500 text-white animate-pulse" : "text-[#7075a6] hover:text-[#121a6b]"
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/>
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                  <line x1="12" x2="12" y1="19" y2="22"/>
                </svg>
              </button>
            )}
          </div>
          <Button
            onClick={handleSend}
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
  );
}