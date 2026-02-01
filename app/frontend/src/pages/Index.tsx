import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { IMAGES } from "@/data/mockData";

export default function LandingPage() {
  const navigate = useNavigate();
  const [loginType, setLoginType] = useState<"candidate" | "hr">("candidate");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupName, setSignupName] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  const handleLogin = () => {
    // Check for special employee email
    if (email.toLowerCase() === "madihahanaum@gmail.com") {
      localStorage.setItem("user", JSON.stringify({ email, role: "employee", name: "Madiha Hanaum" }));
      navigate("/onboarding");
      return;
    }

    if (loginType === "hr") {
      localStorage.setItem("user", JSON.stringify({ email, role: "hr", name: "HR Manager" }));
      navigate("/hr");
    } else {
      localStorage.setItem("user", JSON.stringify({ email, role: "candidate", name: "Candidate" }));
      navigate("/candidate");
    }
  };

  const handleSignup = () => {
    localStorage.setItem("user", JSON.stringify({ email: signupEmail, role: "candidate", name: signupName, isNew: true }));
    navigate("/onboarding-flow");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#121a6b] via-[#293079] to-[#414788] overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#7075a6]/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#888cb5]/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#595e97]/10 rounded-full blur-3xl"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6">
        <div className="flex items-center gap-3">
          <img src={IMAGES.logo} alt="Salis AI" className="h-12 w-12" />
          <span className="text-2xl font-bold text-white">Salis AI</span>
        </div>
        <div className="flex gap-4">
          <Dialog open={showLogin} onOpenChange={setShowLogin}>
            <DialogTrigger asChild>
              <Button variant="ghost" className="text-white hover:bg-white/10">
                Login
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle className="text-[#121a6b]">Welcome Back! 👋</DialogTitle>
                <DialogDescription>Sign in to continue your journey with Salis AI</DialogDescription>
              </DialogHeader>
              <Tabs defaultValue="candidate" className="mt-4" onValueChange={(v) => setLoginType(v as "candidate" | "hr")}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="candidate" className="data-[state=active]:bg-[#121a6b] data-[state=active]:text-white">
                    Candidate
                  </TabsTrigger>
                  <TabsTrigger value="hr" className="data-[state=active]:bg-[#121a6b] data-[state=active]:text-white">
                    HR / Admin
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="candidate" className="space-y-4 mt-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="border-[#b7bad2] focus:border-[#121a6b]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="border-[#b7bad2] focus:border-[#121a6b]"
                    />
                  </div>
                  <Button onClick={handleLogin} className="w-full bg-[#121a6b] hover:bg-[#293079]">
                    Sign In as Candidate
                  </Button>
                </TabsContent>
                <TabsContent value="hr" className="space-y-4 mt-4">
                  <div className="space-y-2">
                    <Label htmlFor="hr-email">Email</Label>
                    <Input
                      id="hr-email"
                      type="email"
                      placeholder="hr@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="border-[#b7bad2] focus:border-[#121a6b]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="hr-password">Password</Label>
                    <Input
                      id="hr-password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="border-[#b7bad2] focus:border-[#121a6b]"
                    />
                  </div>
                  <Button onClick={handleLogin} className="w-full bg-[#121a6b] hover:bg-[#293079]">
                    Sign In as HR
                  </Button>
                </TabsContent>
              </Tabs>
            </DialogContent>
          </Dialog>

          <Dialog open={showSignup} onOpenChange={setShowSignup}>
            <DialogTrigger asChild>
              <Button className="bg-white text-[#121a6b] hover:bg-[#e7e8f0]">
                Get Started
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle className="text-[#121a6b]">Join Salis AI ✨</DialogTitle>
                <DialogDescription>Create your account and start your personalized journey</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="signup-name">Full Name</Label>
                  <Input
                    id="signup-name"
                    placeholder="John Doe"
                    value={signupName}
                    onChange={(e) => setSignupName(e.target.value)}
                    className="border-[#b7bad2] focus:border-[#121a6b]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-email">Email</Label>
                  <Input
                    id="signup-email"
                    type="email"
                    placeholder="your@email.com"
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                    className="border-[#b7bad2] focus:border-[#121a6b]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-password">Password</Label>
                  <Input
                    id="signup-password"
                    type="password"
                    placeholder="••••••••"
                    value={signupPassword}
                    onChange={(e) => setSignupPassword(e.target.value)}
                    className="border-[#b7bad2] focus:border-[#121a6b]"
                  />
                </div>
                <Button onClick={handleSignup} className="w-full bg-[#121a6b] hover:bg-[#293079]">
                  Create Account
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 container mx-auto px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-white/90">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              The World's First Human Integration Platform
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight">
              Your AI-Powered
              <span className="block bg-gradient-to-r from-[#a0a3c3] to-white bg-clip-text text-transparent">
                Career Journey
              </span>
              Starts Here
            </h1>

            <p className="text-xl text-[#cfd1e1] max-w-lg">
              Experience the future of hiring. From personalized job matching to seamless onboarding, 
              Salis AI transforms every step of your career journey into something magical. ✨
            </p>

            <div className="flex flex-wrap gap-4">
              <Button 
                onClick={() => setShowSignup(true)}
                className="bg-white text-[#121a6b] hover:bg-[#e7e8f0] text-lg px-8 py-6 rounded-full"
              >
                Start Your Journey
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2">
                  <path d="M5 12h14"/>
                  <path d="m12 5 7 7-7 7"/>
                </svg>
              </Button>
              <Button 
                variant="outline" 
                className="border-white/30 text-white hover:bg-white/10 text-lg px-8 py-6 rounded-full"
              >
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-8">
              <div>
                <div className="text-3xl font-bold text-white">98%</div>
                <div className="text-[#a0a3c3]">Candidate Satisfaction</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">3x</div>
                <div className="text-[#a0a3c3]">Faster Hiring</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">500+</div>
                <div className="text-[#a0a3c3]">Companies Trust Us</div>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Illustration */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-[#7075a6]/30 to-transparent rounded-3xl blur-2xl"></div>
            <img 
              src={IMAGES.hero} 
              alt="AI-powered hiring" 
              className="relative rounded-3xl shadow-2xl w-full"
            />
            
            {/* Floating Cards */}
            <div className="absolute -left-8 top-1/4 bg-white rounded-xl p-4 shadow-xl animate-bounce" style={{ animationDuration: "3s" }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-600">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                    <polyline points="22 4 12 14.01 9 11.01"/>
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-[#121a6b]">Interview Passed!</div>
                  <div className="text-sm text-[#7075a6]">Congratulations! 🎉</div>
                </div>
              </div>
            </div>

            <div className="absolute -right-4 bottom-1/4 bg-white rounded-xl p-4 shadow-xl animate-bounce" style={{ animationDuration: "4s", animationDelay: "1s" }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#e7e8f0] rounded-full flex items-center justify-center">
                  <span className="text-xl">🎯</span>
                </div>
                <div>
                  <div className="font-semibold text-[#121a6b]">92% Match</div>
                  <div className="text-sm text-[#7075a6]">Perfect fit found!</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Everything You Need, Nothing You Don't
            </h2>
            <p className="text-[#a0a3c3] text-lg max-w-2xl mx-auto">
              Our AI handles the complexity so you can focus on what matters - finding your dream job or the perfect candidate.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "🎯", title: "Smart Matching", desc: "AI analyzes your skills and preferences to find perfect job matches" },
              { icon: "🤖", title: "AI Interviews", desc: "Practice with our AI or complete real interviews at your convenience" },
              { icon: "📊", title: "Real-time Feedback", desc: "Get instant insights on your performance and areas to improve" },
              { icon: "🚀", title: "Seamless Onboarding", desc: "Your AI buddy guides you through every step of joining a new team" },
            ].map((feature, i) => (
              <Card key={i} className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{feature.icon}</div>
                  <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-[#a0a3c3]">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Testimonial */}
        <div className="mt-32 text-center">
          <Card className="bg-white/5 backdrop-blur-sm border-white/10 max-w-3xl mx-auto">
            <CardContent className="p-8">
              <div className="text-5xl mb-6">💬</div>
              <p className="text-xl text-white italic mb-6">
                "Salis AI completely transformed our hiring process. What used to take weeks now happens in days, 
                and our candidates love the personalized experience. It's like having a caring friend guide you through 
                every step of the journey."
              </p>
              <div className="flex items-center justify-center gap-4">
                <div className="w-12 h-12 bg-[#414788] rounded-full flex items-center justify-center text-white font-bold">
                  JD
                </div>
                <div className="text-left">
                  <div className="font-semibold text-white">Jennifer Davis</div>
                  <div className="text-[#a0a3c3]">VP of People, TechCorp</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 mt-20 py-8">
        <div className="container mx-auto px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img src={IMAGES.logo} alt="Salis AI" className="h-8 w-8" />
            <span className="text-white font-semibold">Salis AI</span>
          </div>
          <div className="text-[#a0a3c3] text-sm">
            © 2026 Salis AI. Making hiring human again. 💜
          </div>
          <div className="flex gap-6 text-[#a0a3c3]">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}