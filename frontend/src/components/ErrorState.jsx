import React from 'react';
import { AlertCircle } from 'lucide-react';

export default function ErrorState({ title = 'No results found', message = 'Try searching with a different term.', onClear }) {
  return (
    <div className="bg-white rounded-2xl p-12 text-center border border-[#E8DFD5] space-y-4">
      <AlertCircle className="w-8 h-8 text-[#C85A32] mx-auto" />
      <h3 className="font-serif-heading text-xl font-bold text-[#2C1810]">
        {title}
      </h3>
      <p className="text-sm text-[#7C6C63] max-w-md mx-auto">
        {message}
      </p>
      {onClear && (
        <button
          onClick={onClear}
          className="px-5 py-2.5 bg-[#C85A32] text-white rounded-xl text-sm font-semibold hover:bg-[#B04B26] transition-colors shadow-sm inline-flex items-center gap-2"
        >
          Clear Search
        </button>
      )}
    </div>
  );
}
