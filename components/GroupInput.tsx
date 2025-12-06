
import React from 'react';
import { GroupData } from '../types';

interface GroupInputProps {
  group: GroupData;
  index: number;
  onChange: (id: string, field: 'name' | 'rawValues', value: string) => void;
  onRemove: (id: string) => void;
  canRemove: boolean;
}

const TrashIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" {...props}>
    <path fillRule="evenodd" d="M8.75 1A2.75 2.75 0 006 3.75v.443c-.795.077-1.58.22-2.365.468a.75.75 0 10.23 1.482l.149-.046A12.705 12.705 0 014.242 6h11.516c.324 0 .641.04.95.114a.75.75 0 00.23-1.482c-.785-.248-1.57-.391-2.365-.468v-.443A2.75 2.75 0 0011.25 1h-2.5zM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4zM8.58 7.72a.75.75 0 00-1.5.06l.3 7.5a.75.75 0 101.5-.06l-.3-7.5zm4.34.06a.75.75 0 10-1.5-.06l-.3 7.5a.75.75 0 101.5.06l.3-7.5z" clipRule="evenodd" />
  </svg>
);


const GroupInput: React.FC<GroupInputProps> = ({ group, index, onChange, onRemove, canRemove }) => {
  return (
    <div className="bg-slate-900/50 p-4 rounded-md border border-slate-700/50 relative">
      <div className="flex justify-between items-center mb-2">
        <label className="text-sm font-medium text-slate-400">Group {index + 1}</label>
        {canRemove && (
          <button 
            onClick={() => onRemove(group.id)} 
            className="text-slate-500 hover:text-red-400 transition-colors"
            aria-label={`Remove ${group.name}`}
            >
            <TrashIcon className="w-5 h-5" />
          </button>
        )}
      </div>
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={group.name}
          onChange={(e) => onChange(group.id, 'name', e.target.value)}
          placeholder="Group Name (e.g., Control)"
          className="w-full sm:w-1/3 bg-slate-800 border border-slate-600 rounded-md px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
        />
        <input
          type="text"
          value={group.rawValues}
          onChange={(e) => onChange(group.id, 'rawValues', e.target.value)}
          placeholder="Enter comma-separated numbers (e.g., 2, 4, 5.5)"
          className="w-full sm:w-2/3 bg-slate-800 border border-slate-600 rounded-md px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
        />
      </div>
    </div>
  );
};

export default GroupInput;
