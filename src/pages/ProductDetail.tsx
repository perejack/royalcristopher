import { useParams, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { ArrowLeft, Phone, MessageCircle, CheckCircle, Shield, Truck, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { getProductById } from '@/data/products';
import { useToast } from '@/hooks/use-toast';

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

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const product = id ? getProductById(id) : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Product Not Found</h1>
          <Button onClick={() => navigate('/')} className="btn-premium">
            Return to Home
          </Button>
        </div>
      </div>
    );
  }

  const handleWhatsAppOrder = () => {
    const message = `Hello! I'm interested in ordering ${product.name} at KSh ${product.price}/meter. Please provide more details about:
    
• Availability and delivery time
• Bulk pricing options
• Installation services
• Technical specifications

Looking forward to your response!`;
    
    window.open(`https://wa.me/254751073545?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleCallOrder = () => {
    window.open('tel:+254751073545', '_self');
  };

  const handleAddToQuote = () => {
    toast({
      title: "Added to Quote Request",
      description: `${product.name} has been added to your quote request. Contact us via WhatsApp to finalize.`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header with back button */}
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <Button
            onClick={() => navigate('/')}
            variant="ghost"
            className="flex items-center space-x-2 text-foreground hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Products</span>
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 sm:py-8">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12">
          {/* Product Image */}
          <div className="space-y-4">
            <div className="relative">
              <img 
                src={imageMap[product.image as keyof typeof imageMap]} 
                alt={product.name}
                className="w-full h-64 sm:h-80 lg:h-[500px] object-cover rounded-xl shadow-premium"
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

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4">
              <div className="text-center p-2 sm:p-4 bg-secondary/50 rounded-lg">
                <Shield className="h-4 w-4 sm:h-6 sm:w-6 text-primary mx-auto mb-1 sm:mb-2" />
                <div className="text-xs sm:text-sm font-medium">Quality Guarantee</div>
              </div>
              <div className="text-center p-2 sm:p-4 bg-secondary/50 rounded-lg">
                <Truck className="h-4 w-4 sm:h-6 sm:w-6 text-green-500 mx-auto mb-1 sm:mb-2" />
                <div className="text-xs sm:text-sm font-medium">Free Delivery</div>
              </div>
              <div className="text-center p-2 sm:p-4 bg-secondary/50 rounded-lg">
                <Award className="h-4 w-4 sm:h-6 sm:w-6 text-yellow-500 mx-auto mb-1 sm:mb-2" />
                <div className="text-xs sm:text-sm font-medium">{product.specifications.warranty} Warranty</div>
              </div>
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-4 sm:space-y-6">
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-3 sm:mb-4">{product.name}</h1>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Price */}
            <div className="bg-gradient-card p-4 sm:p-6 rounded-xl border border-border">
              <div className="flex items-baseline space-x-2 mb-2">
                <span className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary">
                  KSh {product.price.toLocaleString()}
                </span>
                <span className="text-sm sm:text-lg text-muted-foreground">per meter</span>
              </div>
              <div className="text-green-600 font-medium mb-3 sm:mb-4">
                ✓ Free Delivery Nationwide
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <Button 
                  onClick={handleWhatsAppOrder}
                  className="w-full btn-hero text-sm sm:text-lg py-4 sm:py-6"
                  size="lg"
                >
                  <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                  <span className="hidden sm:inline">Order via WhatsApp - +254751073545</span>
                  <span className="sm:hidden">WhatsApp Order</span>
                </Button>
                
                <div className="grid grid-cols-2 gap-3">
                  <Button 
                    onClick={handleCallOrder}
                    variant="outline"
                    className="btn-outline-premium text-sm sm:text-base"
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Call to Order
                  </Button>
                  <Button 
                    onClick={handleAddToQuote}
                    variant="outline"
                    className="btn-outline-premium text-sm sm:text-base"
                  >
                    Add to Quote
                  </Button>
                </div>
              </div>
            </div>

            {/* Features */}
            <Card className="card-premium">
              <CardContent className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-3 sm:mb-4">Key Features</h3>
                <ul className="space-y-2 sm:space-y-3">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start space-x-2 sm:space-x-3">
                      <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm sm:text-base text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Specifications */}
            <Card className="card-premium">
              <CardContent className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-3 sm:mb-4">Technical Specifications</h3>
                <div className="grid grid-cols-1 gap-3 sm:gap-4">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="flex justify-between py-2 border-b border-border last:border-b-0">
                      <span className="font-medium text-foreground capitalize text-sm sm:text-base">{key}:</span>
                      <span className="text-muted-foreground text-sm sm:text-base">{value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-16">
          <Card className="card-premium">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-3 gap-8 text-center">
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">Expert Installation</h4>
                  <p className="text-muted-foreground">Our certified partners ensure professional installation for optimal performance.</p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">Bulk Orders</h4>
                  <p className="text-muted-foreground">Special pricing available for large projects and bulk orders. Contact us for quotes.</p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">Technical Support</h4>
                  <p className="text-muted-foreground">Get expert advice on product selection, installation, and maintenance.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;