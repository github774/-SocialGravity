import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { ArrowLeft, Sparkles, MapPin, UserCheck, Calendar, Info, X } from 'lucide-react';
import BackgroundStars from '../../components/BackgroundStars';
import type { Match } from '../../types';

const MOCK_MAP_DATA: Match[] = [
  { id: '1', handle: 'Star #1392', compatibilityScore: 98, personalityTags: ['Deep Talker', 'Logic-Driven'], publicStanding: 'Good', location: 'San Francisco, CA', x: 200, y: 150 },
  { id: '2', handle: 'Star #4821', compatibilityScore: 92, personalityTags: ['Chaos Coder', 'Night Owl'], publicStanding: 'Good', location: 'Oakland, CA', x: 450, y: 300 },
  { id: '3', handle: 'Star #7729', compatibilityScore: 89, personalityTags: ['Minimalist', 'Polish-Focused'], publicStanding: 'Good', location: 'Berkeley, CA', x: 150, y: 550 },
  { id: '4', handle: 'Star #2103', compatibilityScore: 85, personalityTags: ['Introvert', 'Bookworm'], publicStanding: 'Good', location: 'San Jose, CA', x: 650, y: 150 },
  { id: '5', handle: 'Star #9941', compatibilityScore: 82, personalityTags: ['Action-Oriented', 'Team Player'], publicStanding: 'Good', location: 'Palo Alto, CA', x: 750, y: 500 },
  { id: '6', handle: 'Star #5521', compatibilityScore: 78, personalityTags: ['Gamer', 'Late-Night Chatters'], publicStanding: 'Good', location: 'San Francisco, CA', x: 400, y: 50 },
  { id: '7', handle: 'Star #1029', compatibilityScore: 75, personalityTags: ['Artistic', 'Visionary'], publicStanding: 'Good', location: 'Richmond, CA', x: 550, y: 450 },
  { id: '8', handle: 'Star #3321', compatibilityScore: 72, personalityTags: ['Fitness Freak', 'Early Bird'], publicStanding: 'Good', location: 'San Mateo, CA', x: 300, y: 400 },
];

