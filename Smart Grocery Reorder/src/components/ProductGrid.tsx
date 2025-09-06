import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Star, Clock } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Organic Bananas",
    price: 2.99,
    originalPrice: 3.49,
    image: "🍌",
    rating: 4.8,
    nextReorderDays: 3,
    category: "Fruits"
  },
  {
    id: 2,
    name: "Whole Wheat Bread",
    price: 4.99,
    image: "🍞",
    rating: 4.6,
    nextReorderDays: 1,
    category: "Bakery"
  },
  {
    id: 3,
    name: "Organic Milk (1L)",
    price: 3.49,
    image: "🥛",
    rating: 4.9,
    nextReorderDays: 2,
    category: "Dairy"
  },
  {
    id: 4,
    name: "Fresh Spinach",
    price: 2.79,
    originalPrice: 3.29,
    image: "🥬",
    rating: 4.7,
    nextReorderDays: 5,
    category: "Vegetables"
  },
  {
    id: 5,
    name: "Greek Yogurt",
    price: 5.49,
    image: "🥨",
    rating: 4.8,
    nextReorderDays: 4,
    category: "Dairy"
  },
  {
    id: 6,
    name: "Free Range Eggs",
    price: 4.29,
    image: "🥚",
    rating: 4.9,
    nextReorderDays: 6,
    category: "Dairy"
  }
];

const ProductGrid = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Your Smart Reorder List</h2>
          <p className="text-xl text-muted-foreground">
            AI-curated products based on your consumption patterns
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <Card key={product.id} className="group hover:shadow-card transition-all duration-300 transform hover:-translate-y-1 border-border/50 hover:border-primary/30">
              <CardHeader className="relative p-4">
                <div className="text-6xl mb-2 transform group-hover:scale-110 transition-transform duration-300">
                  {product.image}
                </div>
                {product.nextReorderDays <= 2 && (
                  <Badge className="absolute top-2 right-2 bg-secondary text-secondary-foreground">
                    <Clock className="w-3 h-3 mr-1" />
                    Reorder Soon
                  </Badge>
                )}
                {product.originalPrice && (
                  <Badge className="absolute top-2 left-2 bg-primary/10 text-primary border-primary/20">
                    Sale
                  </Badge>
                )}
              </CardHeader>
              
              <CardContent className="p-4 pt-0">
                <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                <div className="flex items-center gap-2 mb-2">
                  <Star className="w-4 h-4 fill-secondary text-secondary" />
                  <span className="text-sm text-muted-foreground">{product.rating}</span>
                  <Badge variant="outline" className="ml-auto text-xs">
                    {product.category}
                  </Badge>
                </div>
                
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl font-bold text-primary">${product.price}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-muted-foreground line-through">
                      ${product.originalPrice}
                    </span>
                  )}
                </div>
                
                <div className="text-sm text-muted-foreground flex items-center gap-1">
                  <Brain className="w-4 h-4 text-accent" />
                  AI predicts reorder in {product.nextReorderDays} days
                </div>
              </CardContent>
              
              <CardFooter className="p-4 pt-0">
                <Button className="w-full bg-gradient-primary hover:shadow-glow transition-all duration-300">
                  <Plus className="w-4 h-4 mr-2" />
                  Add to Cart
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

// Missing import - let me add it
import { Brain } from "lucide-react";

export default ProductGrid;