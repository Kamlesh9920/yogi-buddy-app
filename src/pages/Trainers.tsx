import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import trainer1 from "@/assets/trainer-1.jpg";
import trainer2 from "@/assets/trainer-2.jpg";
import { Star, Award, Clock, X, GraduationCap, CalendarDays, BookOpen, CheckCircle, Calculator } from "lucide-react";

const BmiCalculator = () => {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState<number | null>(null);

  const calcBmi = (e: React.FormEvent) => {
    e.preventDefault();
    const h = parseFloat(height) / 100;
    const w = parseFloat(weight);
    if (h > 0 && w > 0) setBmi(Math.round((w / (h * h)) * 10) / 10);
  };

  const getCategory = (val: number) => {
    if (val < 18.5) return { label: "Underweight", color: "text-blue-600", tip: "Try strength-building poses like Warrior I & Chair Pose." };
    if (val < 25) return { label: "Normal", color: "text-primary", tip: "Great shape! Maintain with regular Vinyasa or Hatha sessions." };
    if (val < 30) return { label: "Overweight", color: "text-accent", tip: "Power Yoga & Sun Salutations can help with weight management." };
    return { label: "Obese", color: "text-destructive", tip: "Start gentle with Chair Yoga & Walking meditation, then progress gradually." };
  };

  return (
    <section className="py-16 bg-muted/50">
      <div className="container mx-auto px-4 max-w-lg">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <Calculator className="h-6 w-6 text-primary" />
          </div>
          <h2 className="text-2xl font-display font-bold text-foreground mb-2">BMI Calculator</h2>
          <p className="text-sm text-muted-foreground font-body">Check your BMI and get personalized yoga recommendations.</p>
        </div>
        <form onSubmit={calcBmi} className="bg-card rounded-xl p-6 shadow-card border border-border/50 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-body text-muted-foreground uppercase tracking-wider mb-1 block">Height (cm)</label>
              <Input type="number" placeholder="170" value={height} onChange={(e) => setHeight(e.target.value)} required className="font-body" />
            </div>
            <div>
              <label className="text-xs font-body text-muted-foreground uppercase tracking-wider mb-1 block">Weight (kg)</label>
              <Input type="number" placeholder="65" value={weight} onChange={(e) => setWeight(e.target.value)} required className="font-body" />
            </div>
          </div>
          <Button type="submit" className="w-full font-body">Calculate BMI</Button>
          {bmi !== null && (
            <div className="text-center pt-2 animate-fade-in">
              <p className="text-3xl font-display font-bold text-foreground">{bmi}</p>
              <p className={`text-sm font-body font-semibold ${getCategory(bmi).color}`}>{getCategory(bmi).label}</p>
              <p className="text-xs text-muted-foreground font-body mt-2 bg-muted/50 rounded-lg p-3">💡 {getCategory(bmi).tip}</p>
            </div>
          )}
        </form>
      </div>
    </section>
  );
};

interface Trainer {
  name: string;
  img: string;
  specialty: string;
  experience: string;
  rating: number;
  bio: string;
  certifications: string;
  qualifications: string[];
  education: string;
  sessions: { name: string; time: string; level: string }[];
}

const trainers: Trainer[] = [
  {
    name: "Sarah Mitchell", img: trainer1, specialty: "Hatha & Vinyasa", experience: "12 years", rating: 4.9,
    bio: "Sarah brings warmth and expertise to every class, specializing in flow-based practices for all levels.",
    certifications: "RYT-500, Yoga Alliance",
    education: "M.A. in Yoga Studies, Yoga Vidya Gurukul",
    qualifications: ["Registered Yoga Teacher 500-hour (RYT-500)", "Yoga Alliance Certified", "Prenatal Yoga Certification", "Mindfulness-Based Stress Reduction (MBSR)"],
    sessions: [
      { name: "Morning Vinyasa Flow", time: "Mon, Wed, Fri — 7:00 AM", level: "All Levels" },
      { name: "Gentle Hatha", time: "Tue, Thu — 9:00 AM", level: "Beginner" },
      { name: "Power Yoga", time: "Sat — 8:00 AM", level: "Intermediate" },
    ],
  },
  {
    name: "David Chen", img: trainer2, specialty: "Ashtanga & Power Yoga", experience: "8 years", rating: 4.8,
    bio: "David's dynamic teaching style blends tradition with modern fitness, creating energizing sessions.",
    certifications: "RYT-200, NASM-CPT",
    education: "B.Sc. Kinesiology, NASM Certified Personal Trainer",
    qualifications: ["Registered Yoga Teacher 200-hour (RYT-200)", "NASM Certified Personal Trainer", "Ashtanga Yoga Authorization Level 1", "Sports Nutrition Specialist"],
    sessions: [
      { name: "Ashtanga Primary Series", time: "Mon, Wed, Fri — 6:00 AM", level: "Advanced" },
      { name: "Core Power Yoga", time: "Tue, Thu — 6:30 PM", level: "Intermediate" },
      { name: "Weekend Warrior Flow", time: "Sun — 9:00 AM", level: "All Levels" },
    ],
  },
  {
    name: "Priya Sharma", img: trainer1, specialty: "Prenatal & Restorative", experience: "15 years", rating: 5.0,
    bio: "Priya is passionate about gentle, healing yoga practices for seniors and expecting mothers.",
    certifications: "E-RYT 500, RPYT",
    education: "Ph.D. in Yoga Therapy, SVYASA University",
    qualifications: ["Experienced Registered Yoga Teacher 500-hour (E-RYT 500)", "Registered Prenatal Yoga Teacher (RPYT)", "Yoga Therapy Certification (C-IAYT)", "Ayurvedic Wellness Counselor"],
    sessions: [
      { name: "Prenatal Gentle Yoga", time: "Mon, Wed — 10:00 AM", level: "Beginner" },
      { name: "Restorative Evening", time: "Tue, Thu — 7:00 PM", level: "All Levels" },
      { name: "Senior Wellness Yoga", time: "Fri — 10:00 AM", level: "Gentle" },
    ],
  },
  {
    name: "Marcus Johnson", img: trainer2, specialty: "Kids & Family Yoga", experience: "6 years", rating: 4.7,
    bio: "Marcus makes yoga fun and accessible for children through creative, play-based sessions.",
    certifications: "RYT-200, RCYT",
    education: "B.Ed. in Physical Education, RCYT Certification",
    qualifications: ["Registered Yoga Teacher 200-hour (RYT-200)", "Registered Children's Yoga Teacher (RCYT)", "Play Therapy Foundation Certificate", "First Aid & Child Safety Certified"],
    sessions: [
      { name: "Kids Yoga Adventure", time: "Mon, Wed — 4:00 PM", level: "Children" },
      { name: "Family Yoga Fun", time: "Sat — 10:00 AM", level: "All Levels" },
      { name: "Teen Mindfulness", time: "Fri — 4:30 PM", level: "Beginner" },
    ],
  },
];

