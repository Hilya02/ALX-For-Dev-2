
import React from 'react';

const CodeBlock: React.FC<{ title: string; code: string; language: string }> = ({ title, code, language }) => (
  <div className="bg-gray-900 border border-gray-700 rounded-lg overflow-hidden w-full">
    <div className="bg-gray-700 px-4 py-2">
      <h3 className="text-lg font-semibold text-gray-200">{title}</h3>
    </div>
    <div className="p-4">
      <pre className="text-sm overflow-x-auto">
        <code className={`language-${language} text-gray-300`}>{code}</code>
      </pre>
    </div>
  </div>
);

const beforeCode = `
// voteHandler-before.ts
import type { Option, Vote, Result } from '../types';

export const tallyVotesBefore = (
  options: Option[],
  votes: Vote[]
): Result[] => {

  // 1. Initialize results with 0 counts
  const results: Result[] = options.map(option => ({
    ...option,
    count: 0,
  }));

  // 2. Iterate through each vote
  votes.forEach(vote => {
    // 3. For each vote, find the matching option in the results array
    // This is the source of inefficiency: O(N*M)
    const resultEntry = results.find(
      (r) => r.id === vote.optionId
    );
    if (resultEntry) {
      resultEntry.count++;
    }
  });

  return results;
};
`;

const afterCode = `
// voteHandler-after.ts
import type { Option, Vote, Result } from '../types';

export const tallyVotesAfter = (
  options: Option[],
  votes: Vote[]
): Result[] => {

  // 1. Create a lookup map for efficient counting
  const voteCounts = new Map<string, number>();

  // 2. Iterate through votes once to populate the map
  // This is highly efficient: O(N)
  votes.forEach(vote => {
    const currentCount = voteCounts.get(vote.optionId) || 0;
    voteCounts.set(vote.optionId, currentCount + 1);
  });

  // 3. Map options to final results using the lookup map
  // This is also efficient: O(M)
  return options.map(option => ({
    ...option,
    count: voteCounts.get(option.id) || 0,
  }));
};
`;

const CodeComparison: React.FC = () => {
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg shadow-lg p-6 mt-8 w-full">
      <h2 className="text-3xl font-bold text-cyan-400 mb-6 text-center">Refactoring for Performance & Clarity</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CodeBlock title="Before Refactor" code={beforeCode} language="typescript" />
        <CodeBlock title="After Refactor" code={afterCode} language="typescript" />
      </div>

      <div className="mt-8 text-gray-300">
        <h3 className="text-2xl font-semibold text-purple-400 mb-4">Why is the refactored version better?</h3>
        <div className="space-y-4">
          <div>
            <h4 className="font-bold text-lg text-gray-100">1. Improved Performance (Time Complexity)</h4>
            <p className="ml-4">
              The original function has a time complexity of roughly <strong className="text-pink-400">O(N * M)</strong>, where N is the number of votes and M is the number of options. This is because for every single vote, it searches the entire options array.
              The refactored function improves this dramatically to <strong className="text-green-400">O(N + M)</strong>. It iterates through the votes once to create a hash map (a very fast lookup table), and then iterates through the options once to build the final result. For large polls with thousands of votes, this is a massive performance gain.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-lg text-gray-100">2. Enhanced Readability and Intent</h4>
            <p className="ml-4">
              The refactored code more clearly separates concerns. The first loop is solely responsible for counting, and the second loop is for formatting the output. Using a <code className="bg-gray-700 text-sm p-1 rounded">Map</code> makes the intent clear: we are creating a key-value store for quick lookups. This makes the code easier to understand and maintain.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-lg text-gray-100">Would you keep this refactor in production?</h4>
            <p className="ml-4">
              <strong className="text-green-400">Absolutely.</strong> This is a standard and highly effective optimization pattern. It trades a small amount of memory (to store the <code className="bg-gray-700 text-sm p-1 rounded">Map</code>) for a significant improvement in processing time, which is a crucial trade-off for scalable applications.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodeComparison;
