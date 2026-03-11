import { Link } from "react-router-dom";
import { Leaf, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="bg-foreground text-primary-foreground">
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Leaf className="h-6 w-6 text-yoga-gold" />
            <span className="font-display text-lg font-bold">YogaFlow</span>
          </div>
          <p className="text-sm opacity-70 font-body">
            Discover inner peace through the ancient art of yoga. Transform your mind, body, and soul.
          </p>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4">Quick Links</h4>
          <div className="space-y-2 font-body text-sm">
            <Link to="/about" className="block opacity-70 hover:opacity-100 transition-opacity">About Yoga</Link>
            <Link to="/poses" className="block opacity-70 hover:opacity-100 transition-opacity">Yoga Poses</Link>
            <Link to="/trainers" className="block opacity-70 hover:opacity-100 transition-opacity">Our Trainers</Link>
            <Link to="/solutions" className="block opacity-70 hover:opacity-100 transition-opacity">Solutions</Link>
          </div>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4">Contact Info</h4>
          <div className="space-y-2 font-body text-sm">
            <div className="flex items-center gap-2 opacity-70"><Mail className="h-4 w-4" /> hello@yogaflow.com</div>
            <div className="flex items-center gap-2 opacity-70"><Phone className="h-4 w-4" /> +1 (555) 123-4567</div>
            <div className="flex items-center gap-2 opacity-70"><MapPin className="h-4 w-4" /> 123 Zen Street, Peace City</div>
          </div>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4">Hours</h4>
          <div className="space-y-1 font-body text-sm opacity-70">
            <p>Mon - Fri: 6AM - 9PM</p>
            <p>Saturday: 7AM - 6PM</p>
            <p>Sunday: 8AM - 4PM</p>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/20 mt-8 pt-6 text-center text-sm opacity-50 font-body">
        © 2026 YogaFlow. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
