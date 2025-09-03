
import React from 'react';
import type { Poll } from '../types';

interface PollDisplayProps {
  poll: Poll;
}

const PollDisplay: React.FC<PollDisplayProps> = ({ poll }) => {
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg shadow-lg p-6 w-full">
      <h2 className="text-2xl font-bold text-cyan-400 mb-4">{poll.question}</h2>
      <div className="space-y-3">
        {poll.options.map((option) => (
          <div key={option.id} className="bg-gray-700 p-3 rounded-md flex items-center">
            <span className="text-gray-300">{option.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PollDisplay;
