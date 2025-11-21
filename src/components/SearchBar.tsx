import React from 'react';
import { FiSearch } from 'react-icons/fi';

export default function SearchBar({ value, onChange }: { value: string; onChange: (s: string) => void }) {
  return (
    <div className="flex items-center bg-white/6 backdrop-blur-sm px-3 py-2 rounded-full w-full max-w-lg">
      <FiSearch className="text-white/70 mr-2" />
      <input
        className="bg-transparent outline-none text-sm text-white placeholder:text-white/60 w-full"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by name or email..."
      />
    </div>
  );
}
