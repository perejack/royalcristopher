import { Button } from '@/components/ui/button';
import { Award, Shield, Truck, ArrowRight } from 'lucide-react';
import heroImage from '@/assets/hero-house-mabati.jpg';

const Hero = () => {
  const handleWhatsApp = () => {
    window.open('https://wa.me/254751073545?text=Hello! I would like to inquire about your roofing products.', '_blank');
  };

  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Beautiful house with Royal Mabati roofing" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-overlay"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl">
          {/* Hero Badge */}
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-6 py-2 mb-8 animate-fade-in">
            <Award className="h-5 w-5 text-accent" />
            <span className="text-white font-medium">Premium Quality Since 1995</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 animate-fade-in leading-tight">
            Premium
            <span className="text-accent block">Roofing Solutions</span>
            for Modern Kenya
          </h1>

          {/* Subheading */}
          <p className="text-base sm:text-xl md:text-2xl text-white/90 mb-6 sm:mb-8 max-w-2xl animate-slide-in-right">
            Discover our range of high-quality mabati roofing products. From box profiles to versatile tiles, we deliver excellence to your doorstep.
          </p>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 mb-6 sm:mb-10 animate-scale-in">
            <div className="flex items-center space-x-2 sm:space-x-3 bg-white/10 backdrop-blur-md rounded-lg px-3 sm:px-4 py-2 sm:py-3 border border-white/20">
              <Shield className="h-4 w-4 sm:h-6 sm:w-6 text-accent flex-shrink-0" />
              <span className="text-white font-medium text-sm sm:text-base">25 Year Warranty</span>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-3 bg-white/10 backdrop-blur-md rounded-lg px-3 sm:px-4 py-2 sm:py-3 border border-white/20">
              <Truck className="h-4 w-4 sm:h-6 sm:w-6 text-accent flex-shrink-0" />
              <span className="text-white font-medium text-sm sm:text-base">Free Delivery</span>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-3 bg-white/10 backdrop-blur-md rounded-lg px-3 sm:px-4 py-2 sm:py-3 border border-white/20">
              <Award className="h-4 w-4 sm:h-6 sm:w-6 text-accent flex-shrink-0" />
              <span className="text-white font-medium text-sm sm:text-base">ISO Certified</span>
            </div>
          </div>

          {/* Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in">
            <Button 
              onClick={scrollToProducts}
              className="btn-hero group"
              size="lg"
            >
              View Products
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              onClick={handleWhatsApp}
              variant="outline" 
              className="btn-outline-premium text-white border-white hover:bg-white hover:text-primary"
              size="lg"
            >
              Get Free Quote
            </Button>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute bottom-10 left-10 hidden lg:block animate-float">
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
          <div className="text-2xl font-bold text-white">1000+</div>
          <div className="text-white/80 text-sm">Happy Customers</div>
        </div>
      </div>

      <div className="absolute bottom-10 right-10 hidden lg:block animate-float" style={{ animationDelay: '1s' }}>
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
          <div className="text-2xl font-bold text-white">15+</div>
          <div className="text-white/80 text-sm">Years Experience</div>
        </div>
      </div>
    </section>
  );
};

export default Hero;