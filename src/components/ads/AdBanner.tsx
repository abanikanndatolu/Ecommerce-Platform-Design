import { Button } from '../ui/button';
import { ArrowRight } from 'lucide-react';

interface AdBannerProps {
  title: string;
  description: string;
  buttonText: string;
  imageUrl?: string;
  gradient?: string;
  onCta?: () => void;
}

export function AdBanner({ 
  title, 
  description, 
  buttonText, 
  imageUrl, 
  gradient = 'from-blue-600 to-blue-800',
  onCta 
}: AdBannerProps) {
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-r ${gradient} text-white shadow-2xl`}>
      <div className="relative z-10 p-8 md:p-12">
        <div className="max-w-2xl">
          <h2 className="mb-4 text-3xl md:text-4xl">{title}</h2>
          <p className="text-lg md:text-xl mb-6 text-blue-100">{description}</p>
          <Button 
            size="lg" 
            variant="secondary" 
            className="gap-2 shadow-lg hover:shadow-xl"
            onClick={onCta}
          >
            {buttonText}
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
      {imageUrl && (
        <div className="absolute right-0 top-0 h-full w-1/3 hidden lg:block">
          <img 
            src={imageUrl} 
            alt="Ad" 
            className="h-full w-full object-cover opacity-30"
          />
        </div>
      )}
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl"></div>
      <div className="absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-white/10 blur-3xl"></div>
    </div>
  );
}

export function AdGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
      <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl p-6 text-white relative overflow-hidden group hover:scale-105 transition-transform cursor-pointer">
        <div className="relative z-10">
          <h3 className="mb-2">Flash Sale</h3>
          <p className="text-blue-100 mb-4">Up to 70% off on electronics</p>
          <Button size="sm" variant="secondary">Shop Now</Button>
        </div>
        <div className="absolute -right-6 -bottom-6 text-8xl opacity-10">⚡</div>
      </div>

      <div className="bg-gradient-to-br from-purple-500 to-purple-700 rounded-xl p-6 text-white relative overflow-hidden group hover:scale-105 transition-transform cursor-pointer">
        <div className="relative z-10">
          <h3 className="mb-2">New Arrivals</h3>
          <p className="text-purple-100 mb-4">Check out the latest products</p>
          <Button size="sm" variant="secondary">Explore</Button>
        </div>
        <div className="absolute -right-6 -bottom-6 text-8xl opacity-10">✨</div>
      </div>

      <div className="bg-gradient-to-br from-pink-500 to-pink-700 rounded-xl p-6 text-white relative overflow-hidden group hover:scale-105 transition-transform cursor-pointer">
        <div className="relative z-10">
          <h3 className="mb-2">Free Shipping</h3>
          <p className="text-pink-100 mb-4">On orders over $100</p>
          <Button size="sm" variant="secondary">Learn More</Button>
        </div>
        <div className="absolute -right-6 -bottom-6 text-8xl opacity-10">🚚</div>
      </div>
    </div>
  );
}

export function SidebarAd({ onClose }: { onClose?: () => void }) {
  return (
    <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl p-6 text-white relative overflow-hidden">
      {onClose && (
        <button 
          onClick={onClose}
          className="absolute top-2 right-2 text-white/80 hover:text-white"
        >
          ✕
        </button>
      )}
      <div className="relative z-10">
        <div className="text-4xl mb-3">🎁</div>
        <h3 className="mb-2">Special Offer!</h3>
        <p className="text-sm text-blue-100 mb-4">
          Get 20% off on your first purchase as a new vendor
        </p>
        <Button size="sm" variant="secondary" className="w-full">
          Claim Offer
        </Button>
      </div>
      <div className="absolute -right-10 -bottom-10 h-32 w-32 rounded-full bg-white/10 blur-2xl"></div>
    </div>
  );
}
