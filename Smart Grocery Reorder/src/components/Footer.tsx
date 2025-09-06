import { Brain, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">SG</span>
              </div>
              <h3 className="text-xl font-bold">SmartGrocery</h3>
            </div>
            <p className="text-background/80 text-sm leading-relaxed">
              AI-powered grocery shopping that learns your habits and helps you never run out of essentials again.
            </p>
            <div className="flex items-center gap-2 text-sm">
              <Brain className="h-4 w-4 text-primary-glow" />
              <span className="text-background/80">Powered by Advanced AI</span>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Features</h4>
            <ul className="space-y-2 text-sm text-background/80">
              <li><a href="#" className="hover:text-primary-glow transition-colors">Smart Predictions</a></li>
              <li><a href="#" className="hover:text-primary-glow transition-colors">AI Chatbot</a></li>
              <li><a href="#" className="hover:text-primary-glow transition-colors">Reorder Automation</a></li>
              <li><a href="#" className="hover:text-primary-glow transition-colors">Budget Optimization</a></li>
              <li><a href="#" className="hover:text-primary-glow transition-colors">Pattern Analysis</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-background/80">
              <li><a href="#" className="hover:text-primary-glow transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-primary-glow transition-colors">How AI Works</a></li>
              <li><a href="#" className="hover:text-primary-glow transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary-glow transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary-glow transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="space-y-3 text-sm text-background/80">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary-glow" />
                <span>support@smartgrocery.ai</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary-glow" />
                <span>1-800-SMART-AI</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary-glow" />
                <span>San Francisco, CA</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 mt-12 pt-8 text-center">
          <p className="text-sm text-background/60">
            © 2024 SmartGrocery. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
