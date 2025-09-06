import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  TrendingUp, 
  Calendar, 
  ShoppingBag, 
  DollarSign,
  Clock,
  Zap,
  Target
} from "lucide-react";

const predictions = [
  {
    item: "Organic Milk (1L)",
    daysLeft: 1,
    confidence: 95,
    urgency: "high"
  },
  {
    item: "Whole Wheat Bread",
    daysLeft: 2,
    confidence: 87,
    urgency: "medium"
  },
  {
    item: "Greek Yogurt",
    daysLeft: 4,
    confidence: 92,
    urgency: "low"
  },
  {
    item: "Free Range Eggs",
    daysLeft: 6,
    confidence: 78,
    urgency: "low"
  }
];

const SmartDashboard = () => {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Your Smart Dashboard</h2>
          <p className="text-xl text-muted-foreground">
            AI-powered insights into your grocery patterns and predictions
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="hover:shadow-card transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Weekly Savings</p>
                  <p className="text-2xl font-bold text-primary">$47.20</p>
                </div>
                <DollarSign className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-card transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Orders This Month</p>
                  <p className="text-2xl font-bold text-secondary">12</p>
                </div>
                <ShoppingBag className="h-8 w-8 text-secondary" />
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-card transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">AI Accuracy</p>
                  <p className="text-2xl font-bold text-accent">94%</p>
                </div>
                <Target className="h-8 w-8 text-accent" />
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-card transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Time Saved</p>
                  <p className="text-2xl font-bold text-primary">3.2h</p>
                </div>
                <Clock className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Reorder Predictions */}
          <Card className="shadow-elegant">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-primary" />
                Smart Reorder Predictions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {predictions.map((prediction, index) => (
                <div key={index} className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="font-medium">{prediction.item}</h4>
                    <Badge 
                      variant={prediction.urgency === 'high' ? 'destructive' : 
                               prediction.urgency === 'medium' ? 'default' : 'secondary'}
                      className="ml-2"
                    >
                      {prediction.daysLeft} day{prediction.daysLeft !== 1 ? 's' : ''}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">AI Confidence</span>
                      <span className="font-medium">{prediction.confidence}%</span>
                    </div>
                    <Progress value={prediction.confidence} className="h-2" />
                  </div>
                  
                  <Button 
                    size="sm" 
                    className="mt-3 w-full bg-gradient-primary hover:shadow-glow transition-all"
                  >
                    Add to Cart
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Shopping Patterns */}
          <Card className="shadow-elegant">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-secondary" />
                Your Shopping Patterns
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h4 className="font-medium mb-3">Most Frequent Purchases</h4>
                  <div className="space-y-2">
                    {[
                      { item: "Organic Milk", frequency: "Every 4 days", trend: "+12%" },
                      { item: "Fresh Bread", frequency: "Every 3 days", trend: "+8%" },
                      { item: "Greek Yogurt", frequency: "Every 6 days", trend: "+15%" },
                      { item: "Bananas", frequency: "Every 5 days", trend: "+5%" }
                    ].map((item, index) => (
                      <div key={index} className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                        <div>
                          <p className="font-medium text-sm">{item.item}</p>
                          <p className="text-xs text-muted-foreground">{item.frequency}</p>
                        </div>
                        <Badge className="bg-primary/10 text-primary">
                          {item.trend}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-3">Optimal Shopping Days</h4>
                  <div className="grid grid-cols-7 gap-2">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
                      <div 
                        key={day}
                        className={`text-center p-2 rounded text-sm ${
                          index === 1 || index === 4 
                            ? 'bg-gradient-primary text-primary-foreground font-medium' 
                            : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        {day}
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    Tuesdays and Fridays show best deals for your preferred items
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default SmartDashboard;