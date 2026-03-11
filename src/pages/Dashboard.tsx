import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, Users, Plus, Trash2, BookOpen, TrendingUp, LogOut, GraduationCap, Heart, Star, CalendarDays } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
interface Session {
  id: string;
  title: string;
  date: string;
  time: string;
  duration: string;
  level: string;
  spots: number;
}

const initialSessions: Session[] = [
  { id: "1", title: "Morning Vinyasa Flow", date: "2026-03-10", time: "06:00 AM", duration: "60 min", level: "All Levels", spots: 15 },
  { id: "2", title: "Gentle Yoga for Seniors", date: "2026-03-10", time: "10:00 AM", duration: "45 min", level: "Beginner", spots: 10 },
  { id: "3", title: "Power Yoga", date: "2026-03-11", time: "05:30 PM", duration: "75 min", level: "Advanced", spots: 12 },
];

interface BookedSession {
  id: string;
  title: string;
  trainer: string;
  date: string;
  time: string;
  duration: string;
  level: string;
  status: "upcoming" | "completed";
}

const studentBookedSessions: BookedSession[] = [
  { id: "b1", title: "Morning Vinyasa Flow", trainer: "Sarah Mitchell", date: "2026-03-10", time: "06:00 AM", duration: "60 min", level: "All Levels", status: "upcoming" },
  { id: "b2", title: "Gentle Hatha", trainer: "Sarah Mitchell", date: "2026-03-08", time: "09:00 AM", duration: "45 min", level: "Beginner", status: "upcoming" },
  { id: "b3", title: "Ashtanga Primary Series", trainer: "David Chen", date: "2026-03-05", time: "06:00 AM", duration: "90 min", level: "Advanced", status: "completed" },
  { id: "b4", title: "Restorative Evening", trainer: "Priya Sharma", date: "2026-03-03", time: "07:00 PM", duration: "60 min", level: "All Levels", status: "completed" },
  { id: "b5", title: "Kids Yoga Adventure", trainer: "Marcus Johnson", date: "2026-03-01", time: "04:00 PM", duration: "45 min", level: "Children", status: "completed" },
];

const studentProgress = {
  totalClasses: 24,
  thisMonth: 8,
  streak: 5,
  favoriteStyle: "Vinyasa",
  hoursCompleted: 22,
  nextGoal: 30,
};

type DashboardTab = "trainer" | "student";

