import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Baby, User, Heart, Search } from "lucide-react";
import { poses, type Category } from "@/data/poses";

const categories = [
  { id: "all" as Category, label: "All Poses", icon: null },
  { id: "children" as Category, label: "Children", icon: Baby },
  { id: "adult" as Category, label: "Adults", icon: User },
  { id: "senior" as Category, label: "Seniors", icon: Heart },
];

const Poses = () => {
  const [active, setActive] = useState<Category>("all");
  const [search, setSearch] = useState("");

  const filtered = poses.filter((p) => {
    const matchesCategory = active === "all" || p.category === active;
    if (!search.trim()) return matchesCategory;
    const q = search.toLowerCase();
    const matchesSearch =
      p.name.toLowerCase().includes(q) ||
      (p.sanskrit?.toLowerCase().includes(q) ?? false) ||
      p.benefits.toLowerCase().includes(q) ||
      p.level.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <Layout>
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-primary font-body text-sm tracking-widest uppercase mb-3">Explore</p>
            <h1 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">Yoga Poses</h1>
            <p className="text-muted-foreground font-body max-w-xl mx-auto">Discover poses designed for every age and ability level.</p>
          </div>

          {/* Search Bar */}
          <div className="max-w-md mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by name, benefit, or level..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-full bg-card border border-border text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setActive(c.id)}
                className={`px-5 py-2.5 rounded-full font-body text-sm font-medium transition-all ${
                  active === c.id
                    ? "bg-primary text-primary-foreground shadow-soft"
                    : "bg-card text-muted-foreground hover:bg-muted border border-border"
                }`}
              >
                {c.icon && <c.icon className="inline h-4 w-4 mr-1.5 -mt-0.5" />}
                {c.label}
              </button>
            ))}
          </div>

          {/* Poses Grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <Search className="h-12 w-12 text-muted-foreground/40 mx-auto mb-4" />
              <p className="text-muted-foreground font-body">No poses found matching "{search}"</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((pose) => (
                <Link
                  key={pose.id}
                  to={`/poses/${pose.id}`}
                  className="bg-card rounded-xl shadow-card hover:shadow-elevated transition-all group border border-border/50 overflow-hidden"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={pose.image} alt={pose.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="secondary" className="font-body text-xs capitalize">{pose.category}</Badge>
                      <span className="text-xs font-body text-muted-foreground">{pose.level}</span>
                    </div>
                    <h3 className="text-lg font-display font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">{pose.name}</h3>
                    {pose.sanskrit && <p className="text-xs text-muted-foreground font-body italic mb-2">{pose.sanskrit}</p>}
                    <p className="text-sm text-muted-foreground font-body mb-3 line-clamp-2">{pose.desc}</p>
                    <p className="text-xs font-body text-primary font-medium">✦ {pose.benefits}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Poses;
