import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { IMAGES, mockJobs, mockCandidates, rejectedCandidates, offerLetterTemplate } from "@/data/mockData";

export default function HRPlatform() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [showCandidateDetail, setShowCandidateDetail] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState<typeof mockCandidates[0] | null>(null);
  const [showOfferLetter, setShowOfferLetter] = useState(false);
  const [offerSent, setOfferSent] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const openCandidateDetail = (candidate: typeof mockCandidates[0]) => {
    setSelectedCandidate(candidate);
    setShowCandidateDetail(true);
  };

  const approveCandidate = () => {
    setShowCandidateDetail(false);
    setShowOfferLetter(true);
  };

  const sendOffer = () => {
    setOfferSent(true);
    setTimeout(() => {
      setShowOfferLetter(false);
      setOfferSent(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fc] flex">
      {/* Sidebar */}
      <div className="w-72 bg-white border-r border-[#e7e8f0] flex flex-col">
        <div className="p-4 border-b border-[#e7e8f0]">
          <div className="flex items-center gap-3">
            <img src={IMAGES.logo} alt="Salis AI" className="h-10 w-10" />
            <div>
              <span className="text-xl font-bold text-[#121a6b]">Salis AI</span>
              <p className="text-xs text-[#7075a6]">HR Portal</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {[
            { id: "dashboard", icon: "📊", label: "Dashboard" },
            { id: "positions", icon: "💼", label: "Open Positions", badge: mockJobs.length },
            { id: "candidates", icon: "👥", label: "Top Candidates" },
            { id: "rejected", icon: "❌", label: "Rejected Candidates" },
            { id: "interviews", icon: "📅", label: "Scheduled Interviews" },
            { id: "offers", icon: "📄", label: "Offer Letters" },
            { id: "analytics", icon: "📈", label: "Analytics" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 p-3 rounded-lg text-sm transition-colors ${
                activeTab === item.id ? "bg-[#121a6b] text-white" : "hover:bg-[#e7e8f0] text-[#595e97]"
              }`}
            >
              <span>{item.icon}</span>
              <span className="flex-1 text-left">{item.label}</span>
              {item.badge && (
                <Badge className={activeTab === item.id ? "bg-white/20 text-white" : "bg-[#e7e8f0] text-[#595e97]"}>{item.badge}</Badge>
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-[#e7e8f0]">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-[#414788] rounded-full flex items-center justify-center text-white font-bold">HR</div>
            <div className="flex-1">
              <div className="font-medium text-[#121a6b]">HR Manager</div>
              <div className="text-xs text-[#7075a6]">hr@salis.ai</div>
            </div>
          </div>
          <Button variant="outline" onClick={handleLogout} className="w-full border-[#b7bad2] text-[#595e97]">Logout</Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <header className="bg-white border-b border-[#e7e8f0] p-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-[#121a6b]">
                {activeTab === "dashboard" ? "HR Dashboard" : activeTab === "positions" ? "Open Positions" : activeTab === "candidates" ? "Top Candidates" : activeTab === "rejected" ? "Rejected Candidates" : activeTab === "interviews" ? "Scheduled Interviews" : activeTab === "offers" ? "Offer Letters" : "Analytics"}
              </h1>
              <p className="text-[#7075a6]">AI-powered hiring insights at your fingertips</p>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-6">
          {activeTab === "dashboard" && (
            <div className="space-y-6">
              <div className="grid grid-cols-4 gap-4">
                {[
                  { label: "Open Positions", value: mockJobs.length, icon: "💼", color: "bg-blue-50", change: "+2 this week" },
                  { label: "Total Applicants", value: "156", icon: "👥", color: "bg-purple-50", change: "+23 today" },
                  { label: "Interviews Today", value: "8", icon: "📅", color: "bg-green-50", change: "3 pending" },
                  { label: "Offers Sent", value: "12", icon: "📄", color: "bg-yellow-50", change: "5 accepted" },
                ].map((stat, i) => (
                  <Card key={i} className={`${stat.color} border-none`}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-[#7075a6]">{stat.label}</p>
                          <p className="text-2xl font-bold text-[#121a6b]">{stat.value}</p>
                          <p className="text-xs text-[#888cb5]">{stat.change}</p>
                        </div>
                        <span className="text-3xl">{stat.icon}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-[#121a6b]">AI Recommendations 🤖</CardTitle>
                    <CardDescription>Top candidates ready for your review</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {mockCandidates.slice(0, 3).map((candidate) => (
                        <div key={candidate.id} onClick={() => openCandidateDetail(candidate)} className="flex items-center gap-3 p-3 bg-[#f8f9fc] rounded-lg cursor-pointer hover:bg-[#e7e8f0] transition-colors">
                          <div className="w-10 h-10 bg-[#121a6b] rounded-full flex items-center justify-center text-white font-bold">{candidate.name.charAt(0)}</div>
                          <div className="flex-1">
                            <p className="font-medium text-[#121a6b]">{candidate.name}</p>
                            <p className="text-sm text-[#7075a6]">Senior Software Engineer</p>
                          </div>
                          <Badge className="bg-green-100 text-green-700">#{candidate.aiRanking}</Badge>
                        </div>
                      ))}
                    </div>
                    <Button onClick={() => setActiveTab("candidates")} variant="outline" className="w-full mt-4 border-[#b7bad2]">View All Candidates</Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-[#121a6b]">Hiring Pipeline 📊</CardTitle>
                    <CardDescription>Current status across all positions</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { stage: "Applications", count: 156, percent: 100 },
                        { stage: "Assessment", count: 89, percent: 57 },
                        { stage: "AI Interview", count: 45, percent: 29 },
                        { stage: "HR Interview", count: 23, percent: 15 },
                        { stage: "Offer Stage", count: 12, percent: 8 },
                      ].map((stage) => (
                        <div key={stage.stage} className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span className="text-[#595e97]">{stage.stage}</span>
                            <span className="font-medium text-[#121a6b]">{stage.count}</span>
                          </div>
                          <Progress value={stage.percent} className="h-2" />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {activeTab === "positions" && (
            <div className="space-y-4">
              {mockJobs.map((job) => (
                <Card key={job.id} className="cursor-pointer transition-all hover:shadow-md">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold text-[#121a6b]">{job.title}</h3>
                          <Badge className="bg-[#e7e8f0] text-[#595e97]">{job.type}</Badge>
                        </div>
                        <p className="text-[#7075a6]">{job.department} • {job.location}</p>
                        <div className="flex items-center gap-4 mt-3 text-sm">
                          <span className="text-[#595e97]">👥 {job.applicants} applicants</span>
                          <span className="text-[#595e97]">📅 Posted {job.postedDate}</span>
                          <span className="text-[#595e97]">💰 {job.salary}</span>
                        </div>
                      </div>
                      <Button onClick={() => setActiveTab("candidates")} className="bg-[#121a6b] hover:bg-[#293079]">View Candidates</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {activeTab === "candidates" && (
            <Card>
              <CardHeader>
                <CardTitle className="text-[#121a6b]">Top 5 Candidates for Senior Software Engineer 🏆</CardTitle>
                <CardDescription>AI-ranked based on skills, assessment scores, and interview performance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockCandidates.map((candidate) => (
                    <div key={candidate.id} onClick={() => openCandidateDetail(candidate)} className="flex items-center gap-4 p-4 bg-[#f8f9fc] rounded-xl cursor-pointer hover:bg-[#e7e8f0] transition-colors">
                      <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-[#121a6b] to-[#414788] rounded-full text-white font-bold text-lg">#{candidate.aiRanking}</div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold text-[#121a6b]">{candidate.name}</h4>
                          <Badge className="bg-green-100 text-green-700">Assessment: {candidate.applications[0]?.assessmentScore}%</Badge>
                          <Badge className="bg-purple-100 text-purple-700">Interview: {candidate.applications[0]?.aiInterviewScore}%</Badge>
                        </div>
                        <p className="text-sm text-[#7075a6]">{candidate.experience}</p>
                        <div className="flex gap-2 mt-2">
                          {candidate.skills.slice(0, 4).map((skill) => (<Badge key={skill} variant="outline" className="text-xs border-[#b7bad2]">{skill}</Badge>))}
                        </div>
                      </div>
                      <div className="text-right max-w-xs"><p className="text-sm text-[#7075a6]">{candidate.aiReasoning}</p></div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === "rejected" && (
            <Card>
              <CardHeader>
                <CardTitle className="text-[#121a6b]">Candidates Not Moving Forward ❌</CardTitle>
                <CardDescription>AI analysis and recommendations for rejection decisions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {rejectedCandidates.map((candidate) => (
                    <div key={candidate.id} className="p-4 bg-red-50 rounded-xl border border-red-100">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-red-200 rounded-full flex items-center justify-center text-red-700 font-bold">{candidate.name.charAt(0)}</div>
                          <div>
                            <h4 className="font-semibold text-[#121a6b]">{candidate.name}</h4>
                            <p className="text-sm text-[#7075a6]">{candidate.experience}</p>
                            <div className="flex gap-2 mt-2">
                              <Badge className="bg-red-100 text-red-700">Assessment: {candidate.applications[0]?.assessmentScore}%</Badge>
                              <Badge className="bg-red-100 text-red-700">Interview: {candidate.applications[0]?.aiInterviewScore}%</Badge>
                            </div>
                          </div>
                        </div>
                        <Button variant="outline" className="border-red-300 text-red-700 hover:bg-red-100">Approve Rejection</Button>
                      </div>
                      <div className="mt-4 p-3 bg-white rounded-lg">
                        <p className="text-sm font-medium text-[#121a6b] mb-2">AI Reasoning:</p>
                        <p className="text-sm text-[#7075a6]">{candidate.aiReasoning}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === "interviews" && (
            <Card>
              <CardHeader>
                <CardTitle className="text-[#121a6b]">Upcoming HR Interviews 📅</CardTitle>
                <CardDescription>Candidates who passed AI screening</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockCandidates.slice(0, 3).map((candidate, i) => (
                    <div key={candidate.id} className="flex items-center justify-between p-4 bg-[#f8f9fc] rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-[#121a6b] rounded-full flex items-center justify-center text-white font-bold">{candidate.name.charAt(0)}</div>
                        <div>
                          <h4 className="font-medium text-[#121a6b]">{candidate.name}</h4>
                          <p className="text-sm text-[#7075a6]">Senior Software Engineer</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-[#121a6b]">Feb {5 + i}, 2026</p>
                        <p className="text-sm text-[#7075a6]">{10 + i}:00 AM PST</p>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" className="border-[#b7bad2]">Reschedule</Button>
                        <Button className="bg-[#121a6b] hover:bg-[#293079]">Join Call</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === "offers" && (
            <Card>
              <CardHeader>
                <CardTitle className="text-[#121a6b]">Pending Offer Letters 📄</CardTitle>
                <CardDescription>Review and send offers to successful candidates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockCandidates.slice(0, 2).map((candidate) => (
                    <div key={candidate.id} className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-100">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white font-bold">{candidate.name.charAt(0)}</div>
                        <div>
                          <h4 className="font-medium text-[#121a6b]">{candidate.name}</h4>
                          <p className="text-sm text-green-600">Ready for offer • Senior Software Engineer</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" className="border-green-300 text-green-700">Preview</Button>
                        <Button onClick={() => { setSelectedCandidate(candidate); setShowOfferLetter(true); }} className="bg-green-600 hover:bg-green-700">Send Offer</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === "analytics" && (
            <div className="grid grid-cols-3 gap-4">
              <Card>
                <CardHeader><CardTitle className="text-[#121a6b]">Time to Hire</CardTitle></CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold text-[#121a6b]">12 days</div>
                  <p className="text-sm text-green-600">↓ 3 days faster than average</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle className="text-[#121a6b]">Offer Acceptance</CardTitle></CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold text-[#121a6b]">87%</div>
                  <p className="text-sm text-green-600">↑ 12% improvement</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle className="text-[#121a6b]">Candidate NPS</CardTitle></CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold text-[#121a6b]">72</div>
                  <p className="text-sm text-green-600">Excellent satisfaction</p>
                </CardContent>
              </Card>
            </div>
          )}
        </main>
      </div>

      {/* Candidate Detail Dialog */}
      <Dialog open={showCandidateDetail} onOpenChange={setShowCandidateDetail}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-[#121a6b]">Candidate Profile</DialogTitle>
            <DialogDescription>AI-powered candidate analysis</DialogDescription>
          </DialogHeader>
          {selectedCandidate && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-[#121a6b] rounded-full flex items-center justify-center text-white text-2xl font-bold">{selectedCandidate.name.charAt(0)}</div>
                <div>
                  <h3 className="text-xl font-semibold text-[#121a6b]">{selectedCandidate.name}</h3>
                  <p className="text-[#7075a6]">{selectedCandidate.email}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Card className="bg-[#f8f9fc]">
                  <CardContent className="p-4">
                    <p className="text-sm text-[#7075a6] mb-1">Assessment Score</p>
                    <p className="text-2xl font-bold text-[#121a6b]">{selectedCandidate.applications[0]?.assessmentScore}%</p>
                  </CardContent>
                </Card>
                <Card className="bg-[#f8f9fc]">
                  <CardContent className="p-4">
                    <p className="text-sm text-[#7075a6] mb-1">AI Interview Score</p>
                    <p className="text-2xl font-bold text-[#121a6b]">{selectedCandidate.applications[0]?.aiInterviewScore}%</p>
                  </CardContent>
                </Card>
              </div>
              <div>
                <p className="text-sm font-medium text-[#121a6b] mb-2">Experience</p>
                <p className="text-[#7075a6]">{selectedCandidate.experience}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-[#121a6b] mb-2">AI Interview Feedback</p>
                <p className="text-[#7075a6]">{selectedCandidate.applications[0]?.aiInterviewFeedback}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-[#121a6b] mb-2">Skills</p>
                <div className="flex flex-wrap gap-2">
                  {selectedCandidate.skills.map((skill) => (<Badge key={skill} className="bg-[#e7e8f0] text-[#595e97]">{skill}</Badge>))}
                </div>
              </div>
              <div className="flex gap-2 pt-4">
                <Button variant="outline" onClick={() => setShowCandidateDetail(false)} className="flex-1 border-red-300 text-red-700">Reject</Button>
                <Button onClick={approveCandidate} className="flex-1 bg-[#121a6b] hover:bg-[#293079]">Approve & Send Offer</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Offer Letter Dialog */}
      <Dialog open={showOfferLetter} onOpenChange={setShowOfferLetter}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-[#121a6b]">Offer Letter Preview 📄</DialogTitle>
            <DialogDescription>Review before sending to {selectedCandidate?.name}</DialogDescription>
          </DialogHeader>
          {!offerSent ? (
            <div className="space-y-4">
              <ScrollArea className="h-[400px] border rounded-lg p-4">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 mb-6">
                    <img src={IMAGES.logo} alt="Salis AI" className="h-12 w-12" />
                    <span className="text-2xl font-bold text-[#121a6b]">Salis AI</span>
                  </div>
                  <p className="text-[#595e97]">Dear {selectedCandidate?.name},</p>
                  <p className="text-[#595e97]">We are thrilled to offer you the position of <strong>{offerLetterTemplate.position}</strong> at {offerLetterTemplate.companyName}!</p>
                  <div className="bg-[#f8f9fc] p-4 rounded-lg space-y-2">
                    <p><strong>Position:</strong> {offerLetterTemplate.position}</p>
                    <p><strong>Department:</strong> {offerLetterTemplate.department}</p>
                    <p><strong>Start Date:</strong> {offerLetterTemplate.startDate}</p>
                    <p><strong>Base Salary:</strong> {offerLetterTemplate.salary}</p>
                    <p><strong>Bonus:</strong> {offerLetterTemplate.bonus}</p>
                    <p><strong>Equity:</strong> {offerLetterTemplate.equity}</p>
                  </div>
                  <div>
                    <p className="font-medium text-[#121a6b] mb-2">Benefits Include:</p>
                    <ul className="list-disc list-inside text-[#595e97] space-y-1">
                      {offerLetterTemplate.benefits.map((benefit, i) => (<li key={i}>{benefit}</li>))}
                    </ul>
                  </div>
                  <p className="text-[#595e97]">Best regards,<br /><strong>The Salis AI Team</strong></p>
                </div>
              </ScrollArea>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setShowOfferLetter(false)} className="flex-1 border-[#b7bad2]">Edit</Button>
                <Button onClick={sendOffer} className="flex-1 bg-green-600 hover:bg-green-700">Send Offer Letter</Button>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="text-6xl mb-4">✉️</div>
              <h3 className="text-2xl font-bold text-green-600 mb-2">Offer Sent!</h3>
              <p className="text-[#7075a6]">The offer letter has been sent to {selectedCandidate?.name}</p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}