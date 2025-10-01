import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, Users, Building, Award } from 'lucide-react';
import aboutImage from '@/assets/about-construction.jpg';

const About = () => {
  const stats = [
    { icon: Users, label: 'Happy Customers', value: '1000+' },
    { icon: Building, label: 'Projects Completed', value: '2500+' },
    { icon: Award, label: 'Years Experience', value: '15+' },
    { icon: CheckCircle, label: 'Quality Products', value: '100%' },
  ];

  const values = [
    {
      title: 'Quality Assurance',
      description: 'We maintain the highest standards in all our roofing products, ensuring durability and reliability.'
    },
    {
      title: 'Customer First',
      description: 'Our customers are at the heart of everything we do. We provide exceptional service and support.'
    },
    {
      title: 'Innovation',
      description: 'We continuously invest in new technologies and materials to offer cutting-edge roofing solutions.'
    },
    {
      title: 'Sustainability',
      description: 'We are committed to environmentally friendly practices and sustainable roofing solutions.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            About Royal Mabati
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Building Excellence Since 1995
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We are Kenya's leading provider of premium roofing solutions, committed to delivering quality, 
            innovation, and exceptional customer service.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Image */}
          <div className="relative">
            <img 
              src={aboutImage} 
              alt="Professional roofing installation team"
              className="rounded-2xl shadow-premium w-full h-[400px] object-cover"
            />
            <div className="absolute -bottom-6 -right-6 bg-white rounded-xl p-6 shadow-hover animate-float">
              <div className="text-3xl font-bold text-primary">25+</div>
              <div className="text-sm text-muted-foreground">Years Warranty</div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-foreground">
              Your Trusted Roofing Partner
            </h3>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Since our establishment in 1995, Royal Mabati has been at the forefront of Kenya's 
              roofing industry. We specialize in manufacturing and distributing high-quality mabati 
              roofing products that combine durability, aesthetics, and value.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Our commitment to excellence has made us the preferred choice for homeowners, 
              contractors, and architects across the country. We take pride in our ISO certification 
              and our ability to deliver consistent quality that exceeds expectations.
            </p>

            {/* Key Points */}
            <div className="space-y-4">
              {[
                'ISO 9001:2015 certified manufacturing processes',
                'Comprehensive warranty coverage up to 25 years',
                'Free delivery service across Kenya',
                'Expert technical support and consultation',
                'Sustainable and environmentally friendly materials'
              ].map((point, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                  <span className="text-muted-foreground">{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <Card key={index} className="card-premium text-center p-6">
              <CardContent className="p-0">
                <stat.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                <div className="text-3xl font-bold text-foreground mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Values */}
        <div>
          <h3 className="text-3xl font-bold text-center text-foreground mb-12">
            Our Core Values
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="card-premium p-6 text-center">
                <CardContent className="p-0">
                  <h4 className="text-xl font-semibold text-foreground mb-3">
                    {value.title}
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;