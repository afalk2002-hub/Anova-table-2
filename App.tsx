
import React, { useState, useMemo, useCallback } from 'react';
import { GroupData, AnovaResults, BasicStats } from './types';
import { performAnova } from './services/anovaCalculator';
import { getAnovaInterpretation } from './services/geminiService';
import GroupInput from './components/GroupInput';
import ResultsPanel from './components/ResultsPanel';
import DetailedCalculations from './components/DetailedCalculations';
import { v4 as uuidv4 } from 'uuid';

const App: React.FC = () => {
  const [groups, setGroups] = useState<GroupData[]>([
    { id: uuidv4(), name: 'Students', rawValues: '65, 78, 82, 85, 69', values: [] },
    { id: uuidv4(), name: 'Working Professionals', rawValues: '88, 92, 95, 79, 89', values: [] },
    { id: uuidv4(), name: 'Retirees', rawValues: '75, 80, 83, 71, 77', values: [] },
  ]);
  const [results, setResults] = useState<AnovaResults | null>(null);
  const [basicStats, setBasicStats] = useState<BasicStats | null>(null);
  const [interpretation, setInterpretation] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleGroupChange = useCallback((id: string, field: 'name' | 'rawValues', value: string) => {
    setGroups(prevGroups =>
      prevGroups.map(group =>
        group.id === id ? { ...group, [field]: value } : group
      )
    );
  }, []);

  const addGroup = useCallback(() => {
    setGroups(prev => [...prev, { id: uuidv4(), name: `Group ${prev.length + 1}`, rawValues: '', values: [] }]);
  }, []);

  const removeGroup = useCallback((id: string) => {
    setGroups(prev => prev.filter(group => group.id !== id));
  }, []);

  const handleCalculate = async () => {
    setError('');
    setResults(null);
    setBasicStats(null);
    setInterpretation('');

    const parsedGroups: GroupData[] = [];
    for (const group of groups) {
      if (group.rawValues.trim() === '') {
        setError(`Error: Group '${group.name}' has no values.`);
        return;
      }
      const values = group.rawValues.split(',').map(v => parseFloat(v.trim())).filter(v => !isNaN(v));
      if (values.length < 2) {
        setError(`Error: Group '${group.name}' must have at least two valid numbers.`);
        return;
      }
      parsedGroups.push({ ...group, values });
    }
    
    if (parsedGroups.length < 2) {
      setError('Error: You need at least two groups to perform an ANOVA test.');
      return;
    }

    setIsLoading(true);
    try {
      const { anovaResults, basicStats } = performAnova(parsedGroups);
      setResults(anovaResults);
      setBasicStats(basicStats);

      const geminiInterpretation = await getAnovaInterpretation(anovaResults);
      setInterpretation(geminiInterpretation);
    } catch (e: any) {
      setError(`Calculation Error: ${e.message}`);
    } finally {
      setIsLoading(false);
    }
  };
  
  const canCalculate = useMemo(() => {
    return groups.length >= 2 && groups.every(g => g.rawValues.trim() !== '');
  }, [groups]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-300 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl font-bold text-white tracking-tight">ANOVA Calculator</h1>
          <p className="text-slate-400 mt-2">Statistical Evaluation of Group Mean Differences</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <main className="lg:col-span-7 flex flex-col gap-8">
            <section className="bg-slate-800/50 p-6 rounded-lg border border-slate-700">
              <h2 className="text-xl font-semibold text-white mb-4 border-b border-slate-700 pb-3">1. Input Data</h2>
              <div className="space-y-4">
                {groups.map((group, index) => (
                  <GroupInput
                    key={group.id}
                    group={group}
                    index={index}
                    onChange={handleGroupChange}
                    onRemove={removeGroup}
                    canRemove={groups.length > 2}
                  />
                ))}
              </div>
              <div className="mt-6 flex justify-between items-center">
                 <button onClick={addGroup} className="bg-slate-700 hover:bg-slate-600 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200">
                  Add Group
                </button>
                <button 
                  onClick={handleCalculate} 
                  disabled={!canCalculate || isLoading}
                  className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-6 rounded-md transition-colors duration-200 disabled:bg-slate-600 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Calculating...' : 'Calculate'}
                </button>
              </div>
            </section>
            
            {error && <div className="bg-red-900/50 border border-red-700 text-red-300 p-4 rounded-lg">{error}</div>}

            <ResultsPanel 
              results={results}
              interpretation={interpretation}
              isLoading={isLoading}
            />

          </main>
          <aside className="lg:col-span-5">
            <DetailedCalculations
              stats={basicStats}
              results={results}
              isLoading={isLoading}
            />
          </aside>
        </div>
      </div>
    </div>
  );
};

export default App;
