import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { products } from '@/data/products';
import { MessageCircle, ShoppingCart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Import product images
import boxProfileImg from '@/assets/products/box-profile.jpg';
import versatileImg from '@/assets/products/versatile.jpg';
import romantileImg from '@/assets/products/romantile.jpg';
import corrugatedImg from '@/assets/products/corrugated-iron-sheet.jpg';
import royalAluzincImg from '@/assets/products/royal-alu-zinc.jpg';
import royalTileImg from '@/assets/products/royal-tile.jpg';

const imageMap = {
  'box-profile.jpg': boxProfileImg,
  'versatile.jpg': versatileImg,
  'romantile.jpg': romantileImg,
  'corrugated-iron-sheet.jpg': corrugatedImg,
  'royal-alu-zinc.jpg': royalAluzincImg,
  'royal-tile.jpg': royalTileImg,
};

const Products = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'all' | 'sale' | 'limited'>('all');

  const filteredProducts = products.filter(product => {
    if (filter === 'sale') return product.isOnSale;
    if (filter === 'limited') return product.isLimitedOffer;
    return true;
  });

  const handleWhatsAppOrder = (productName: string, price: number) => {
    const message = `Hello! I'm interested in ordering ${productName} at KSh ${price}/meter. Please provide more details.`;
    window.open(`https://wa.me/2540116599627?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleViewDetails = (productId: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      navigate(`/product/${productId}`);
    }, 300);
  };

  return (
    <section id="products" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            Premium Products
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 sm:mb-6">
            Our Product Range
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
            Discover our comprehensive range of high-quality roofing solutions designed to meet every construction need.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-8 sm:mb-12">
          <Button 
            onClick={() => setFilter('all')}
            variant={filter === 'all' ? 'default' : 'outline'}
            className={`text-sm sm:text-base ${filter === 'all' ? 'btn-premium' : 'btn-outline-premium'}`}
          >
            All Products
          </Button>
          <Button 
            onClick={() => setFilter('sale')}
            variant={filter === 'sale' ? 'default' : 'outline'}
            className={`text-sm sm:text-base ${filter === 'sale' ? 'btn-premium' : 'btn-outline-premium'}`}
          >
            On Sale
          </Button>
          <Button 
            onClick={() => setFilter('limited')}
            variant={filter === 'limited' ? 'default' : 'outline'}
            className={`text-sm sm:text-base ${filter === 'limited' ? 'btn-premium' : 'btn-outline-premium'}`}
          >
            Limited Offers
          </Button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProducts.map((product, index) => (
            <Card key={product.id} className="product-card" style={{ animationDelay: `${index * 0.1}s` }}>
              <CardContent className="p-0">
                {/* Product Image */}
                <div className="relative overflow-hidden rounded-t-xl">
                  <img 
                    src={imageMap[product.image as keyof typeof imageMap]} 
                    alt={product.name}
                    className="w-full h-40 sm:h-48 object-cover product-image"
                  />
                  
                  {/* Badges */}
                  <div className="absolute top-2 sm:top-4 left-2 sm:left-4 flex flex-col gap-1 sm:gap-2">
                    {product.isOnSale && (
                      <Badge className="bg-red-500 text-white text-xs sm:text-sm">SALE!</Badge>
                    )}
                    {product.isLimitedOffer && (
                      <Badge className="bg-accent text-white text-xs sm:text-sm">LIMITED OFFER</Badge>
                    )}
                    {product.badge && (
                      <Badge className="bg-primary text-white text-xs sm:text-sm">{product.badge}</Badge>
                    )}
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2">
                    {product.name}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm mb-3 sm:mb-4 line-clamp-2">
                    {product.description}
                  </p>

                  {/* Price */}
                  <div className="mb-3 sm:mb-4">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xl sm:text-2xl font-bold text-primary">
                        KSh {product.price}
                      </span>
                      <span className="text-sm text-muted-foreground">/ meter</span>
                    </div>
                    <div className="text-sm text-green-600 font-medium">
                      Free Delivery
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Button 
                      onClick={() => handleViewDetails(product.id)}
                      variant="outline" 
                      className="flex-1 btn-outline-premium text-sm sm:text-base"
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Details
                    </Button>
                    <Button 
                      onClick={() => handleViewDetails(product.id)}
                      className="flex-1 btn-hero text-sm sm:text-base"
                    >
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Order
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="card-premium p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Need Custom Solutions?
            </h3>
            <p className="text-muted-foreground mb-6">
              Contact our experts for personalized roofing solutions tailored to your specific needs.
            </p>
            <Button 
              onClick={() => window.open('https://wa.me/254751073545?text=Hello! I need custom roofing solutions. Please help me.', '_blank')}
              className="btn-premium"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Get Custom Quote
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;