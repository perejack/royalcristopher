import { MessageCircle } from 'lucide-react';

const WhatsAppFloat = () => {
  const handleClick = () => {
    window.open('https://wa.me/254751073545?text=Hello! I would like to talk to someone about your roofing products.', '_blank');
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-4 right-4 z-50 bg-green-500 hover:bg-green-600 text-white rounded-full p-3 sm:p-4 shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 animate-pulse hover:animate-none flex items-center gap-2 sm:gap-3 group"
      aria-label="Chat with us on WhatsApp"
    >
      <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0" />
      <span className="hidden sm:block text-sm font-medium whitespace-nowrap group-hover:scale-105 transition-transform">
        Talk to Us
      </span>
    </button>
  );
};

export default WhatsAppFloat;