import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { ArrowLeft, Calendar, Coffee, Users, Laptop, Footprints, Sparkles, RefreshCw, CheckCircle2 } from 'lucide-react';
import BackgroundStars from '../../components/BackgroundStars';

const AI_SUGGESTIONS = [
  { id: 1, text: "Saturday 3PM · Cafe near downtown · 45-minute co-working session.", activity: "Co-working", icon: <Laptop className="w-5 h-5" /> },
  { id: 2, text: "Friday 6PM · Central Park · 30-minute evening walk.", activity: "Walking", icon: <Footprints className="w-5 h-5" /> },
  { id: 3, text: "Sunday 11AM · Local Coffee House · Casual 1:1 chat.", activity: "Coffee", icon: <Coffee className="w-5 h-5" /> },
  { id: 4, text: "Wednesday 7PM · Community Center · Board game meetup.", activity: "Study Session", icon: <Users className="w-5 h-5" /> },
];

const HangoutPlannerScreen: React.FC = () => {
  const navigate = useNavigate();
  const [currentSuggestion, setCurrentSuggestion] = useState(0);
  const [isSaved, setIsSaved] = useState(false);
  const [formData, setFormData] = useState({
    city: 'San Francisco',
    day: 'Saturday',
    activity: 'Coffee'
  });

  const handleShuffle = () => {
    setCurrentSuggestion((prev) => (prev + 1) % AI_SUGGESTIONS.length);
  };

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => {
      navigate('/results');
    }, 2000);
  };

  if (isSaved) {
    return (
      <div className="relative min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <BackgroundStars />
        <Card className="p-12 space-y-8 animate-in zoom-in-95 duration-500 galaxy-glow-teal">
          <div className="w-20 h-20 bg-galaxy-accent-teal/20 rounded-full flex items-center justify-center mx-auto text-galaxy-accent-teal animate-bounce">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <div className="space-y-2">
            <h2 className="text-3xl font-bold">Plan Finalized!</h2>
            <p className="text-white/50 text-lg">We've notified Star #1392. Your identity is still hidden.</p>
          </div>
          <p className="text-sm text-white/30 italic">Redirecting to matches...</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen flex flex-col items-center p-6">
      <BackgroundStars />
      
      <div className="w-full max-w-2xl relative z-10 space-y-8 pt-12">
        <Button 
          variant="ghost" 
          onClick={() => navigate('/results')}
          className="group"
        >
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Matches
        </Button>

        <div className="space-y-2">
          <h1 className="text-4xl font-bold">Plan a Hangout</h1>
          <p className="text-white/50">Co-create a safe, public meetup with Star #1392.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="p-6 space-y-6">
            <h3 className="text-xl font-bold border-b border-white/5 pb-4">Preferences</h3>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-white/40 uppercase tracking-widest">City</label>
                <select 
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:ring-2 focus:ring-galaxy-accent-teal outline-none transition-all text-white/80"
                  value={formData.city}
                  onChange={(e) => setFormData({...formData, city: e.target.value})}
                >
                  <option className="bg-galaxy-900">San Francisco</option>
                  <option className="bg-galaxy-900">Oakland</option>
                  <option className="bg-galaxy-900">San Jose</option>
                  <option className="bg-galaxy-900">Berkeley</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Time / Day</label>
                <select 
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:ring-2 focus:ring-galaxy-accent-teal outline-none transition-all text-white/80"
                  value={formData.day}
                  onChange={(e) => setFormData({...formData, day: e.target.value})}
                >
                  <option className="bg-galaxy-900">Saturday</option>
                  <option className="bg-galaxy-900">Sunday</option>
                  <option className="bg-galaxy-900">Friday Evening</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Activity Type</label>
                <select 
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:ring-2 focus:ring-galaxy-accent-teal outline-none transition-all text-white/80"
                  value={formData.activity}
                  onChange={(e) => setFormData({...formData, activity: e.target.value})}
                >
                  <option className="bg-galaxy-900">Coffee</option>
                  <option className="bg-galaxy-900">Co-working</option>
                  <option className="bg-galaxy-900">Walk</option>
                  <option className="bg-galaxy-900">Study Session</option>
                </select>
              </div>
            </div>

            <div className="p-4 bg-galaxy-accent-teal/5 border border-galaxy-accent-teal/20 rounded-xl flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-galaxy-accent-teal shrink-0 mt-0.5" />
              <p className="text-xs text-white/70 leading-relaxed">
                <span className="font-bold text-galaxy-accent-teal uppercase tracking-tighter mr-1">Safety Note:</span>
                We recommend meeting in a well-lit, public place. Our AI co-pilot prioritizes highly-rated public venues.
              </p>
            </div>
          </Card>

          <div className="space-y-6">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-galaxy-accent-teal" />
              AI-Suggested Hangout
            </h3>

            <Card variant="glass" className="p-8 space-y-8 relative overflow-hidden group border-galaxy-accent-teal/30 bg-galaxy-accent-teal/5 min-h-[300px] flex flex-col justify-center animate-in slide-in-from-right-8 duration-500">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Calendar className="w-24 h-24" />
              </div>

              <div className="flex flex-col items-center text-center space-y-6 relative z-10">
                <div className="w-16 h-16 bg-galaxy-accent-teal/20 rounded-2xl flex items-center justify-center text-galaxy-accent-teal border border-galaxy-accent-teal/30">
                  {AI_SUGGESTIONS[currentSuggestion].icon}
                </div>
                
                <p className="text-2xl font-bold text-white leading-tight">
                  {AI_SUGGESTIONS[currentSuggestion].text}
                </p>

                <div className="flex gap-4 w-full pt-4">
                  <Button 
                    variant="accent-teal" 
                    className="flex-1 py-6 rounded-xl font-bold uppercase tracking-widest text-xs"
                    onClick={handleSave}
                  >
                    Accept Suggestion
                  </Button>
                  <Button 
                    variant="ghost" 
                    className="p-4 h-auto rounded-xl hover:bg-white/10"
                    onClick={handleShuffle}
                  >
                    <RefreshCw className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </Card>

            <Button 
              variant="outline" 
              className="w-full py-4 rounded-xl text-sm border-white/5 text-white/40 hover:text-white"
              onClick={handleSave}
            >
              Custom Plan & Save
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HangoutPlannerScreen;
