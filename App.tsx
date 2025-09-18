import { useState } from 'react';
import { RecommendationResults } from './src/components/RecommendationsResults';
import { PackingResults } from './src/components/PackingResults';
import { StepOne } from './src/components/StepOne';
import { StepTwo } from './src/components/StepTwo';
import { generateTripRecommendation, generatePackingRecommendation } from './src/services/gemini';
import type { TripPlan, TripRecommendation, UserVibe, PackingRecommendation } from './src/types';

type Step = 'vibe' | 'planning' | 'results' | 'packing';

function App() {
  const [currentStep, setCurrentStep] = useState<Step>('vibe');
  const [isGenerating, setIsGenerating] = useState(false);
  
  const [userVibe, setUserVibe] = useState<UserVibe>({
    age: 0,
    gender: 'male',
    preferredDestinationType: 'beaches',
  });

  const [tripPlan, setTripPlan] = useState<TripPlan>({
    destination: '',
    startDate: null,
    endDate: null,
    companions: 'solo',
    vibes: [],
  });

  const [recommendation, setRecommendation] = useState<TripRecommendation | null>(null);
  const [packingRecommendation, setPackingRecommendation] = useState<PackingRecommendation | null>(null);
  const [isGeneratingPacking, setIsGeneratingPacking] = useState(false);

  const updateUserVibe = (updates: Partial<UserVibe>) => {
    setUserVibe(prev => ({ ...prev, ...updates }));
  };

  const updateTripPlan = (updates: Partial<TripPlan>) => {
    setTripPlan(prev => ({ ...prev, ...updates }));
  };

  const handleNext = () => {
    setCurrentStep('planning');
  };

  const handleBack = () => {
    setCurrentStep('vibe');
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const result = await generateTripRecommendation(userVibe, tripPlan);
      setRecommendation(result);
      setCurrentStep('results');
    } catch (error) {
      console.error('Failed to generate recommendation:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGeneratePacking = async () => {
    setIsGeneratingPacking(true);
    try {
      const primaryVibe = tripPlan.vibes.length > 0 ? tripPlan.vibes[0] : 'adventure';
      const result = await generatePackingRecommendation(
        tripPlan.destination,
        tripPlan.startDate,
        tripPlan.endDate,
        primaryVibe
      );
      setPackingRecommendation(result);
      setCurrentStep('packing');
    } catch (error) {
      console.error('Failed to generate packing recommendation:', error);
    } finally {
      setIsGeneratingPacking(false);
    }
  };

  const handleBackFromPacking = () => {
    setCurrentStep('results');
  };

  const handleStartOver = () => {
    setCurrentStep('vibe');
    setUserVibe({
      age: 0,
      gender: 'male',
      preferredDestinationType: 'beaches',
    });
    setTripPlan({
      destination: '',
      startDate: null,
      endDate: null,
      companions: 'solo',
      vibes: [],
    });
    setRecommendation(null);
    setPackingRecommendation(null);
  };

  return (
    <div className="App">
      {currentStep === 'vibe' && (
        <StepOne
          userVibe={userVibe}
          updateUserVibe={updateUserVibe}
          onNext={handleNext}
        />
      )}
      
      {currentStep === 'planning' && (
        <StepTwo
          userVibe={userVibe}
          tripPlan={tripPlan}
          updateTripPlan={updateTripPlan}
          onBack={handleBack}
          onGenerate={handleGenerate}
          isGenerating={isGenerating}
        />
      )}
      
      {currentStep === 'results' && recommendation && (
        <RecommendationResults
          userVibe={userVibe}
          tripPlan={tripPlan}
          recommendation={recommendation}
          onStartOver={handleStartOver}
          onGeneratePacking={handleGeneratePacking}
          isGeneratingPacking={isGeneratingPacking}
        />
      )}
      
      {currentStep === 'packing' && packingRecommendation && (
        <PackingResults
          packingRecommendation={packingRecommendation}
          tripPlan={tripPlan}
          onBack={handleBackFromPacking}
        />
      )}
    </div>
  );
}

export default App;