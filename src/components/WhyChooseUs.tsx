import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Shield, Truck, Headphones, Award, Wrench, Clock } from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    {
      icon: Shield,
      title: 'Premium Quality',
      description: 'All our products undergo rigorous quality testing and come with comprehensive warranties up to 25 years.',
      color: 'text-blue-500'
    },
    {
      icon: Truck,
      title: 'Free Delivery',
      description: 'Enjoy free delivery service across Kenya for all orders. We ensure your products reach you safely and on time.',
      color: 'text-green-500'
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Our expert customer support team is available round the clock to assist you with any queries or concerns.',
      color: 'text-purple-500'
    },
    {
      icon: Award,
      title: 'ISO Certified',
      description: 'We maintain ISO 9001:2015 certification, ensuring consistent quality and adherence to international standards.',
      color: 'text-yellow-500'
    },
    {
      icon: Wrench,
      title: 'Expert Installation',
      description: 'Our certified installation partners ensure proper fitting and maximize the lifespan of your roofing system.',
      color: 'text-red-500'
    },
    {
      icon: Clock,
      title: 'Quick Delivery',
      description: 'Fast processing and delivery times mean you can start your project without delays. Same-day dispatch available.',
      color: 'text-indigo-500'
    }
  ];

  const testimonials = [
    {
      name: 'John Kamau',
      location: 'Nairobi',
      text: 'Excellent quality mabati sheets! The Royal Tile exceeded my expectations and the installation was seamless.',
      rating: 5
    },
    {
      name: 'Mary Wanjiku',
      location: 'Mombasa',
      text: 'Royal Mabati delivered exactly as promised. Free delivery and great customer service. Highly recommended!',
      rating: 5
    },
    {
      name: 'Peter Mutua',
      location: 'Kisumu',
      text: 'The versatile sheets are fantastic! Great value for money and the warranty gives me peace of mind.',
      rating: 5
    }
  ];

  return (
    <section id="why-choose-us" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            Why Choose Royal Mabati
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Experience the Royal Difference
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover why thousands of customers across Kenya trust us for their roofing needs.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <Card key={index} className="card-premium p-6 group hover:scale-105 transition-transform duration-300">
              <CardContent className="p-0 text-center">
                <div className="mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-primary/5 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className={`h-8 w-8 ${feature.color}`} />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center text-foreground mb-12">
            What Our Customers Say
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="card-premium p-6">
                <CardContent className="p-0">
                  {/* Stars */}
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-lg">★</span>
                    ))}
                  </div>
                  
                  <p className="text-muted-foreground italic mb-4 leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  
                  <div className="border-t border-border pt-4">
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.location}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Guarantees Section */}
        <div className="card-premium p-8 text-center">
          <h3 className="text-2xl font-bold text-foreground mb-6">
            Our Guarantee to You
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-primary">100%</div>
              <div className="text-muted-foreground">Quality Guarantee</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-primary">25</div>
              <div className="text-muted-foreground">Years Warranty</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-primary">FREE</div>
              <div className="text-muted-foreground">Delivery Service</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;