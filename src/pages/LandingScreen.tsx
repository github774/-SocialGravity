import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Sparkles } from 'lucide-react';
import BackgroundStars from '../components/BackgroundStars';

const LandingScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-6 text-center overflow-hidden">
      <BackgroundStars />
      
      {/* Hero section */}
      <div className="relative z-10 max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-galaxy-accent-teal text-sm font-medium mb-4">
          <Sparkles className="w-4 h-4" />
          <span>New era of social connection</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/40 leading-tight">
          Social Gravity
        </h1>
        
        <p className="text-xl md:text-2xl font-light text-white/70 max-w-xl mx-auto">
          See who you really connect with. Personality first, privacy-first, and no dark patterns.
        </p>
        
        <p className="text-lg text-white/50 max-w-md mx-auto">
          Anonymous until you choose to meet. AI-powered personality mapping and hangout planning.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
          <Button 
            variant="accent-teal" 
            size="lg" 
            className="text-lg px-8 py-6 rounded-2xl"
            onClick={() => navigate('/quiz')}
          >
            Start Personality Quiz
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="text-lg px-8 py-6 rounded-2xl"
            onClick={() => navigate('/signup')}
          >
            Log in
          </Button>
        </div>
      </div>

      {/* Decorative glows */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-galaxy-accent-teal/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-galaxy-accent-purple/10 blur-[120px] rounded-full pointer-events-none" />
    </div>
  );
};

export default LandingScreen;
