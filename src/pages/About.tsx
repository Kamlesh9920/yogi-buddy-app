import { useState } from "react";
import Layout from "@/components/Layout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import aboutImg from "@/assets/about-yoga.jpg";
import heroImg from "@/assets/hero-yoga.jpg";
import { Heart, Brain, Wind, Shield, Activity, Smile, BookOpen, Compass, Sunrise, Flame, ArrowRight, ChevronDown, Leaf, Eye, HandMetal, Timer, Dumbbell, Users, Globe, Sparkles } from "lucide-react";

const benefits = [
  { icon: Heart, title: "Physical Health", desc: "Increases flexibility, strength, and balance. Improves cardiovascular health, lowers blood pressure, and reduces chronic pain through regular practice of asanas." },
  { icon: Brain, title: "Mental Clarity", desc: "Enhances focus, concentration, and memory through mindful movement and breathwork. Studies show yoga improves cognitive function by up to 20%." },
  { icon: Wind, title: "Stress Relief", desc: "Activates the parasympathetic nervous system, reducing cortisol levels by up to 25% and promoting deep relaxation and emotional resilience." },
  { icon: Shield, title: "Immune Boost", desc: "Strengthens the immune system by stimulating the lymphatic system. Regular practitioners report 40% fewer sick days annually." },
  { icon: Activity, title: "Better Sleep", desc: "Calms the nervous system and prepares the body for deep, restorative sleep. Yoga Nidra practitioners fall asleep 50% faster on average." },
  { icon: Smile, title: "Emotional Balance", desc: "Builds resilience, self-awareness, and emotional regulation. Yoga increases serotonin production, the body's natural mood stabilizer." },
];

const yogaTypes = [
  { name: "Hatha Yoga", desc: "The foundation of all yoga styles. Gentle, slow-paced practice focusing on basic postures, breathing, and alignment. Perfect for beginners seeking a solid foundation.", level: "Beginner", duration: "60–90 min" },
  { name: "Vinyasa Yoga", desc: "Dynamic, flowing sequences that synchronize breath with movement. Builds strength, cardiovascular endurance, and body awareness through creative transitions.", level: "Intermediate", duration: "45–75 min" },
  { name: "Ashtanga Yoga", desc: "A rigorous, athletic practice following a fixed sequence of poses. Demands discipline and consistency, building extraordinary strength and flexibility over time.", level: "Advanced", duration: "90–120 min" },
  { name: "Yin Yoga", desc: "A slow, meditative practice where poses are held for 3–5 minutes. Targets deep connective tissues, fascia, and joints. Excellent complement to dynamic styles.", level: "All Levels", duration: "60–75 min" },
  { name: "Restorative Yoga", desc: "Uses bolsters, blankets, and blocks to support the body in restful poses. Deeply healing practice ideal for recovery, stress relief, and nervous system regulation.", level: "Beginner", duration: "60–90 min" },
  { name: "Kundalini Yoga", desc: "A spiritual practice combining postures, dynamic breathing, chanting mantras, and meditation. Designed to awaken dormant energy at the base of the spine.", level: "Intermediate", duration: "60–90 min" },
  { name: "Bikram / Hot Yoga", desc: "A series of 26 poses practiced in a heated room (40°C). Intense detoxification through sweat, improved flexibility, and deep cardiovascular challenge.", level: "Intermediate", duration: "90 min" },
  { name: "Iyengar Yoga", desc: "Precision-focused practice using props like blocks, straps, and chairs for perfect alignment. Therapeutic and accessible, making it ideal for injury recovery.", level: "All Levels", duration: "75–90 min" },
];

