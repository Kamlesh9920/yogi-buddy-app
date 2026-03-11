import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Heart, Brain, Sparkles, Users, Clock, Award, Shield, Moon, HeartPulse, Leaf, Frown, Scale, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import heroImg from "@/assets/hero-yoga.jpg";
import stressImg from "@/assets/solutions/stress-relief.jpg";
import sleepImg from "@/assets/solutions/better-sleep.jpg";
import energyImg from "@/assets/solutions/energy-boost.jpg";
import anxietyImg from "@/assets/solutions/anxiety-management.jpg";
import heartImg from "@/assets/solutions/heart-health.jpg";
import backImg from "@/assets/solutions/back-pain.jpg";

const benefits = [
  { icon: Heart, title: "Physical Health", desc: "Improve flexibility, strength, and balance through regular practice." },
  { icon: Brain, title: "Mental Clarity", desc: "Reduce stress, enhance focus, and find inner peace with mindfulness." },
  { icon: Sparkles, title: "Spiritual Growth", desc: "Connect with your deeper self and discover lasting serenity." },
];

const stats = [
  { icon: Users, value: "5,000+", label: "Active Members" },
  { icon: Clock, value: "200+", label: "Classes Weekly" },
  { icon: Award, value: "50+", label: "Certified Trainers" },
];

const solutionCards = [
  { icon: Shield, label: "Stress", image: stressImg, desc: "Calm your nervous system" },
  { icon: Brain, label: "Mental Health", image: anxietyImg, desc: "Mindful movement & breathwork" },
  { icon: Scale, label: "Weight Loss", image: energyImg, desc: "Dynamic flow sequences" },
  { icon: Frown, label: "Depression", image: sleepImg, desc: "Uplift your mood naturally" },
  { icon: Moon, label: "Sleep", image: sleepImg, desc: "Deep, restorative rest" },
  { icon: HeartPulse, label: "Heart Health", image: heartImg, desc: "Cardiovascular wellness" },
  { icon: Sparkles, label: "Wellness", image: stressImg, desc: "Holistic well-being" },
  { icon: Leaf, label: "Back Pain", image: backImg, desc: "Spine relief & posture" },
];

const testimonials = [
  { quote: "The best part is, I'm able to achieve more in a short time and do things which I always wanted to do. I can focus on my work and my relationships have improved.", name: "Aman K Lohia, 35", role: "Software Professional" },
  { quote: "Yoga changed my life completely. The stress I carried for years melted away within weeks of regular practice. I sleep better and feel more energetic.", name: "Priya Menon, 42", role: "School Teacher" },
  { quote: "As a senior citizen, I was skeptical about starting yoga. But the gentle sessions have improved my mobility and reduced my joint pain significantly.", name: "Rajesh Gupta, 67", role: "Retired Engineer" },
  { quote: "My kids love the yoga sessions! It's made them calmer, more focused in school, and they actually look forward to practicing every morning.", name: "Sneha Patel, 38", role: "Homemaker" },
];

const programFaqs = [
  { q: "Isn't yoga for people above 60 years?", a: "Absolutely not! Yoga is for everyone — children, teens, adults, and seniors. We have programs designed for every age group." },
  { q: "I'm not flexible enough", a: "Flexibility is a result of yoga, not a prerequisite. You start where you are and gradually improve with consistent practice." },
  { q: "I am busy now", a: "Even 15 minutes a day can make a difference. Our programs are designed to fit into the busiest schedules." },
  { q: "Who created these programs?", a: "Our programs are designed by certified yoga therapists with 10+ years of experience and backed by modern wellness research." },
  { q: "How soon will I start seeing results?", a: "Most students report feeling calmer and more energetic within the first week. Physical changes become visible within 3–4 weeks." },
  { q: "Why do you charge fees?", a: "Fees help us maintain quality instruction, provide trained teachers, and keep our centers running to serve the community." },
];

