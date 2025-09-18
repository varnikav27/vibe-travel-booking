import React from 'react';
import type { UserVibe } from '../types';
import { VibeCard } from './VibeCard';

interface StepOneProps {
  userVibe: UserVibe;
  updateUserVibe: (updates: Partial<UserVibe>) => void;
  onNext: () => void;
}

export const StepOne: React.FC<StepOneProps> = ({
  userVibe,
  updateUserVibe,
  onNext,
}) => {
  const isComplete = userVibe.age > 0 && userVibe.gender && userVibe.preferredDestinationType;

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Hero Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop)'
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40" />
      </div>

      <div className="relative z-10 flex min-h-screen">
        {/* Left Section - Hero */}
        <div className="flex-1 flex flex-col justify-center px-8 lg:px-16">
          <div className="max-w-lg">
            <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6">
              VIBE BOOKING AI
            </h1>
            <p className="text-xl lg:text-2xl text-white opacity-90">
              Your next adventure, perfectly planned.
            </p>
          </div>
        </div>

        {/* Right Section - Form */}
        <div className="flex-1 bg-white bg-opacity-95 backdrop-blur-sm p-8 lg:p-12 flex flex-col justify-center">
          <div className="max-w-md mx-auto w-full">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              First, let's find your vibe.
            </h2>

            {/* Age Input */}
            <div className="mb-8">
              <label className="block text-lg font-medium text-gray-700 mb-3">
                What's your age?
              </label>
              <input
                type="number"
                value={userVibe.age || ''}
                onChange={(e) => updateUserVibe({ age: parseInt(e.target.value) || 0 })}
                className="w-full px-4 py-3 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your age"
              />
            </div>

            {/* Gender Selection */}
            <div className="mb-8">
              <label className="block text-lg font-medium text-gray-700 mb-4">
                Gender
              </label>
              <div className="flex gap-4">
                {['male', 'female', 'other'].map((gender) => (
                  <button
                    key={gender}
                    onClick={() => updateUserVibe({ gender: gender as any })}
                    className={`flex-1 py-3 px-4 rounded-lg border-2 transition-all duration-200 ${
                      userVibe.gender === gender
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-300 hover:border-gray-400 text-gray-700'
                    }`}
                  >
                    {gender.charAt(0).toUpperCase() + gender.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Destination Preference */}
            <div className="mb-8">
              <label className="block text-lg font-medium text-gray-700 mb-4">
                Beaches or Mountains?
              </label>
              <div className="grid grid-cols-2 gap-4">
                <VibeCard
                  title="Beaches"
                  imageUrl="https://images.pexels.com/photos/1032650/pexels-photo-1032650.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop"
                  isSelected={userVibe.preferredDestinationType === 'beaches'}
                  onClick={() => updateUserVibe({ preferredDestinationType: 'beaches' })}
                />
                <VibeCard
                  title="Mountains"
                  imageUrl="https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop"
                  isSelected={userVibe.preferredDestinationType === 'mountains'}
                  onClick={() => updateUserVibe({ preferredDestinationType: 'mountains' })}
                />
              </div>
            </div>

            {/* Next Button */}
            <button
              onClick={onNext}
              disabled={!isComplete}
              className={`w-full py-4 px-6 text-lg font-semibold rounded-lg transition-all duration-200 ${
                isComplete
                  ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              Next Step
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};