const eightLimbs = [
  { name: "Yama", sanskrit: "यम", desc: "Ethical standards — non-violence (ahimsa), truthfulness (satya), non-stealing (asteya), moderation (brahmacharya), and non-possessiveness (aparigraha)." },
  { name: "Niyama", sanskrit: "नियम", desc: "Self-discipline — cleanliness (saucha), contentment (santosha), self-discipline (tapas), self-study (svadhyaya), and surrender to the divine (ishvara pranidhana)." },
  { name: "Asana", sanskrit: "आसन", desc: "Physical postures designed to purify the body, develop discipline, and prepare the practitioner for prolonged periods of seated meditation." },
  { name: "Pranayama", sanskrit: "प्राणायाम", desc: "Breath control techniques that regulate the flow of prana (vital life force energy). Includes practices like Nadi Shodhana, Kapalabhati, and Ujjayi breathing." },
  { name: "Pratyahara", sanskrit: "प्रत्याहार", desc: "Withdrawal of the senses from external stimuli. The bridge between the external practices (asana, pranayama) and internal practices (dharana, dhyana, samadhi)." },
  { name: "Dharana", sanskrit: "धारणा", desc: "Focused, single-pointed concentration. Training the mind to hold attention on one object — a mantra, breath, candle flame, or sacred image." },
  { name: "Dhyana", sanskrit: "ध्यान", desc: "Sustained, uninterrupted flow of meditation. The mind becomes completely still, aware, and absorbed in the present moment without distraction." },
  { name: "Samadhi", sanskrit: "समाधि", desc: "The ultimate goal — a state of spiritual ecstasy, oneness, and liberation (moksha). The practitioner transcends the self and merges with universal consciousness." },
];

const pillars = [
  { icon: BookOpen, title: "Ancient Wisdom", desc: "Practiced for over 5,000 years, yoga originated in the Indus-Sarasvati civilization of ancient India. The earliest mention appears in the Rig Veda, one of humanity's oldest sacred texts." },
  { icon: Compass, title: "Eight Limbs", desc: "Around 200 BCE, sage Patanjali compiled the Yoga Sutras — 196 aphorisms outlining an eight-fold path (Ashtanga) that guides practitioners from ethical living to spiritual liberation." },
  { icon: Sunrise, title: "Modern Practice", desc: "In the 20th century, masters like T. Krishnamacharya, B.K.S. Iyengar, and Pattabhi Jois brought yoga to the West. Today it blends ancient wisdom with modern sports science." },
  { icon: Flame, title: "Life Transformation", desc: "The WHO recognizes yoga as a complementary health practice. Regular practitioners report reduced anxiety, better sleep, improved relationships, and a deeper sense of purpose." },
];

const yogaHistory = [
  { era: "Pre-Vedic Period", year: "3000+ BCE", desc: "Archaeological evidence of yoga postures found in Indus Valley seals. The Pashupati seal depicts a figure in a meditative pose." },
  { era: "Vedic Period", year: "1500–500 BCE", desc: "Yoga concepts appear in the Rig Veda and Upanishads. The practice was primarily focused on rituals, meditation, and transcending the material world." },
  { era: "Classical Period", year: "200 BCE", desc: "Patanjali compiled the Yoga Sutras, systematizing yoga into an eight-limbed path. This became the foundational text for Raja Yoga." },
  { era: "Post-Classical", year: "800–1700 CE", desc: "Hatha Yoga emerged, emphasizing physical postures and breath control. Key texts include the Hatha Yoga Pradipika and Gheranda Samhita." },
  { era: "Modern Period", year: "1900–Present", desc: "Swami Vivekananda introduced yoga to the West. Masters like Iyengar and Pattabhi Jois created accessible styles. Yoga is now practiced by 300M+ people globally." },
];

const keyPrinciples = [
  { icon: Leaf, title: "Ahimsa (Non-Violence)", desc: "The highest ethical principle — compassion and non-harm toward all living beings, including oneself." },
  { icon: Eye, title: "Dharana (Focus)", desc: "Training the mind to concentrate on a single point, building mental strength and clarity." },
  { icon: HandMetal, title: "Tapas (Discipline)", desc: "The inner fire of self-discipline that burns away impurities and strengthens willpower." },
  { icon: Timer, title: "Sthira & Sukha", desc: "The balance of steadiness (effort) and ease (comfort) in every pose and every aspect of life." },
  { icon: Dumbbell, title: "Abhyasa (Practice)", desc: "Consistent, dedicated practice over a long period of time is the key to mastery and transformation." },
  { icon: Globe, title: "Vairagya (Detachment)", desc: "Letting go of attachment to outcomes and material desires, finding freedom in the present moment." },
];