const Index = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
  <Layout>
    {/* Hero */}
    <section className="relative min-h-[90vh] flex items-center">
      <div className="absolute inset-0">
        <img src={heroImg} alt="Yoga practice in serene studio" className="w-full h-full object-cover" />
        <div className="absolute inset-0 gradient-hero" />
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl">
          <p className="text-primary-foreground/80 font-body text-sm tracking-widest uppercase mb-4 animate-fade-in">Welcome to YogaFlow</p>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-primary-foreground leading-tight mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Find Your Inner <span className="text-yoga-gold">Balance</span>
          </h1>
          <p className="text-lg text-primary-foreground/90 font-body mb-8 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Transform your mind, body, and spirit through the ancient art of yoga. Join thousands on their journey to wellness.
          </p>
          <div className="flex flex-wrap gap-4 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <Link to="/poses">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-body text-base">
                Explore Poses <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link to="/about">
              <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-body text-base">
                About Yoga
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>

    {/* Stats */}
    <section className="py-12 gradient-warm">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="flex items-center gap-4 justify-center">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                <s.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-display font-bold text-foreground">{s.value}</p>
                <p className="text-sm font-body text-muted-foreground">{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Benefits */}
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">Why Practice Yoga?</h2>
          <p className="text-muted-foreground font-body max-w-xl mx-auto">Yoga is more than exercise — it's a holistic practice that nurtures every aspect of your being.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((b) => (
            <div key={b.title} className="bg-card rounded-xl p-8 shadow-card hover:shadow-elevated transition-shadow text-center group">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                <b.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-display font-semibold text-foreground mb-3">{b.title}</h3>
              <p className="text-muted-foreground font-body text-sm">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Solutions - Image Cards with Icons */}
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <p className="text-primary font-body text-sm tracking-widest uppercase mb-3">Find a solution for</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">Yoga for Every Need</h2>
          <p className="text-muted-foreground font-body max-w-xl mx-auto">Holistic approaches for life's challenges, powered by the ancient wisdom of yoga.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {solutionCards.map((s) => (
            <Link
              key={s.label}
              to="/solutions"
              className="group relative rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-all aspect-[3/4]"
            >
              <img src={s.image} alt={s.label} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="w-10 h-10 rounded-full bg-background/20 backdrop-blur-sm flex items-center justify-center mb-2 border border-background/30">
                  <s.icon className="h-5 w-5 text-background" />
                </div>
                <h3 className="font-display font-semibold text-background text-sm md:text-base">{s.label}</h3>
                <p className="text-xs text-background/70 font-body hidden md:block">{s.desc}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/solutions">
            <Button variant="outline" size="lg" className="font-body">
              View All Solutions <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <Quote className="h-10 w-10 text-yoga-gold mx-auto mb-6" />
          <p className="text-lg md:text-xl font-display italic text-foreground leading-relaxed mb-8 min-h-[80px]">
            "{testimonials[activeTestimonial].quote}"
          </p>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-display font-bold text-lg">
              {testimonials[activeTestimonial].name.charAt(0)}
            </div>
            <div className="text-left">
              <p className="font-display font-semibold text-foreground text-sm">{testimonials[activeTestimonial].name}</p>
              <p className="text-xs font-body text-muted-foreground">{testimonials[activeTestimonial].role}</p>
            </div>
          </div>
          <div className="flex justify-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveTestimonial(i)}
                className={`w-3 h-3 rounded-full transition-all ${
                  i === activeTestimonial ? "bg-yoga-gold scale-110" : "bg-yoga-gold/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* Program FAQ Pills */}
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-8">
          I want to join a program but...
        </h2>
        <div className="flex flex-wrap gap-3 mb-6">
          {programFaqs.map((faq, i) => (
            <button
              key={i}
              onClick={() => setActiveFaq(activeFaq === i ? null : i)}
              className={`px-4 py-2.5 rounded-full font-body text-sm transition-all border ${
                activeFaq === i
                  ? "bg-primary text-primary-foreground border-primary shadow-soft"
                  : i % 3 === 0
                    ? "bg-[hsl(15,70%,90%)] text-foreground border-[hsl(15,70%,85%)]"
                    : i % 3 === 1
                      ? "bg-[hsl(45,70%,90%)] text-foreground border-[hsl(45,70%,85%)]"
                      : "bg-card text-foreground border-border"
              }`}
            >
              {faq.q}
            </button>
          ))}
        </div>
        {activeFaq !== null && (
          <div className="bg-card rounded-xl p-5 shadow-card border border-border/50 animate-fade-in">
            <p className="text-sm text-muted-foreground font-body leading-relaxed">{programFaqs[activeFaq].a}</p>
          </div>
        )}
      </div>
    </section>

    {/* CTA */}
    <section className="py-20 gradient-sage">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">Ready to Begin Your Journey?</h2>
        <p className="text-muted-foreground font-body max-w-lg mx-auto mb-8">Join YogaFlow today and take the first step towards a healthier, more balanced life.</p>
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

export default Index;
