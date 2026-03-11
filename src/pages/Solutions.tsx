import { useState } from "react";
import Layout from "@/components/Layout";
import { Shield, Moon, Zap, Smile, HeartPulse, Leaf, Clock, Target, CheckCircle2, ArrowRight, Star, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import stressImg from "@/assets/solutions/stress-relief.jpg";
import sleepImg from "@/assets/solutions/better-sleep.jpg";
import energyImg from "@/assets/solutions/energy-boost.jpg";
import anxietyImg from "@/assets/solutions/anxiety-management.jpg";
import heartImg from "@/assets/solutions/heart-health.jpg";
import backImg from "@/assets/solutions/back-pain.jpg";

const solutions = [
  {
    icon: Shield,
    tab: "Stress",
    title: "Relieve Stress & Restore Calm",
    subtitle: "Activate your parasympathetic nervous system",
    desc: "Chronic stress floods your body with cortisol, leading to fatigue, inflammation, and mental fog. Yoga counteracts this by activating the parasympathetic nervous system — your body's natural 'rest and digest' mode. Through slow, deep breathing and gentle forward folds, you signal to your brain that it's safe to relax.",
    science: "Studies show that regular yoga practice reduces cortisol levels by up to 25% and decreases inflammatory markers associated with chronic stress.",
    poses: ["Child's Pose", "Savasana", "Seated Forward Bend", "Legs Up the Wall", "Reclined Butterfly"],
    routine: {
      duration: "20–30 minutes",
      frequency: "Daily, preferably evening",
      level: "All levels",
    },
    steps: [
      "Begin with 5 minutes of deep diaphragmatic breathing",
      "Move through gentle Cat-Cow stretches to release spinal tension",
      "Hold Child's Pose for 2–3 minutes, focusing on exhales",
      "Practice Seated Forward Bend with relaxed neck and shoulders",
      "End with 5–10 minutes of Savasana with guided body scan",
    ],
    benefits: ["Reduced cortisol levels", "Lower blood pressure", "Improved digestion", "Better emotional regulation"],
    image: stressImg,
  },
  {
    icon: Zap,
    tab: "Energy",
    title: "Boost Natural Energy",
    subtitle: "Invigorate your body without caffeine",
    desc: "Instead of reaching for another cup of coffee, energizing yoga sequences increase blood circulation, oxygenate your cells, and stimulate the adrenal glands naturally. Sun Salutations and dynamic Warrior flows build internal heat (tapas) that leaves you feeling alert, focused, and alive.",
    science: "Research published in the Journal of Physical Activity and Health found that 25 minutes of Hatha yoga significantly improved energy levels and cognitive function compared to aerobic exercise.",
    poses: ["Sun Salutation A & B", "Warrior I & II", "Chair Pose", "Camel Pose", "Upward Dog"],
    routine: {
      duration: "15–25 minutes",
      frequency: "Morning, 5–6 days/week",
      level: "Beginner to Intermediate",
    },
    steps: [
      "Start with 3 rounds of Kapalabhati (skull-shining breath)",
      "Flow through 5 rounds of Sun Salutation A",
      "Hold Warrior I and Warrior II for 5 breaths each side",
      "Add Chair Pose pulses for dynamic energy",
      "Close with 3 deep backbends (Camel or Upward Dog)",
    ],
    benefits: ["Increased circulation", "Mental alertness", "Improved metabolism", "Natural endorphin release"],
    image: energyImg,
  },
  {
    icon: Moon,
    tab: "Sleep",
    title: "Deep, Restorative Sleep",
    subtitle: "Prepare your body and mind for quality rest",
    desc: "Insomnia and poor sleep quality affect over 30% of adults. Evening yoga routines use restorative poses and slow breathing to downregulate the nervous system, reduce muscle tension, and quiet the racing mind. Yoga Nidra, or 'yogic sleep,' is a powerful guided meditation that induces deep relaxation equivalent to several hours of sleep.",
    science: "A Harvard Medical School study found that participants who practiced yoga daily for 8 weeks fell asleep 10 minutes faster, slept 30 minutes longer, and reported significantly better sleep quality.",
    poses: ["Legs Up the Wall", "Reclined Butterfly", "Supine Twist", "Forward Fold", "Yoga Nidra"],
    routine: {
      duration: "15–20 minutes",
      frequency: "Nightly, 30 min before bed",
      level: "All levels",
    },
    steps: [
      "Dim lights and put away screens 30 minutes before practice",
      "Start with gentle neck and shoulder rolls (2 minutes)",
      "Hold Legs Up the Wall for 5 minutes with slow breathing",
      "Move into Reclined Butterfly with hands on belly (3 minutes)",
      "Finish with 10 minutes of Yoga Nidra body scan meditation",
    ],
    benefits: ["Faster sleep onset", "Deeper REM cycles", "Reduced nighttime anxiety", "Morning freshness"],
    image: sleepImg,
  },
  {
    icon: Smile,
    tab: "Anxiety",
    title: "Manage Anxiety Naturally",
    subtitle: "Regain control through breath and movement",
    desc: "Anxiety triggers the fight-or-flight response, flooding the body with adrenaline. Yoga teaches you to consciously activate the relaxation response through pranayama (breathing techniques) and grounding poses. Regular practice rewires neural pathways, building resilience against anxiety triggers over time.",
    science: "A 2020 study in JAMA Psychiatry found that Kundalini yoga was as effective as cognitive behavioral therapy (CBT) for treating Generalized Anxiety Disorder, with benefits lasting well beyond the study period.",
    poses: ["Alternate Nostril Breathing", "Cat-Cow", "Tree Pose", "Standing Forward Fold", "Warrior III"],
    routine: {
      duration: "20–30 minutes",
      frequency: "Daily or as needed",
      level: "All levels",
    },
    steps: [
      "Begin with 5 minutes of Alternate Nostril Breathing (Nadi Shodhana)",
      "Ground yourself with 10 slow Cat-Cow sequences",
      "Practice Tree Pose for balance and focus (1 min each side)",
      "Release tension with Standing Forward Fold (hold 2 minutes)",
      "End with 5 minutes of seated meditation focusing on breath counting",
    ],
    benefits: ["Reduced panic frequency", "Improved emotional regulation", "Better focus", "Greater self-awareness"],
    image: anxietyImg,
  },
  {
    icon: HeartPulse,
    tab: "Heart Health",
    title: "Cardiovascular Wellness",
    subtitle: "Support your heart through therapeutic movement",
    desc: "Heart disease remains the leading cause of death globally. Yoga offers a gentle yet effective approach to cardiovascular health by lowering blood pressure, reducing cholesterol, and improving heart rate variability. Therapeutic poses improve circulation without putting excessive strain on the cardiovascular system.",
    science: "The European Journal of Preventive Cardiology reported that yoga reduced systolic blood pressure by an average of 5 mmHg and LDL cholesterol by 12 mg/dL in patients with coronary artery disease.",
    poses: ["Bridge Pose", "Mountain Pose", "Seated Twist", "Triangle Pose", "Cobra Pose"],
    routine: {
      duration: "30–40 minutes",
      frequency: "4–5 times per week",
      level: "Beginner to Intermediate",
    },
    steps: [
      "Warm up with 5 minutes of gentle walking in place",
      "Practice Mountain Pose with deep, rhythmic breathing (3 min)",
      "Flow through Triangle Pose and Extended Side Angle (both sides)",
      "Hold Bridge Pose for 5 breaths, repeat 3 times",
      "Cool down with Seated Twist and 5 minutes of pranayama",
    ],
    benefits: ["Lower blood pressure", "Improved circulation", "Reduced cholesterol", "Better heart rate variability"],
    image: heartImg,
  },
  {
    icon: Leaf,
    tab: "Back Pain",
    title: "Spine Relief & Posture Correction",
    subtitle: "Strengthen, stretch, and decompress your spine",
    desc: "80% of adults experience back pain at some point. Poor posture, prolonged sitting, and weak core muscles are common culprits. Yoga addresses all three by strengthening the muscles that support the spine, increasing flexibility in tight areas (hip flexors, hamstrings), and teaching body awareness for better postural habits.",
    science: "A study in the Annals of Internal Medicine found that yoga was as effective as physical therapy for chronic lower back pain, with participants reporting 48% reduction in pain after 12 weeks.",
    poses: ["Cat-Cow", "Cobra Pose", "Pigeon Pose", "Downward Dog", "Supine Twist"],
    routine: {
      duration: "25–35 minutes",
      frequency: "Daily, especially after sitting",
      level: "All levels (modify as needed)",
    },
    steps: [
      "Start with pelvic tilts lying on your back (2 minutes)",
      "Flow through 10 rounds of Cat-Cow to warm the spine",
      "Hold Cobra Pose for 3 breaths, building to 5 (repeat 3x)",
      "Practice Pigeon Pose for deep hip release (2 min each side)",
      "Finish with Supine Twist and gentle knee-to-chest stretches",
    ],
    benefits: ["Reduced chronic pain", "Improved posture", "Stronger core muscles", "Greater spinal mobility"],
    image: backImg,
  },
];

const Solutions = () => {
  const [active, setActive] = useState(0);
  const s = solutions[active];

  return (
    <Layout>
      {/* Hero */}
      <section className="py-16 gradient-warm">
        <div className="container mx-auto px-4 text-center">
          <p className="text-primary font-body text-sm tracking-widest uppercase mb-3">Holistic Wellness Programs</p>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
            Find Your <span className="text-primary italic">Solution</span>
          </h1>
          <p className="text-muted-foreground font-body max-w-2xl mx-auto">
            Evidence-based yoga programs designed by certified therapists to address life's most common challenges. Each solution includes detailed routines, recommended poses, and the science behind why it works.
          </p>
          <div className="flex justify-center gap-8 mt-8">
            <div className="text-center">
              <p className="text-2xl font-display font-bold text-primary">6</p>
              <p className="text-xs font-body text-muted-foreground">Programs</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-display font-bold text-primary">30+</p>
              <p className="text-xs font-body text-muted-foreground">Poses</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-display font-bold text-primary">95%</p>
              <p className="text-xs font-body text-muted-foreground">Success Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Category Pills */}
      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {solutions.map((sol, i) => (
              <button
                key={sol.tab}
                onClick={() => setActive(i)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-body text-sm transition-all ${
                  active === i
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                <sol.icon className="h-4 w-4" />
                {sol.tab}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {/* Hero Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto mb-16">
            <div className="order-2 lg:order-1">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                <s.icon className="h-6 w-6 text-primary" />
              </div>
              <h2 className="text-2xl md:text-4xl font-display font-bold text-foreground mb-2">
                {s.title}
              </h2>
              <p className="text-sm font-body text-secondary font-semibold mb-4">{s.subtitle}</p>
              <p className="text-muted-foreground font-body leading-relaxed mb-6">
                {s.desc}
              </p>
              {/* Quick Info Tags */}
              <div className="flex flex-wrap gap-3 mb-6">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-body font-semibold">
                  <Clock className="h-3.5 w-3.5" /> {s.routine.duration}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary/10 text-secondary text-xs font-body font-semibold">
                  <Target className="h-3.5 w-3.5" /> {s.routine.frequency}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent/10 text-accent text-xs font-body font-semibold">
                  <Star className="h-3.5 w-3.5" /> {s.routine.level}
                </span>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="rounded-2xl overflow-hidden shadow-elevated aspect-[4/5]">
                <img src={s.image} alt={s.title} className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          {/* Detail Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
            {/* Science Card */}
            <div className="bg-card rounded-xl p-6 shadow-card border border-border/50">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <Target className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-3">The Science</h3>
              <p className="text-sm text-muted-foreground font-body leading-relaxed">{s.science}</p>
            </div>

            {/* Step-by-Step Routine */}
            <div className="bg-card rounded-xl p-6 shadow-card border border-border/50">
              <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center mb-4">
                <CheckCircle2 className="h-5 w-5 text-secondary" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-3">Step-by-Step Routine</h3>
              <ol className="space-y-2">
                {s.steps.map((step, i) => (
                  <li key={i} className="flex gap-2 text-sm text-muted-foreground font-body">
                    <span className="text-primary font-semibold min-w-[1.25rem]">{i + 1}.</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            {/* Key Benefits */}
            <div className="bg-card rounded-xl p-6 shadow-card border border-border/50">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                <Star className="h-5 w-5 text-accent" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-3">Key Benefits</h3>
              <ul className="space-y-2">
                {s.benefits.map((b, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground font-body">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Recommended Poses */}
          <div className="max-w-6xl mx-auto mb-16">
            <h3 className="text-xl font-display font-bold text-foreground mb-6">Recommended Poses</h3>
            <div className="flex flex-wrap gap-3">
              {s.poses.map((pose) => (
                <Link
                  key={pose}
                  to="/poses"
                  className="px-4 py-2.5 rounded-xl bg-muted hover:bg-primary/10 text-foreground hover:text-primary font-body text-sm transition-all border border-border hover:border-primary/30"
                >
                  {pose}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 gradient-sage">
        <div className="container mx-auto px-4 text-center">
          <Users className="h-10 w-10 text-primary mx-auto mb-4" />
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-3">Start Your Wellness Journey Today</h2>
          <p className="text-muted-foreground font-body max-w-lg mx-auto mb-6">
            Join thousands who have transformed their health through our guided yoga programs. Your first class is free.
          </p>
          <Link to="/signup">
            <Button size="lg" className="font-body text-base">
              Get Started Free <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Solutions;
