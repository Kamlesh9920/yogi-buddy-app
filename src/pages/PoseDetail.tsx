import { useParams, Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { poses } from "@/data/poses";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Clock, Target, Zap } from "lucide-react";

const PoseDetail = () => {
  const { id } = useParams<{ id: string }>();
  const pose = poses.find((p) => p.id === id);

  if (!pose) {
    return (
      <Layout>
        <section className="py-20 text-center">
          <h1 className="text-3xl font-display font-bold text-foreground mb-4">Pose Not Found</h1>
          <Link to="/poses">
            <Button variant="outline">← Back to Poses</Button>
          </Link>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          {/* Back button */}
          <Link to="/poses" className="inline-flex items-center gap-2 text-sm font-body text-muted-foreground hover:text-primary transition-colors mb-8">
            <ArrowLeft className="h-4 w-4" />
            Back to All Poses
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            {/* Image */}
            <div className="rounded-2xl overflow-hidden shadow-elevated">
              <img src={pose.image} alt={pose.name} className="w-full aspect-[4/3] object-cover" />
            </div>

            {/* Content */}
            <div>
              <Badge variant="secondary" className="font-body text-xs capitalize mb-3">{pose.category}</Badge>
              <h1 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-2">{pose.name}</h1>
              {pose.sanskrit && (
                <p className="text-lg text-muted-foreground font-body italic mb-6">{pose.sanskrit}</p>
              )}
              <p className="text-muted-foreground font-body leading-relaxed mb-8">{pose.desc}</p>

              {/* Info cards */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="bg-card rounded-xl p-4 border border-border/50 text-center">
                  <Target className="h-5 w-5 text-primary mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground font-body uppercase tracking-wider mb-1">Level</p>
                  <p className="text-sm font-body font-semibold text-foreground">{pose.level}</p>
                </div>
                <div className="bg-card rounded-xl p-4 border border-border/50 text-center">
                  <Zap className="h-5 w-5 text-primary mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground font-body uppercase tracking-wider mb-1">Benefits</p>
                  <p className="text-sm font-body font-semibold text-foreground">{pose.benefits.split(",")[0]}</p>
                </div>
                <div className="bg-card rounded-xl p-4 border border-border/50 text-center">
                  <Clock className="h-5 w-5 text-primary mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground font-body uppercase tracking-wider mb-1">Duration</p>
                  <p className="text-sm font-body font-semibold text-foreground">20-30s</p>
                </div>
              </div>

              {/* Benefits */}
              <div className="mb-8">
                <h3 className="text-sm font-body text-muted-foreground uppercase tracking-wider mb-3">All Benefits</h3>
                <div className="flex flex-wrap gap-2">
                  {pose.benefits.split(",").map((b) => (
                    <Badge key={b.trim()} className="font-body text-xs bg-primary/10 text-primary border-0">{b.trim()}</Badge>
                  ))}
                </div>
              </div>

              {/* Steps */}
              {pose.steps && (
                <div>
                  <h3 className="text-sm font-body text-muted-foreground uppercase tracking-wider mb-4">Step-by-Step Instructions</h3>
                  <ol className="space-y-3">
                    {pose.steps.map((step, i) => (
                      <li key={i} className="flex gap-4 items-start">
                        <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-semibold flex items-center justify-center font-body">{i + 1}</span>
                        <p className="text-sm font-body text-foreground pt-1.5">{step}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          </div>

          {/* Related Poses */}
          <div className="mt-16">
            <h2 className="text-2xl font-display font-bold text-foreground mb-6">More {pose.category === "children" ? "Children" : pose.category === "senior" ? "Senior" : "Adult"} Poses</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {poses.filter(p => p.category === pose.category && p.id !== pose.id).slice(0, 4).map(p => (
                <Link key={p.id} to={`/poses/${p.id}`} className="bg-card rounded-xl shadow-card hover:shadow-elevated transition-all group border border-border/50 overflow-hidden">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4">
                    <h4 className="font-display font-semibold text-foreground group-hover:text-primary transition-colors">{p.name}</h4>
                    {p.sanskrit && <p className="text-xs text-muted-foreground font-body italic">{p.sanskrit}</p>}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default PoseDetail;
