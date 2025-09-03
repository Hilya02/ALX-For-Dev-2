
import React, { useState, useMemo } from 'react';
import type { Poll, Vote, Option, Result } from './types';
import PollDisplay from './components/PollDisplay';
import ResultsChart from './components/ResultsChart';
import CodeComparison from './components/CodeComparison';

// --- Mock Data ---
const mockPoll: Poll = {
  id: 'poll-1',
  question: 'What is your favorite frontend framework?',
  options: [
    { id: 'opt-1', label: 'React' },
    { id: 'opt-2', label: 'Vue' },
    { id: 'opt-3', label: 'Svelte' },
    { id: 'opt-4', label: 'Angular' },
    { id: 'opt-5', label: 'SolidJS' },
  ],
};

const generateMockVotes = (options: Option[], count: number): Vote[] => {
  const votes: Vote[] = [];
  for (let i = 0; i < count; i++) {
    votes.push({
      userId: `user-${i}`,
      optionId: options[Math.floor(Math.random() * options.length)].id,
    });
  }
  return votes;
};

// --- Refactored Functions ---

// The inefficient "before" version
const tallyVotesBefore = (options: Option[], votes: Vote[]): Result[] => {
  const results: Result[] = options.map(option => ({ ...option, count: 0 }));
  votes.forEach(vote => {
    const resultEntry = results.find(r => r.id === vote.optionId);
    if (resultEntry) {
      resultEntry.count++;
    }
  });
  return results.sort((a, b) => b.count - a.count);
};

// The efficient "after" version
const tallyVotesAfter = (options: Option[], votes: Vote[]): Result[] => {
  const voteCounts = new Map<string, number>();
  votes.forEach(vote => {
    voteCounts.set(vote.optionId, (voteCounts.get(vote.optionId) || 0) + 1);
  });
  const results = options.map(option => ({
    ...option,
    count: voteCounts.get(option.id) || 0,
  }));
  return results.sort((a, b) => b.count - a.count);
};


const App: React.FC = () => {
  const [poll] = useState<Poll>(mockPoll);
  const [votes] = useState<Vote[]>(() => generateMockVotes(mockPoll.options, 500));

  const results = useMemo(() => tallyVotesAfter(poll.options, votes), [poll.options, votes]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-4 sm:p-6 lg:p-8">
      <main className="max-w-7xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500">
              AI-Powered Code Refactoring
            </span>
          </h1>
          <p className="mt-4 text-lg text-gray-400">
            Visualizing performance gains from a simple refactor on a vote tallying function.
          </p>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            <PollDisplay poll={poll} />
            <ResultsChart results={results} />
        </div>

        <CodeComparison />
        
        <footer className="text-center mt-12 text-gray-500">
            <p>Built by a world-class senior frontend React engineer.</p>
        </footer>
      </main>
    </div>
  );
};

export default App;
