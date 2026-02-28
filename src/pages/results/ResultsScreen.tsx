import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Map, Calendar, Sparkles, MapPin, UserCheck, MessageSquare, ChevronRight } from 'lucide-react';
import BackgroundStars from '../../components/BackgroundStars';
import type { Match } from '../../types';

const MOCK_MATCHES: Match[] = [
  { id: '1', handle: 'Star #1392', compatibilityScore: 98, personalityTags: ['Deep Talker', 'Logic-Driven'], publicStanding: 'Good', location: 'San Francisco, CA', x: 200, y: 150 },
  { id: '2', handle: 'Star #4821', compatibilityScore: 92, personalityTags: ['Chaos Coder', 'Night Owl'], publicStanding: 'Good', location: 'Oakland, CA', x: 450, y: 300 },
  { id: '3', handle: 'Star #7729', compatibilityScore: 89, personalityTags: ['Minimalist', 'Polish-Focused'], publicStanding: 'Good', location: 'Berkeley, CA', x: 100, y: 500 },
  { id: '4', handle: 'Star #2103', compatibilityScore: 85, personalityTags: ['Introvert', 'Bookworm'], publicStanding: 'Good', location: 'San Jose, CA', x: 600, y: 100 },
  { id: '5', handle: 'Star #9941', compatibilityScore: 82, personalityTags: ['Action-Oriented', 'Team Player'], publicStanding: 'Good', location: 'Palo Alto, CA', x: 300, y: 600 },
];

const ResultsScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen flex flex-col p-6 max-w-5xl mx-auto space-y-12">
      <BackgroundStars />
      
      {/* Header section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 relative z-10 pt-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-galaxy-accent-teal/10 border border-galaxy-accent-teal/20 text-galaxy-accent-teal text-xs font-medium uppercase tracking-wider">
            <UserCheck className="w-3 h-3" />
            <span>Profile Mapped</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold">Your Social Galaxy</h1>
          <p className="text-white/50 text-lg">We found 5 high-compatibility stars in your proximity.</p>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <Button 
            variant="accent-purple" 
            className="flex-1 md:flex-none py-6 rounded-2xl"
            onClick={() => navigate('/map')}
          >
            <Map className="w-5 h-5 mr-2" />
            Explore Map
          </Button>
        </div>
      </div>

      {/* Main content */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
        {/* User profile summary */}
        <Card className="p-8 space-y-8 flex flex-col md:col-span-1 border-galaxy-accent-teal/20 bg-galaxy-accent-teal/5">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-galaxy-accent-teal via-galaxy-accent-purple to-galaxy-accent-pink p-1 animate-pulse">
                <div className="w-full h-full rounded-full bg-galaxy-900 flex items-center justify-center">
                  <Sparkles className="w-10 h-10 text-white" />
                </div>
              </div>
              <div className="absolute -bottom-1 -right-1 bg-galaxy-accent-teal text-white p-1 rounded-full border-2 border-galaxy-900">
                <UserCheck className="w-4 h-4" />
              </div>
            </div>
            <div className="space-y-1">
              <h2 className="text-2xl font-bold">Star #4821</h2>
              <div className="flex items-center justify-center gap-1.5 text-xs text-galaxy-accent-teal font-medium">
                <div className="w-1.5 h-1.5 rounded-full bg-galaxy-accent-teal" />
                Good Standing
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-medium text-white/40 uppercase tracking-widest text-center border-b border-white/10 pb-2">
              Personality Vector
            </h3>
            <div className="flex flex-wrap justify-center gap-2">
              {['Introvert', 'Logic-Driven', 'Fast-Shipper', 'Planner', 'Text-First'].map(tag => (
                <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-white/70">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-auto space-y-3 pt-6 border-t border-white/10">
            <div className="flex justify-between items-center text-sm">
              <span className="text-white/40">Privacy Mode</span>
              <span className="text-galaxy-accent-teal font-medium">Active</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-white/40">Visible to Matches</span>
              <span className="text-galaxy-accent-teal font-medium">Yes</span>
            </div>
          </div>
        </Card>

        {/* Matches list */}
        <div className="md:col-span-2 space-y-6">
          <h3 className="text-xl font-bold flex items-center gap-2">
            Top Near-By Stars
            <span className="text-xs bg-white/10 px-2 py-0.5 rounded-full font-normal text-white/50">5 FOUND</span>
          </h3>
          
          <div className="space-y-4">
            {MOCK_MATCHES.map((match, i) => (
              <Card 
                key={match.id} 
                className="p-6 group hover:bg-white/10 transition-all duration-300 animate-in fade-in slide-in-from-right-8"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Sparkles className={`w-6 h-6 ${i === 0 ? 'text-galaxy-accent-teal' : 'text-white/40'}`} />
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-lg">{match.handle}</h4>
                        <span className="text-xs px-2 py-0.5 bg-galaxy-accent-teal/10 text-galaxy-accent-teal rounded-full font-bold">
                          {match.compatibilityScore}% Match
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-white/50">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          {match.location}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          {match.personalityTags.slice(0, 2).join(', ')}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-2 w-full sm:w-auto">
                    <Button 
                      variant="primary" 
                      className="flex-1 sm:flex-none rounded-xl"
                      onClick={() => navigate('/hangout')}
                    >
                      <Calendar className="w-4 h-4 mr-2" />
                      Plan Hangout
                    </Button>
                    <Button variant="ghost" className="rounded-xl p-2 h-auto" onClick={() => navigate('/map')}>
                      <ChevronRight className="w-5 h-5 text-white/30 group-hover:text-white" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
      
      {/* Safety banner */}
      <Card className="p-4 border-galaxy-accent-pink/20 bg-galaxy-accent-pink/5 flex items-center justify-between gap-4 animate-in fade-in zoom-in-95 duration-1000">
        <div className="flex items-center gap-3">
          <div className="bg-galaxy-accent-pink/20 p-2 rounded-lg">
            <MessageSquare className="w-5 h-5 text-galaxy-accent-pink" />
          </div>
          <div>
            <p className="text-sm font-medium">Safe & Private Communication</p>
            <p className="text-xs text-white/50">Your identity is hidden. Chat and plan securely through our AI co-pilot.</p>
          </div>
        </div>
        <Button variant="ghost" size="sm" className="text-galaxy-accent-pink hover:bg-galaxy-accent-pink/10" onClick={() => navigate('/report')}>
          Safety Center
        </Button>
      </Card>
    </div>
  );
};

export default ResultsScreen;