const GravityMapScreen: React.FC = () => {
  const navigate = useNavigate();
  const [selectedStar, setSelectedStar] = useState<Match | null>(null);
  const [hoveredStar, setHoveredStar] = useState<Match | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-galaxy-900 flex flex-col">
      <BackgroundStars />
      
      {/* HUD Header */}
      <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-start z-50 pointer-events-none">
        <div className="flex flex-col gap-4 pointer-events-auto">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/results')}
            className="group w-fit"
          >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back
          </Button>
          
          <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tighter uppercase">Gravity Map</h1>
            <p className="text-xs text-white/40 uppercase tracking-widest font-medium">Visualization of Social Proximity</p>
          </div>
        </div>

        <div className="flex flex-col items-end gap-4 pointer-events-auto">
          <Card className="p-3 border-galaxy-accent-teal/20 bg-galaxy-accent-teal/5 flex items-center gap-3">
            <div className="flex flex-col items-end">
              <span className="text-xs text-white/40 uppercase tracking-widest">Your Position</span>
              <span className="text-sm font-bold text-galaxy-accent-teal uppercase">Star #4821</span>
            </div>
            <div className="w-8 h-8 rounded-full border-2 border-galaxy-accent-teal flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-galaxy-accent-teal animate-pulse" />
            </div>
          </Card>
          
          <div className="flex gap-2 text-[10px] text-white/40 uppercase tracking-widest bg-white/5 px-3 py-2 rounded-full border border-white/5">
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-galaxy-accent-teal" />
              <span>Deep Talkers</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-galaxy-accent-purple" />
              <span>Chaos Coders</span>
            </div>
          </div>
        </div>
      </div>

      {/* Galaxy Canvas */}
      <div className="flex-1 relative cursor-crosshair group">
        <svg 
          viewBox="0 0 1000 700" 
          className="w-full h-full p-12 md:p-24 transition-opacity duration-1000"
          style={{ opacity: isLoaded ? 1 : 0 }}
        >
          {/* Faint cluster lines */}
          <g className="opacity-10 stroke-white/20 stroke-[0.5] fill-none">
            <path d="M 200 150 L 450 300 L 550 450 L 300 400 Z" />
            <path d="M 650 150 L 750 500 L 550 450 Z" />
          </g>

          {/* User's Star */}
          <g className="user-star">
             <circle cx="500" cy="350" r="40" fill="url(#userGradient)" className="animate-pulse" opacity="0.1" />
             <circle cx="500" cy="350" r="10" fill="white" className="galaxy-glow-teal" />
             <circle cx="500" cy="350" r="14" stroke="white" strokeWidth="1" fill="none" className="animate-ping" opacity="0.5" />
          </g>

          {/* Match Stars */}
          {MOCK_MAP_DATA.map((match) => (
            <g 
              key={match.id}
              className="cursor-pointer transition-all duration-300 group/star"
              onMouseEnter={() => setHoveredStar(match)}
              onMouseLeave={() => setHoveredStar(null)}
              onClick={() => setSelectedStar(match)}
            >
              {/* Star Glow */}
              <circle 
                cx={match.x} 
                cy={match.y} 
                r={match.id === selectedStar?.id ? "30" : "20"}
                fill={match.compatibilityScore > 90 ? 'rgba(45, 212, 191, 0.15)' : 'rgba(168, 85, 247, 0.15)'}
                className="transition-all duration-500 group-hover/star:r-35"
              />
              {/* Star Body */}
              <circle 
                cx={match.x} 
                cy={match.y} 
                r={match.id === selectedStar?.id ? "6" : "4"}
                fill={match.compatibilityScore > 90 ? '#2dd4bf' : '#a855f7'}
                className="transition-all duration-300 group-hover/star:r-6"
              />
              {/* Compatibility score ring */}
              <circle 
                cx={match.x} 
                cy={match.y} 
                r="12"
                stroke={match.compatibilityScore > 90 ? '#2dd4bf' : '#a855f7'}
                strokeWidth="1"
                fill="none"
                opacity={match.id === selectedStar?.id || match.id === hoveredStar?.id ? "1" : "0"}
                strokeDasharray={`${(match.compatibilityScore / 100) * 75} 100`}
                className="transition-all duration-300"
              />
            </g>
          ))}

          {/* Tooltip on hover */}
          {hoveredStar && !selectedStar && (
            <g transform={`translate(${hoveredStar.x + 15}, ${hoveredStar.y - 45})`}>
              <rect width="140" height="40" rx="8" fill="rgba(2, 6, 23, 0.8)" stroke="rgba(255, 255, 255, 0.1)" />
              <text x="10" y="18" fill="white" fontSize="12" fontWeight="bold">{hoveredStar.handle}</text>
              <text x="10" y="32" fill="#2dd4bf" fontSize="10" fontWeight="bold">{hoveredStar.compatibilityScore}% Compatibility</text>
            </g>
          )}

          <defs>
            <radialGradient id="userGradient">
              <stop offset="0%" stopColor="white" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>
        </svg>

        {/* HUD Overlay Info */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-galaxy-900/80 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 text-xs text-white/50 uppercase tracking-widest pointer-events-none">
          <Info className="w-3 h-3" />
          <span>Click on a star to see profile details</span>
        </div>
      </div>

      {/* Side Panel (Selected Star) */}
      <div 
        className={`absolute top-0 right-0 h-full w-full md:w-96 bg-galaxy-900/40 backdrop-blur-2xl border-l border-white/10 z-[100] transition-transform duration-500 ease-out flex flex-col p-8 space-y-8 ${
          selectedStar ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-galaxy-accent-teal text-xs font-bold uppercase tracking-widest">
            <UserCheck className="w-3 h-3" />
            <span>Top Match</span>
          </div>
          <button onClick={() => setSelectedStar(null)} className="p-2 hover:bg-white/5 rounded-full transition-colors">
            <X className="w-5 h-5 text-white/50" />
          </button>
        </div>

        {selectedStar && (
          <>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-galaxy-accent-teal to-galaxy-accent-purple p-1">
                <div className="w-full h-full rounded-full bg-galaxy-900 flex items-center justify-center">
                  <Sparkles className="w-10 h-10 text-white" />
                </div>
              </div>
              <div className="space-y-1">
                <h2 className="text-3xl font-bold">{selectedStar.handle}</h2>
                <p className="text-galaxy-accent-teal font-bold">{selectedStar.compatibilityScore}% Compatible</p>
                <div className="flex items-center justify-center gap-1.5 text-xs text-white/40 uppercase tracking-widest pt-2">
                  <MapPin className="w-3 h-3" />
                  {selectedStar.location}
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-white/5">
              <h3 className="text-xs font-bold text-white/40 uppercase tracking-widest">Personality Tags</h3>
              <div className="flex flex-wrap gap-2">
                {selectedStar.personalityTags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-white/80">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-white/5">
              <h3 className="text-xs font-bold text-white/40 uppercase tracking-widest">Public Standing</h3>
              <div className="flex items-center gap-2 px-3 py-2 bg-galaxy-accent-teal/5 border border-galaxy-accent-teal/10 rounded-xl text-galaxy-accent-teal">
                <UserCheck className="w-4 h-4" />
                <span className="text-sm font-medium">Good Standing (No Reports)</span>
              </div>
            </div>

            <div className="mt-auto space-y-3">
              <Button 
                variant="accent-teal" 
                className="w-full py-6 rounded-2xl text-lg font-bold"
                onClick={() => navigate('/hangout')}
              >
                <Calendar className="w-5 h-5 mr-2" />
                Plan Hangout
              </Button>
              <p className="text-center text-[10px] text-white/30 uppercase tracking-widest">
                Identity remains hidden until you meet
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default GravityMapScreen;
