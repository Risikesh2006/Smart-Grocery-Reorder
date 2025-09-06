import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Send, Bot, User, ShoppingCart, Sparkles } from "lucide-react";

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  suggestions?: string[];
}

const AIChatbot = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      content: 'Hi! I\'m your Smart Grocery Assistant. I can help you track what\'s in your cart, predict when you\'ll need to reorder, and suggest items based on your habits. What would you like to know?',
      timestamp: new Date(),
      suggestions: ['What\'s in my cart?', 'When should I reorder milk?', 'Suggest healthy snacks']
    }
  ]);
  
  const [inputValue, setInputValue] = useState('');

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    
    // Simulate AI response
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: getBotResponse(inputValue),
        timestamp: new Date(),
        suggestions: getBotSuggestions(inputValue)
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);

    setInputValue('');
  };

  const getBotResponse = (input: string) => {
    const lowerInput = input.toLowerCase();
    
    if (lowerInput.includes('cart')) {
      return 'Your cart currently has: Organic Bananas, Whole Wheat Bread, Greek Yogurt, and Fresh Spinach. Total: $15.76. Based on your consumption patterns, you might also want to add milk - you typically run out in 2 days!';
    } else if (lowerInput.includes('milk') || lowerInput.includes('reorder')) {
      return 'Based on your purchase history, you buy milk every 4-5 days. Your last purchase was 3 days ago, so I recommend reordering within the next 1-2 days. Would you like me to add organic milk to your cart?';
    } else if (lowerInput.includes('snack') || lowerInput.includes('healthy')) {
      return 'Based on your preferences for healthy options, I recommend: Mixed Nuts ($6.99), Greek Yogurt with Berries ($4.49), or Organic Apple Slices ($3.99). These align with your typical healthy snacking patterns!';
    } else {
      return 'I can help you with cart management, reorder predictions, and personalized recommendations. Try asking me about your cart contents, when to reorder specific items, or suggestions for healthy alternatives!';
    }
  };

  const getBotSuggestions = (input: string) => {
    const lowerInput = input.toLowerCase();
    
    if (lowerInput.includes('cart')) {
      return ['Add milk to cart', 'Check reorder predictions', 'Optimize my basket'];
    } else if (lowerInput.includes('milk')) {
      return ['Add milk now', 'Set reorder reminder', 'Show dairy alternatives'];
    } else {
      return ['View my patterns', 'Healthy meal suggestions', 'Budget optimization tips'];
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputValue(suggestion);
  };

  return (
    <section className="py-16 bg-gradient-ai">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">AI Shopping Assistant</h2>
          <p className="text-xl text-muted-foreground">
            Chat with our AI to manage your cart and get smart recommendations
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card className="h-[500px] flex flex-col shadow-elegant">
            <CardHeader className="border-b bg-gradient-primary">
              <CardTitle className="flex items-center gap-2 text-primary-foreground">
                <Bot className="h-5 w-5" />
                Smart Assistant
                <Badge className="ml-auto bg-primary-foreground/20 text-primary-foreground">
                  <Sparkles className="h-3 w-3 mr-1" />
                  Online
                </Badge>
              </CardTitle>
            </CardHeader>

            <CardContent className="flex-1 p-0">
              <ScrollArea className="h-[350px] p-4">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`flex gap-3 max-w-[80%] ${message.type === 'user' ? 'flex-row-reverse' : ''}`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          message.type === 'user' 
                            ? 'bg-primary text-primary-foreground' 
                            : 'bg-accent text-accent-foreground'
                        }`}>
                          {message.type === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                        </div>
                        
                        <div className="space-y-2">
                          <div className={`p-3 rounded-lg ${
                            message.type === 'user'
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted'
                          }`}>
                            {message.content}
                          </div>
                          
                          {message.suggestions && (
                            <div className="flex flex-wrap gap-2">
                              {message.suggestions.map((suggestion, index) => (
                                <Button
                                  key={index}
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleSuggestionClick(suggestion)}
                                  className="text-xs border-primary/30 hover:bg-primary/10"
                                >
                                  {suggestion}
                                </Button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>

              <div className="border-t p-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Ask about your cart, reorder predictions, or get suggestions..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    className="flex-1"
                  />
                  <Button 
                    onClick={handleSendMessage}
                    className="bg-gradient-primary hover:shadow-glow transition-all"
                    disabled={!inputValue.trim()}
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default AIChatbot;