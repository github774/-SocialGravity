import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { ArrowLeft, ArrowRight, Loader2, Info } from 'lucide-react';
import BackgroundStars from '../../components/BackgroundStars';
import type { Question } from '../../types';

const GLOBAL_QUESTIONS: Question[] = [
  { id: 1, text: "How do you recharge your battery?", leftLabel: "Alone", rightLabel: "With people", type: 'global' },
  { id: 2, text: "What's your comfort zone?", leftLabel: "Deep 1:1 chats", rightLabel: "Big group chaos", type: 'global' },
  { id: 3, text: "Your hackathon style?", leftLabel: "Ship fast & messy", rightLabel: "Polish slowly & perfect", type: 'global' },
  { id: 4, text: "Planning style?", leftLabel: "Winging it", rightLabel: "Over-prepping", type: 'global' },
  { id: 5, text: "Preferred communication?", leftLabel: "Text first", rightLabel: "Call/voice first", type: 'global' },
];

const NICHE_SETS: Record<string, Question[]> = {
  introvert: [
    { id: 6, text: "Deep work preference?", leftLabel: "Total silence", rightLabel: "Ambient noise", type: 'niche' },
    { id: 7, text: "Conversation depth?", leftLabel: "Philosophy/Future", rightLabel: "Daily life/Present", type: 'niche' },
    { id: 8, text: "Social stamina?", leftLabel: "Short bursts", rightLabel: "All-day marathon", type: 'niche' },
    { id: 9, text: "Meeting new people?", leftLabel: "Wait for intro", rightLabel: "Self-introduce", type: 'niche' },
    { id: 10, text: "Energy source?", leftLabel: "Solitude", rightLabel: "Small group", type: 'niche' },
  ],
  extrovert: [
    { id: 6, text: "Problem solving?", leftLabel: "Logical/Analytical", rightLabel: "Intuitive/Empathetic", type: 'niche' },
    { id: 7, text: "Group size preference?", leftLabel: "3-5 people", rightLabel: "10+ people", type: 'niche' },
    { id: 8, text: "Risk taking?", leftLabel: "Calculated", rightLabel: "Spontaneous", type: 'niche' },
    { id: 9, text: "New environment approach?", leftLabel: "Observe & wait", rightLabel: "Jump right in", type: 'niche' },
    { id: 10, text: "Feedback style?", leftLabel: "Direct & blunt", rightLabel: "Soft & buffered", type: 'niche' },
  ]
};

const QuizFlow: React.FC = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isCalculating, setIsCalculating] = useState(false);

  // Simple branching logic: if Q1 (recharge) is <= 3, use introvert set, else extrovert
  const nicheType = (answers[1] || 3) <= 3 ? 'introvert' : 'extrovert';
  const allQuestions = [...GLOBAL_QUESTIONS, ...NICHE_SETS[nicheType]];
  
  const currentQuestion = allQuestions[currentStep];
  const progress = ((currentStep + 1) / allQuestions.length) * 100;

  const handleNext = () => {
    if (currentStep < allQuestions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsCalculating(true);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    } else {
      navigate('/');
    }
  };

  const handleValueChange = (val: number) => {
    setAnswers({ ...answers, [currentQuestion.id]: val });
  };

  useEffect(() => {
    if (isCalculating) {
      const timer = setTimeout(() => {
        navigate('/results');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isCalculating, navigate]);

  if (isCalculating) {
    return (
      <div className="relative min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <BackgroundStars />
        <div className="relative z-10 space-y-8 animate-pulse">
          <div className="relative">
            <div className="w-24 h-24 border-4 border-galaxy-accent-teal/20 border-t-galaxy-accent-teal rounded-full animate-spin mx-auto" />
            <Loader2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-galaxy-accent-teal" />
          </div>
          <div className="space-y-2">
            <h2 className="text-3xl font-bold">Calculating your social gravity...</h2>
            <p className="text-white/50 text-lg">Finding your place in the constellation.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-6">
      <BackgroundStars />
      
      <div className="w-full max-w-2xl relative z-10 space-y-12">
        {/* Header/Progress */}
        <div className="space-y-4">
          <div className="flex justify-between items-end">
            <div className="space-y-1">
              <span className="text-galaxy-accent-teal font-medium tracking-wider uppercase text-xs">
                {currentQuestion.type} Question
              </span>
              <h1 className="text-xl text-white/50">Question {currentStep + 1} of {allQuestions.length}</h1>
            </div>
            <div className="text-right">
              <span className="text-3xl font-bold">{Math.round(progress)}%</span>
            </div>
          </div>
          <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-galaxy-accent-teal to-galaxy-accent-purple transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <Card className="p-12 space-y-16 relative overflow-hidden group">
          {/* Subtle decorative glow */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-galaxy-accent-teal/5 blur-3xl rounded-full transition-all group-hover:bg-galaxy-accent-teal/10" />
          
          <h2 className="text-3xl md:text-4xl font-bold text-center leading-tight">
            {currentQuestion.text}
          </h2>

          <div className="space-y-8">
            <div className="flex justify-between text-sm font-medium text-white/40 uppercase tracking-widest">
              <span>{currentQuestion.leftLabel}</span>
              <span>{currentQuestion.rightLabel}</span>
            </div>
            
            <div className="relative h-12 flex items-center">
              <input
                type="range"
                min="1"
                max="5"
                step="1"
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-galaxy-accent-teal"
                value={answers[currentQuestion.id] || 3}
                onChange={(e) => handleValueChange(parseInt(e.target.value))}
              />
              <div className="absolute top-0 left-0 w-full h-full flex justify-between items-center px-1 pointer-events-none">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div 
                    key={i} 
                    className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
                      (answers[currentQuestion.id] || 3) === i ? 'bg-galaxy-accent-teal scale-150' : 'bg-white/20'
                    }`} 
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center pt-8">
            <Button 
              variant="ghost" 
              onClick={handleBack}
              className="text-lg"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back
            </Button>
            <Button 
              variant="accent-teal" 
              size="lg"
              onClick={handleNext}
              className="text-lg px-10 py-6 rounded-2xl"
            >
              {currentStep < allQuestions.length - 1 ? 'Next Question' : 'Finish Quiz'}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </Card>

        {/* Tooltip/Info */}
        <div className="flex items-center justify-center gap-2 text-white/30 text-sm">
          <Info className="w-4 h-4" />
          <p>These questions help us map your "Social Gravity" vector.</p>
        </div>
      </div>
    </div>
  );
};

export default QuizFlow;
