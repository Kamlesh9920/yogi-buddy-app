import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { ArrowLeft, Save, User } from "lucide-react";

const Profile = () => {
  const { user, profile, loading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState<"student" | "trainer">("student");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (profile) {
      setFullName(profile.full_name);
      setRole(profile.role as "student" | "trainer");
    }
  }, [profile]);

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center text-muted-foreground font-body">Loading...</div>
      </Layout>
    );
  }

  if (!user) {
    navigate("/login");
    return null;
  }

  const handleSave = async () => {
    if (!fullName.trim()) {
      toast({ title: "Name is required", variant: "destructive" });
      return;
    }
    if (fullName.trim().length > 100) {
      toast({ title: "Name must be under 100 characters", variant: "destructive" });
      return;
    }

    setSaving(true);
    const { error } = await supabase
      .from("profiles")
      .update({ full_name: fullName.trim(), role })
      .eq("user_id", user.id);

    setSaving(false);

    if (error) {
      toast({ title: "Failed to update profile", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Profile updated successfully!" });
      // Refresh profile in context
      window.location.reload();
    }
  };

  return (
    <Layout>
      <div className="min-h-screen bg-background py-12">
        <div className="container max-w-lg mx-auto px-4">
          <Button variant="ghost" onClick={() => navigate("/dashboard")} className="mb-6 text-muted-foreground">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
          </Button>

          <div className="bg-card rounded-2xl border border-border p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="w-6 h-6 text-primary" />
              </div>
              <h1 className="text-2xl font-display font-bold text-foreground">Edit Profile</h1>
            </div>

            <div className="space-y-6">
              <div>
                <Label htmlFor="email" className="text-muted-foreground text-sm">Email</Label>
                <Input id="email" value={user.email || ""} disabled className="mt-1 bg-muted" />
              </div>

              <div>
                <Label htmlFor="fullName" className="text-foreground text-sm font-medium">Full Name</Label>
                <Input
                  id="fullName"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="mt-1"
                  maxLength={100}
                />
              </div>

              <div>
                <Label className="text-foreground text-sm font-medium mb-3 block">Role</Label>
                <div className="flex gap-3">
                  {(["student", "trainer"] as const).map((r) => (
                    <button
                      key={r}
                      onClick={() => setRole(r)}
                      className={`flex-1 py-3 px-4 rounded-xl border text-sm font-medium capitalize transition-all ${
                        role === r
                          ? "bg-primary text-primary-foreground border-primary shadow-sm"
                          : "bg-background text-muted-foreground border-border hover:border-primary/50"
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              <Button onClick={handleSave} disabled={saving} className="w-full mt-4">
                <Save className="w-4 h-4 mr-2" />
                {saving ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Profile;
