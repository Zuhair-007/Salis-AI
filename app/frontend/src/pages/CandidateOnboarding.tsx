import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { IMAGES, welcomeMessages, interestQuestions } from "@/data/mockData";

interface Message {
  id: string;
  content: string;
  sender: "user" | "ai";
  timestamp: Date;
}

export default function CandidateOnboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [showUpload, setShowUpload] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  const steps = ["Welcome", "Interests", "Resume/LinkedIn", "Matching"];

  useEffect(() => {
    // Start with welcome messages
    const timer = setTimeout(() => {
      addAIMessage(welcomeMessages[0]);
      setTimeout(() => addAIMessage(welcomeMessages[1]), 1500);
      setTimeout(() => addAIMessage(welcomeMessages[2]), 3000);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const addAIMessage = (content: string) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: Date.now().toString(), content, sender: "ai", timestamp: new Date() },
      ]);
    }, 1000);
  };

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

    // Progress through conversation
    if (step === 0) {
      setStep(1);
      setTimeout(() => addAIMessage(interestQuestions[0]), 1000);
    } else if (step === 1) {
      setTimeout(() => {
        addAIMessage("That's wonderful! I'm getting a great picture of what you're looking for. 🎨");
        setTimeout(() => {
          addAIMessage("Now, to give you the best job recommendations, I'd love to see your experience. Would you like to upload your resume or share your LinkedIn profile?");
          setShowUpload(true);
          setStep(2);
        }, 2000);
      }, 1000);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setResumeFile(file);
      addAIMessage(`Perfect! I've received your resume "${file.name}". Let me analyze it and find the best matches for you! 🔍`);
      startMatching();
    }
  };

  const handleLinkedinSubmit = () => {
    if (linkedinUrl) {
      addAIMessage("Great! I'm pulling your profile from LinkedIn. This will help me understand your experience better! 🔗");
      startMatching();
    }
  };

  const startMatching = () => {
    setStep(3);
    setIsLoading(true);
    
    // Simulate progress
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.random() * 15;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        setTimeout(() => {
          navigate("/candidate");
        }, 1000);
      }
      setProgress(currentProgress);
    }, 500);
  };

  const handleSkip = () => {
    navigate("/candidate");
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      setTimeout(() => {
        setIsRecording(false);
        setInputValue("I'm interested in software engineering and AI roles");
      }, 2000);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#121a6b] via-[#293079] to-[#414788] flex items-center justify-center">
        <Card className="w-full max-w-md mx-4 bg-white/95 backdrop-blur-sm">
          <CardContent className="p-8 text-center">
            <img src={IMAGES.welcome} alt="Salis AI" className="w-32 h-32 mx-auto mb-6 animate-bounce" />
            <h2 className="text-2xl font-bold text-[#121a6b] mb-4">Finding Your Perfect Matches</h2>
            <p className="text-[#7075a6] mb-6">
              I'm analyzing your profile and matching you with the best opportunities...
            </p>
            <Progress value={progress} className="h-3 mb-4" />
            <div className="space-y-2 text-sm text-[#595e97]">
              {progress > 20 && <p className="animate-fade-in">✓ Analyzing skills and experience...</p>}
              {progress > 40 && <p className="animate-fade-in">✓ Matching with open positions...</p>}
              {progress > 60 && <p className="animate-fade-in">✓ Calculating compatibility scores...</p>}
              {progress > 80 && <p className="animate-fade-in">✓ Preparing personalized recommendations...</p>}
              {progress >= 100 && <p className="animate-fade-in text-green-600 font-semibold">✓ All done! Redirecting...</p>}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#121a6b] via-[#293079] to-[#414788]">
      {/* Header */}
      <div className="flex items-center justify-between p-6">
        <div className="flex items-center gap-3">
          <img src={IMAGES.logo} alt="Salis AI" className="h-10 w-10 rounded-xl" />
          <span className="text-xl font-bold text-white">Salis AI</span>
        </div>
        <Button
          variant="ghost"
          onClick={handleSkip}
          className="text-white/70 hover:text-white hover:bg-white/10"
        >
          Skip to Platform →
        </Button>
      </div>

      {/* Progress Steps */}
      <div className="max-w-2xl mx-auto px-6 mb-8">
        <div className="flex items-center justify-between">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
                  i <= step
                    ? "bg-white text-[#121a6b]"
                    : "bg-white/20 text-white/50"
                }`}
              >
                {i < step ? "✓" : i + 1}
              </div>
              {i < steps.length - 1 && (
                <div
                  className={`w-16 md:w-24 h-1 mx-2 rounded transition-all ${
                    i < step ? "bg-white" : "bg-white/20"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-2">
          {steps.map((s, i) => (
            <span
              key={s}
              className={`text-xs ${i <= step ? "text-white" : "text-white/50"}`}
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      {/* Chat Interface */}
      <div className="max-w-2xl mx-auto px-6 pb-6">
        <Card className="bg-white/95 backdrop-blur-sm shadow-2xl">
          <CardContent className="p-0">
            {/* Chat Header */}
            <div className="flex items-center gap-3 p-4 border-b border-[#e7e8f0]">
              <div className="relative">
                <img src={IMAGES.welcome} alt="Salis" className="w-12 h-12 rounded-full" />
                <span className="absolute bottom-0 right-0 h-3 w-3 bg-green-500 rounded-full border-2 border-white"></span>
              </div>
              <div>
                <h3 className="font-semibold text-[#121a6b]">Salis</h3>
                <p className="text-xs text-[#7075a6]">Your AI Career Companion ✨</p>
              </div>
            </div>

            {/* Messages */}
            <div className="h-[400px] overflow-y-auto p-4 space-y-4">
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

              {/* Upload Section */}
              {showUpload && (
                <div className="bg-[#f8f9fc] rounded-xl p-4 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-[#121a6b] font-medium">Upload Resume</Label>
                      <div className="border-2 border-dashed border-[#b7bad2] rounded-lg p-4 text-center hover:border-[#121a6b] transition-colors cursor-pointer">
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={handleFileUpload}
                          className="hidden"
                          id="resume-upload"
                        />
                        <label htmlFor="resume-upload" className="cursor-pointer">
                          <div className="text-3xl mb-2">📄</div>
                          <p className="text-sm text-[#7075a6]">
                            {resumeFile ? resumeFile.name : "Drop your resume here"}
                          </p>
                        </label>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[#121a6b] font-medium">Or LinkedIn URL</Label>
                      <Input
                        placeholder="linkedin.com/in/yourprofile"
                        value={linkedinUrl}
                        onChange={(e) => setLinkedinUrl(e.target.value)}
                        className="border-[#b7bad2] focus:border-[#121a6b]"
                      />
                      <Button
                        onClick={handleLinkedinSubmit}
                        disabled={!linkedinUrl}
                        className="w-full bg-[#121a6b] hover:bg-[#293079]"
                      >
                        Import from LinkedIn
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-[#e7e8f0]">
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <Input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSend()}
                    placeholder="Type your message..."
                    className="pr-12 border-[#b7bad2] focus:border-[#121a6b] rounded-full"
                  />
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
          </CardContent>
        </Card>
      </div>
    </div>
  );
}