import Hero from '@/components/Hero';
import Products from '@/components/Products';
import About from '@/components/About';
import WhyChooseUs from '@/components/WhyChooseUs';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Products />
      <About />
      <WhyChooseUs />
    </div>
  );
};

export default Index;