const faqs = [
  { q: "What is the best time to practice yoga?", a: "Early morning (5–7 AM) during 'Brahma Muhurta' is traditionally ideal — the mind is fresh, the air is pure, and the stomach is empty. However, evening sessions (6–8 PM) are excellent for releasing the day's stress. Consistency matters more than timing. Avoid practicing immediately after meals; wait at least 2–3 hours." },
  { q: "Can beginners start yoga without a trainer?", a: "Yes, beginners can start with foundational poses like Mountain Pose (Tadasana), Child's Pose (Balasana), and Cat-Cow (Marjaryasana-Bitilasana). However, a certified trainer ensures proper alignment, prevents injuries, and accelerates progress. We recommend at least 10–15 guided sessions before practicing independently." },
  { q: "How often should I practice yoga?", a: "For noticeable benefits, practice 3–5 times per week for 30–60 minutes. Research shows that even 15 minutes of daily practice reduces cortisol by 15% and improves flexibility by 35% within 8 weeks. Advanced practitioners often practice 6 days a week with one rest day." },
  { q: "Is yoga a religion?", a: "No. While yoga originated in ancient Indian philosophy, it is a universal science of well-being. The United Nations declared June 21 as International Day of Yoga, recognizing it as a global practice. People of all faiths — Christians, Muslims, Buddhists, atheists — practice yoga for its health benefits." },
  { q: "Can yoga help with weight loss?", a: "Yes. Dynamic styles like Vinyasa and Power Yoga burn 400–600 calories per hour. Yoga also reduces emotional eating by improving body awareness and mindfulness. A Harvard study found yoga practitioners lost 5 lbs more over 4 years compared to non-practitioners, largely due to mindful eating habits." },
  { q: "What should I wear for yoga?", a: "Wear comfortable, breathable, moisture-wicking clothing that allows full range of motion. Fitted tops prevent fabric from falling during inversions. Yoga is practiced barefoot for better grip and body awareness. Avoid jewelry and heavy accessories that may interfere with poses." },
  { q: "Is yoga safe during pregnancy?", a: "Prenatal yoga is specifically designed for expecting mothers and is generally safe after the first trimester. It helps with flexibility, breathing, pelvic floor strength, and labor preparation. Always consult your OB-GYN first and practice only under a certified Prenatal Yoga Teacher (RPYT)." },
  { q: "What equipment do I need?", a: "Essential: A non-slip yoga mat (4–6mm thickness). Recommended: Two yoga blocks, a strap, and a bolster. For Restorative Yoga: blankets and an eye pillow. Invest in quality — a good mat with proper cushioning protects joints and improves stability." },
  { q: "Can children practice yoga?", a: "Absolutely! Children as young as 3 can benefit from yoga. It improves focus, coordination, emotional regulation, and body confidence. Kids yoga uses playful, creative approaches — animal poses, storytelling, and partner games — making it both fun and beneficial." },
  { q: "What is the difference between yoga and meditation?", a: "Meditation (Dhyana) is one of the eight limbs of yoga. While yoga encompasses physical postures, breath work, ethics, and meditation, meditation specifically refers to the practice of sustained mental focus and awareness. Think of meditation as one essential component within the larger system of yoga." },
];

