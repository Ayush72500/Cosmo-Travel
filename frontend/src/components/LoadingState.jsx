import React from 'react';
import { Loader2 } from 'lucide-react';

export default function LoadingState({ message = 'Loading details from MongoDB Atlas...' }) {
  return (
    <div className="bg-white rounded-2xl p-12 text-center border border-[#E8DFD5] flex flex-col items-center justify-center gap-3">
      <Loader2 className="w-8 h-8 text-[#C85A32] animate-spin" />
      <span className="text-xs font-semibold text-[#7C6C63]">{message}</span>
    </div>
  );
}