const Trainers = () => {
  const [selected, setSelected] = useState<Trainer | null>(null);

  return (
    <Layout>
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <p className="text-primary font-body text-sm tracking-widest uppercase mb-3">Meet Our Team</p>
            <h1 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">Expert Trainers</h1>
            <p className="text-muted-foreground font-body max-w-xl mx-auto">Our certified instructors are dedicated to guiding you on your yoga journey. Click on a trainer to see their qualifications & sessions.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {trainers.map((t) => (
              <div
                key={t.name}
                onClick={() => setSelected(t)}
                className="bg-card rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-all border border-border/50 flex flex-col sm:flex-row cursor-pointer group"
              >
                <div className="w-full sm:w-48 h-48 sm:h-auto overflow-hidden">
                  <img src={t.img} alt={t.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 flex-1">
                  <h3 className="text-xl font-display font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">{t.name}</h3>
                  <p className="text-sm font-body text-primary font-medium mb-2">{t.specialty}</p>
                  <p className="text-sm text-muted-foreground font-body mb-3">{t.bio}</p>
                  <div className="flex flex-wrap gap-3 text-xs font-body text-muted-foreground">
                    <span className="flex items-center gap-1"><Star className="h-3.5 w-3.5 text-yoga-gold" /> {t.rating}</span>
                    <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {t.experience}</span>
                    <span className="flex items-center gap-1"><Award className="h-3.5 w-3.5" /> {t.certifications}</span>
                  </div>
                  <p className="text-xs font-body text-primary mt-3 font-medium">Click for qualifications & sessions →</p>
                </div>
              </div>
            ))}
           </div>
        </div>
      </section>

      {/* BMI Calculator */}
      <BmiCalculator />

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/60 backdrop-blur-sm animate-fade-in" onClick={() => setSelected(null)}>
          <div className="bg-background rounded-2xl shadow-elevated max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div className="relative">
              <img src={selected.img} alt={selected.name} className="w-full h-48 object-cover rounded-t-2xl" />
              <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
              <button onClick={() => setSelected(null)} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-background/80 flex items-center justify-center hover:bg-background transition-colors">
                <X className="h-4 w-4 text-foreground" />
              </button>
              <div className="absolute bottom-4 left-6">
                <h2 className="text-2xl font-display font-bold text-foreground">{selected.name}</h2>
                <p className="text-sm font-body text-primary font-medium">{selected.specialty}</p>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Quick stats */}
              <div className="flex flex-wrap gap-4 text-sm font-body">
                <span className="flex items-center gap-1.5 text-muted-foreground"><Star className="h-4 w-4 text-yoga-gold" /> {selected.rating} Rating</span>
                <span className="flex items-center gap-1.5 text-muted-foreground"><Clock className="h-4 w-4" /> {selected.experience}</span>
                <span className="flex items-center gap-1.5 text-muted-foreground"><GraduationCap className="h-4 w-4" /> {selected.education}</span>
              </div>

              <p className="text-sm text-muted-foreground font-body">{selected.bio}</p>

              {/* Qualifications */}
              <div>
                <h3 className="flex items-center gap-2 text-sm font-body text-muted-foreground uppercase tracking-wider mb-3">
                  <BookOpen className="h-4 w-4" /> Qualifications
                </h3>
                <ul className="space-y-2">
                  {selected.qualifications.map((q) => (
                    <li key={q} className="flex items-start gap-2.5 text-sm font-body text-foreground">
                      <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      {q}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Sessions */}
              <div>
                <h3 className="flex items-center gap-2 text-sm font-body text-muted-foreground uppercase tracking-wider mb-3">
                  <CalendarDays className="h-4 w-4" /> Upcoming Sessions
                </h3>
                <div className="space-y-3">
                  {selected.sessions.map((s) => (
                    <div key={s.name} className="flex items-center justify-between bg-muted/50 rounded-lg p-3 border border-border/50">
                      <div>
                        <p className="text-sm font-body font-semibold text-foreground">{s.name}</p>
                        <p className="text-xs font-body text-muted-foreground">{s.time}</p>
                      </div>
                      <span className="text-xs font-body bg-primary/10 text-primary px-2.5 py-1 rounded-full">{s.level}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <Link to="/dashboard" className="flex-1">
                  <Button className="w-full font-body">Book a Session</Button>
                </Link>
                <Button variant="outline" className="font-body" onClick={() => setSelected(null)}>Close</Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Trainers;