const About = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImg} alt="Yoga practice" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 to-background" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <p className="text-primary font-body text-sm tracking-widest uppercase mb-4">Discover</p>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-foreground mb-6">
            The Ancient Art of <span className="text-primary">Yoga</span>
          </h1>
          <p className="text-lg text-muted-foreground font-body max-w-2xl mx-auto leading-relaxed">
            A 5,000-year-old practice that unifies body, mind, and spirit through physical postures, breathing techniques, and meditation — a complete system for living well.
          </p>
          <div className="flex justify-center gap-8 mt-10">
            {[
              { icon: Users, value: "300M+", label: "Practitioners Worldwide" },
              { icon: Globe, value: "5,000+", label: "Years of History" },
              { icon: Sparkles, value: "84", label: "Classic Asanas" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <s.icon className="h-5 w-5 text-primary mx-auto mb-1" />
                <p className="text-xl font-display font-bold text-foreground">{s.value}</p>
                <p className="text-xs font-body text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What is Yoga + Image */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-primary font-body text-sm tracking-widest uppercase mb-3">Understanding</p>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">The Essence of Yoga</h2>
              <p className="text-muted-foreground font-body leading-relaxed mb-4">
                The word <strong>"Yoga"</strong> comes from the Sanskrit root <em>"Yuj"</em>, meaning to yoke, join, or unite. It represents the union of individual consciousness (<em>Atman</em>) with universal consciousness (<em>Brahman</em>) — a state of perfect harmony between mind, body, and spirit.
              </p>
              <p className="text-muted-foreground font-body leading-relaxed mb-4">
                Yoga is not merely a physical exercise. It is a comprehensive life science encompassing <strong>physical postures (Asanas)</strong>, <strong>breathing techniques (Pranayama)</strong>, <strong>sense withdrawal (Pratyahara)</strong>, <strong>concentration (Dharana)</strong>, <strong>meditation (Dhyana)</strong>, and ultimately <strong>self-realization (Samadhi)</strong>.
              </p>
              <p className="text-muted-foreground font-body leading-relaxed mb-4">
                The ancient sage <strong>Maharishi Patanjali</strong> codified the practice into the <em>Yoga Sutras</em> (circa 200 BCE) — 196 aphorisms that remain the definitive guide to yoga philosophy today.
              </p>
              <p className="text-muted-foreground font-body leading-relaxed">
                Today, over <strong>300 million people</strong> across 196 countries practice yoga. The United Nations declared <strong>June 21 as International Day of Yoga</strong> in 2014, recognizing its universal appeal and profound impact on global health.
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-elevated">
              <img src={aboutImg} alt="Peaceful yoga meditation in nature" className="w-full h-[420px] object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <p className="text-primary font-body text-sm tracking-widest uppercase mb-3">Journey Through Time</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">History of Yoga</h2>
            <p className="text-muted-foreground font-body max-w-xl mx-auto">From ancient scriptures to modern studios — yoga's 5,000-year evolution.</p>
          </div>
          <div className="max-w-3xl mx-auto relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-0.5" />
            {yogaHistory.map((h, i) => (
              <div key={h.era} className={`relative flex items-start gap-6 mb-8 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                <div className={`flex-1 ${i % 2 !== 0 ? "md:text-right" : ""}`}>
                  <div className="bg-card rounded-xl p-5 shadow-card border border-border/50 ml-10 md:ml-0">
                    <span className="text-xs font-body text-primary font-semibold uppercase tracking-wider">{h.year}</span>
                    <h3 className="font-display font-semibold text-foreground mt-1 mb-1">{h.era}</h3>
                    <p className="text-sm text-muted-foreground font-body leading-relaxed">{h.desc}</p>
                  </div>
                </div>
                <div className="absolute left-2 md:left-1/2 md:-translate-x-1/2 w-5 h-5 rounded-full bg-primary border-4 border-background shadow-sm mt-5" />
                <div className="flex-1 hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-20 gradient-warm">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-display font-bold text-foreground text-center mb-12">Pillars of Yoga</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pillars.map((p) => (
              <div key={p.title} className="bg-background rounded-xl p-6 shadow-card text-center border border-border/50">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <p.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">{p.title}</h3>
                <p className="text-sm text-muted-foreground font-body">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Principles */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <p className="text-primary font-body text-sm tracking-widest uppercase mb-3">Core Philosophy</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">Key Principles of Yoga</h2>
            <p className="text-muted-foreground font-body max-w-xl mx-auto">Timeless wisdom that guides every aspect of yogic practice and daily life.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {keyPrinciples.map((p) => (
              <div key={p.title} className="bg-card rounded-xl p-6 shadow-card border border-border/50 hover:shadow-elevated transition-all group">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <p.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">{p.title}</h3>
                <p className="text-sm text-muted-foreground font-body leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eight Limbs */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-primary font-body text-sm tracking-widest uppercase mb-3">Patanjali's Path</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">The Eight Limbs of Yoga</h2>
            <p className="text-muted-foreground font-body max-w-xl mx-auto">Ashtanga — the systematic eight-fold path from ethical living to spiritual liberation.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {eightLimbs.map((limb, i) => (
              <div key={limb.name} className="bg-card rounded-xl p-6 shadow-card border border-border/50 hover:shadow-elevated transition-shadow">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground font-display font-bold text-sm mb-3">{i + 1}</span>
                <h3 className="font-display font-semibold text-foreground text-lg">{limb.name}</h3>
                <p className="text-xs text-primary font-body italic mb-2">{limb.sanskrit}</p>
                <p className="text-sm text-muted-foreground font-body leading-relaxed">{limb.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <p className="text-primary font-body text-sm tracking-widest uppercase mb-3">Why Practice</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">Science-Backed Benefits</h2>
            <p className="text-muted-foreground font-body max-w-xl mx-auto">Research from Harvard, Johns Hopkins, and NIH confirms yoga's transformative impact on health.</p>
          </div>
          <div className="max-w-4xl mx-auto space-y-6">
            {benefits.map((b, i) => (
              <div
                key={b.title}
                className={`flex items-center gap-6 md:gap-10 ${i % 2 !== 0 ? "flex-row-reverse" : ""}`}
              >
                <div className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20">
                  <b.icon className="h-8 w-8 md:h-10 md:w-10 text-primary" />
                </div>
                <div className={`flex-1 bg-card rounded-2xl p-5 md:p-6 shadow-card border border-border/50 ${i % 2 !== 0 ? "text-right" : ""}`}>
                  <h3 className="font-display font-semibold text-foreground text-lg mb-1">{b.title}</h3>
                  <p className="text-sm text-muted-foreground font-body leading-relaxed">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Types of Yoga */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-primary font-body text-sm tracking-widest uppercase mb-3">Explore Styles</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">Types of Yoga</h2>
            <p className="text-muted-foreground font-body max-w-xl mx-auto">From gentle beginners' flows to intense athletic practices — find your perfect style.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {yogaTypes.map((t) => (
              <div key={t.name} className="bg-card rounded-xl p-5 shadow-card border border-border/50 hover:shadow-elevated transition-all">
                <h3 className="font-display font-semibold text-foreground mb-1">{t.name}</h3>
                <div className="flex gap-2 mb-3">
                  <span className="text-xs font-body bg-primary/10 text-primary px-2 py-0.5 rounded-full">{t.level}</span>
                  <span className="text-xs font-body bg-muted text-muted-foreground px-2 py-0.5 rounded-full">{t.duration}</span>
                </div>
                <p className="text-sm text-muted-foreground font-body leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <p className="text-primary font-body text-sm tracking-widest uppercase mb-3">Common Questions</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground font-body max-w-xl mx-auto">Everything you need to know before starting your yoga journey.</p>
          </div>
          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-card rounded-xl border border-border/50 overflow-hidden shadow-card">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="font-display font-semibold text-foreground text-sm md:text-base pr-4">{faq.q}</span>
                  <ChevronDown className={`h-5 w-5 text-muted-foreground flex-shrink-0 transition-transform duration-300 ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 -mt-1">
                    <p className="text-sm text-muted-foreground font-body leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 gradient-sage">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">Ready to Begin?</h2>
          <p className="text-muted-foreground font-body max-w-lg mx-auto mb-8">
            Explore our curated collection of poses for every age and ability level.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/poses">
              <Button size="lg" className="font-body">Explore Poses <ArrowRight className="ml-2 h-4 w-4" /></Button>
            </Link>
            <Link to="/solutions">
              <Button variant="outline" size="lg" className="font-body">Yoga Solutions</Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
