import HeroSection from "@/components/HeroSection";
import ProductGrid from "@/components/ProductGrid";
import SmartDashboard from "@/components/SmartDashboard";
import AIChatbot from "@/components/AIChatbot";

const Index = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <ProductGrid />
      <SmartDashboard />
      <AIChatbot />
    </div>
  );
};

export default Index;
