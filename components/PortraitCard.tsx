import React from 'react';
import { GenerationResult, GenerationStatus, PortraitStyle } from '../types';

interface PortraitCardProps {
  style: PortraitStyle;
  result?: GenerationResult;
}

export const PortraitCard: React.FC<PortraitCardProps> = ({ style, result }) => {
  const status = result?.status || GenerationStatus.IDLE;

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden shadow-lg flex flex-col h-full hover:border-zinc-700 transition-colors">
      <div className="relative aspect-[3/4] bg-zinc-950 w-full overflow-hidden group">
        {status === GenerationStatus.SUCCESS && result?.imageUrl ? (
          <>
            <img 
              src={result.imageUrl} 
              alt={style.title} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
               <a 
                 href={result.imageUrl} 
                 download={`portrait-${style.id}.png`}
                 className="inline-flex items-center justify-center w-full bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white py-2 rounded-lg text-sm font-medium transition-colors border border-white/20"
               >
                 Download High Res
               </a>
             </div>
          </>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
            {status === GenerationStatus.LOADING ? (
              <div className="flex flex-col items-center">
                 <div className="w-12 h-12 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin mb-4"></div>
                 <p className="text-indigo-400 text-sm font-medium animate-pulse">Developing...</p>
              </div>
            ) : status === GenerationStatus.ERROR ? (
              <div className="text-red-400">
                <svg className="w-10 h-10 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <p className="text-sm">Generation Failed</p>
              </div>
            ) : (
              <div className="text-zinc-600">
                <span className="text-4xl mb-3 block opacity-20">{style.icon}</span>
                <p className="text-zinc-700 text-sm uppercase tracking-wider font-bold">Waiting for input</p>
              </div>
            )}
          </div>
        )}
      </div>
      
      <div className="p-4 border-t border-zinc-800 bg-zinc-900 z-10">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-lg">{style.icon}</span>
          <h3 className="font-semibold text-zinc-100">{style.title}</h3>
        </div>
        <p className="text-xs text-zinc-500 line-clamp-1">{style.description}</p>
      </div>
    </div>
  );
};