const Dashboard = () => {
  const { toast } = useToast();
  const { profile, signOut } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<DashboardTab>(profile?.role === "trainer" ? "trainer" : "student");
  const [sessions, setSessions] = useState<Session[]>(initialSessions);
  const [showAdd, setShowAdd] = useState(false);
  const [newSession, setNewSession] = useState({ title: "", date: "", time: "", duration: "60 min", level: "All Levels", spots: 15 });

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };
  const addSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSession.title || !newSession.date || !newSession.time) return;
    setSessions([...sessions, { ...newSession, id: Date.now().toString(), spots: Number(newSession.spots) }]);
    setNewSession({ title: "", date: "", time: "", duration: "60 min", level: "All Levels", spots: 15 });
    setShowAdd(false);
    toast({ title: "Session Added!", description: `"${newSession.title}" has been scheduled.` });
  };

  const removeSession = (id: string) => {
    setSessions(sessions.filter((s) => s.id !== id));
    toast({ title: "Session Removed", description: "The session has been deleted." });
  };

  return (
    <Layout>
      <section className="py-10">
        <div className="container mx-auto px-4">
          {/* Tab Switcher */}
          <div className="flex items-center gap-2 mb-8 bg-muted/50 rounded-full p-1 w-fit">
            <button
              onClick={() => setActiveTab("student")}
              className={`px-5 py-2.5 rounded-full font-body text-sm font-medium transition-all ${
                activeTab === "student"
                  ? "bg-primary text-primary-foreground shadow-soft"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <GraduationCap className="inline h-4 w-4 mr-1.5 -mt-0.5" />
              Student
            </button>
            <button
              onClick={() => setActiveTab("trainer")}
              className={`px-5 py-2.5 rounded-full font-body text-sm font-medium transition-all ${
                activeTab === "trainer"
                  ? "bg-primary text-primary-foreground shadow-soft"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <BookOpen className="inline h-4 w-4 mr-1.5 -mt-0.5" />
              Trainer
            </button>
          </div>

          {/* ==================== STUDENT DASHBOARD ==================== */}
          {activeTab === "student" && (
            <div className="animate-fade-in">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div>
                  <h1 className="text-2xl md:text-3xl font-display font-bold text-foreground">
                    {profile?.full_name ? `Welcome, ${profile.full_name}` : "My Yoga Journey"}
                  </h1>
                  <p className="text-sm text-muted-foreground font-body">Track your progress and upcoming sessions</p>
                </div>
                <div className="flex gap-2">
                  <Link to="/profile">
                    <Button variant="outline" size="sm" className="font-body">Edit Profile</Button>
                  </Link>
                  <Link to="/poses">
                    <Button size="sm" className="font-body">
                      <Plus className="mr-1.5 h-4 w-4" /> Browse Sessions
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Student Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {[
                  { icon: Calendar, label: "Total Classes", value: studentProgress.totalClasses.toString(), color: "text-primary" },
                  { icon: TrendingUp, label: "This Month", value: studentProgress.thisMonth.toString(), color: "text-secondary" },
                  { icon: Star, label: "Day Streak", value: `${studentProgress.streak} days`, color: "text-yoga-gold" },
                  { icon: Clock, label: "Hours Practiced", value: studentProgress.hoursCompleted.toString(), color: "text-primary" },
                ].map((s) => (
                  <div key={s.label} className="bg-card rounded-xl p-5 shadow-soft border border-border/50">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <s.icon className={`h-5 w-5 ${s.color}`} />
                      </div>
                      <div>
                        <p className="text-xl font-display font-bold text-foreground">{s.value}</p>
                        <p className="text-xs text-muted-foreground font-body">{s.label}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Progress Bar */}
              <div className="bg-card rounded-xl p-5 shadow-soft border border-border/50 mb-8">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-body font-medium text-foreground">Monthly Goal: {studentProgress.hoursCompleted}/{studentProgress.nextGoal} hours</span>
                  <span className="text-xs font-body text-primary font-semibold">{Math.round((studentProgress.hoursCompleted / studentProgress.nextGoal) * 100)}%</span>
                </div>
                <div className="w-full h-3 rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-500"
                    style={{ width: `${(studentProgress.hoursCompleted / studentProgress.nextGoal) * 100}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground font-body mt-2">
                  <Heart className="inline h-3 w-3 mr-1 text-primary" />
                  Favorite style: {studentProgress.favoriteStyle}
                </p>
              </div>

              {/* Upcoming Sessions */}
              <div className="mb-8">
                <h2 className="text-lg font-display font-semibold text-foreground mb-4 flex items-center gap-2">
                  <CalendarDays className="h-5 w-5 text-primary" /> Upcoming Sessions
                </h2>
                <div className="space-y-3">
                  {studentBookedSessions.filter(s => s.status === "upcoming").map((s) => (
                    <div key={s.id} className="bg-card rounded-xl p-5 shadow-soft border border-border/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div className="flex-1">
                        <h3 className="font-display font-semibold text-foreground">{s.title}</h3>
                        <p className="text-xs font-body text-primary font-medium mt-0.5">with {s.trainer}</p>
                        <div className="flex flex-wrap gap-3 mt-1.5 text-xs font-body text-muted-foreground">
                          <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {s.date}</span>
                          <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {s.time} · {s.duration}</span>
                        </div>
                      </div>
                      <Badge className="font-body text-xs bg-primary/10 text-primary border-0">{s.level}</Badge>
                    </div>
                  ))}
                </div>
              </div>

              {/* Completed Sessions */}
              <div>
                <h2 className="text-lg font-display font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Star className="h-5 w-5 text-yoga-gold" /> Completed Sessions
                </h2>
                <div className="space-y-3">
                  {studentBookedSessions.filter(s => s.status === "completed").map((s) => (
                    <div key={s.id} className="bg-card rounded-xl p-5 shadow-soft border border-border/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 opacity-80">
                      <div className="flex-1">
                        <h3 className="font-display font-semibold text-foreground">{s.title}</h3>
                        <p className="text-xs font-body text-muted-foreground mt-0.5">with {s.trainer}</p>
                        <div className="flex flex-wrap gap-3 mt-1.5 text-xs font-body text-muted-foreground">
                          <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {s.date}</span>
                          <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {s.time} · {s.duration}</span>
                        </div>
                      </div>
                      <Badge variant="secondary" className="font-body text-xs">Completed ✓</Badge>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ==================== TRAINER DASHBOARD ==================== */}
          {activeTab === "trainer" && (
            <div className="animate-fade-in">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div>
                  <h1 className="text-2xl md:text-3xl font-display font-bold text-foreground">
                    {profile?.full_name ? `Welcome, ${profile.full_name}` : "Trainer Dashboard"}
                  </h1>
                  <p className="text-sm text-muted-foreground font-body">Manage your sessions and track progress</p>
                </div>
                <div className="flex gap-2">
                  <Link to="/profile">
                    <Button variant="outline" size="sm" className="font-body">Edit Profile</Button>
                  </Link>
                  <Button onClick={() => setShowAdd(!showAdd)} className="font-body" size="sm">
                    <Plus className="mr-1.5 h-4 w-4" /> Add Session
                  </Button>
                  <Link to="/">
                    <Button variant="outline" size="sm" className="font-body" onClick={handleSignOut}>
                      <LogOut className="mr-1.5 h-4 w-4" /> Sign Out
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {[
                  { icon: Calendar, label: "Total Sessions", value: sessions.length.toString(), color: "text-primary" },
                  { icon: Users, label: "Total Spots", value: sessions.reduce((a, s) => a + s.spots, 0).toString(), color: "text-secondary" },
                  { icon: BookOpen, label: "This Week", value: "3", color: "text-accent" },
                  { icon: TrendingUp, label: "Students Trained", value: "142", color: "text-primary" },
                ].map((s) => (
                  <div key={s.label} className="bg-card rounded-xl p-5 shadow-soft border border-border/50">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <s.icon className={`h-5 w-5 ${s.color}`} />
                      </div>
                      <div>
                        <p className="text-2xl font-display font-bold text-foreground">{s.value}</p>
                        <p className="text-xs text-muted-foreground font-body">{s.label}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add Session Form */}
              {showAdd && (
                <div className="bg-card rounded-xl p-6 shadow-card border border-border/50 mb-8 animate-fade-in">
                  <h2 className="text-lg font-display font-semibold text-foreground mb-4">Schedule New Session</h2>
                  <form onSubmit={addSession} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <Input placeholder="Session Title" value={newSession.title} onChange={(e) => setNewSession({ ...newSession, title: e.target.value })} required className="font-body" />
                    <Input type="date" value={newSession.date} onChange={(e) => setNewSession({ ...newSession, date: e.target.value })} required className="font-body" />
                    <Input type="time" value={newSession.time} onChange={(e) => setNewSession({ ...newSession, time: e.target.value })} required className="font-body" />
                    <select
                      value={newSession.duration}
                      onChange={(e) => setNewSession({ ...newSession, duration: e.target.value })}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm font-body ring-offset-background"
                    >
                      <option>30 min</option>
                      <option>45 min</option>
                      <option>60 min</option>
                      <option>75 min</option>
                      <option>90 min</option>
                    </select>
                    <select
                      value={newSession.level}
                      onChange={(e) => setNewSession({ ...newSession, level: e.target.value })}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm font-body ring-offset-background"
                    >
                      <option>Beginner</option>
                      <option>Intermediate</option>
                      <option>Advanced</option>
                      <option>All Levels</option>
                    </select>
                    <Input type="number" min={1} max={50} placeholder="Spots" value={newSession.spots} onChange={(e) => setNewSession({ ...newSession, spots: Number(e.target.value) })} className="font-body" />
                    <div className="sm:col-span-2 lg:col-span-3 flex gap-2">
                      <Button type="submit" className="font-body">Save Session</Button>
                      <Button type="button" variant="outline" onClick={() => setShowAdd(false)} className="font-body">Cancel</Button>
                    </div>
                  </form>
                </div>
              )}

              {/* Sessions List */}
              <div>
                <h2 className="text-lg font-display font-semibold text-foreground mb-4">Upcoming Sessions</h2>
                <div className="space-y-3">
                  {sessions.map((s) => (
                    <div key={s.id} className="bg-card rounded-xl p-5 shadow-soft border border-border/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div className="flex-1">
                        <h3 className="font-display font-semibold text-foreground">{s.title}</h3>
                        <div className="flex flex-wrap gap-3 mt-1.5 text-xs font-body text-muted-foreground">
                          <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {s.date}</span>
                          <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {s.time} · {s.duration}</span>
                          <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" /> {s.spots} spots</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="font-body text-xs">{s.level}</Badge>
                        <Button variant="ghost" size="sm" onClick={() => removeSession(s.id)} className="text-destructive hover:text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                  {sessions.length === 0 && (
                    <div className="text-center py-12 text-muted-foreground font-body">
                      No sessions scheduled. Click "Add Session" to get started.
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Dashboard;
