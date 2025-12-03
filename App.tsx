import React, { useState, useCallback } from 'react';
import { PORTRAIT_STYLES } from './constants';
import { GenerationResult, GenerationStatus } from './types';
import { generatePortraitImage } from './services/geminiService';
import { ImageUploader } from './components/ImageUploader';
import { PortraitCard } from './components/PortraitCard';
import { Button } from './components/ui/Button';

const App: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [results, setResults] = useState<Record<string, GenerationResult>>({});
  const [isGeneratingAll, setIsGeneratingAll] = useState(false);

  const handleImageSelect = useCallback((base64: string) => {
    setSelectedImage(base64);
    // Reset results when new image is uploaded
    setResults({});
  }, []);

  const generateSingleStyle = async (styleId: string, prompt: string, imageBase64: string) => {
    setResults(prev => ({
      ...prev,
      [styleId]: { styleId, status: GenerationStatus.LOADING }
    }));

    try {
      const generatedImage = await generatePortraitImage(imageBase64, prompt);
      setResults(prev => ({
        ...prev,
        [styleId]: { 
          styleId, 
          status: GenerationStatus.SUCCESS, 
          imageUrl: generatedImage 
        }
      }));
    } catch (error) {
      setResults(prev => ({
        ...prev,
        [styleId]: { 
          styleId, 
          status: GenerationStatus.ERROR, 
          error: 'Failed to generate image' 
        }
      }));
    }
  };

  const handleGenerateAll = async () => {
    if (!selectedImage) return;

    setIsGeneratingAll(true);
    
    // Initialize all as loading
    const initialResults: Record<string, GenerationResult> = {};
    PORTRAIT_STYLES.forEach(style => {
      initialResults[style.id] = { styleId: style.id, status: GenerationStatus.LOADING };
    });
    setResults(initialResults);

    // Fire requests in parallel
    const promises = PORTRAIT_STYLES.map(style => 
      generateSingleStyle(style.id, style.prompt, selectedImage)
    );

    await Promise.allSettled(promises);
    setIsGeneratingAll(false);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 pb-20">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-500/20">
              AI
            </div>
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight">Portrait Studio</h1>
              <p className="text-xs text-zinc-400">Powered by Gemini Nano Banana</p>
            </div>
          </div>
          {/* Action Button for Header (Desktop) */}
           {selectedImage && (
             <Button 
               onClick={handleGenerateAll} 
               isLoading={isGeneratingAll}
               className="hidden md:flex"
             >
               Generate All Portraits
             </Button>
           )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-zinc-200 to-zinc-500 mb-4">
            Transform Your Look
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Upload one photo and instantly get 6 professional artistic variations using advanced AI generation.
          </p>
        </div>

        {/* Input Section */}
        <ImageUploader 
          onImageSelected={handleImageSelect} 
          selectedImage={selectedImage} 
        />

        {/* Mobile Action Button */}
        {selectedImage && (
           <div className="md:hidden flex justify-center mb-10">
             <Button 
               onClick={handleGenerateAll} 
               isLoading={isGeneratingAll}
               className="w-full max-w-xs"
             >
               Generate Portraits
             </Button>
           </div>
        )}

        {/* Results Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {PORTRAIT_STYLES.map((style) => (
            <PortraitCard 
              key={style.id} 
              style={style} 
              result={results[style.id]} 
            />
          ))}
        </div>
      </main>
      
      <footer className="border-t border-zinc-900 py-8 text-center text-zinc-600 text-sm mt-10">
        <p>&copy; {new Date().getFullYear()} AI Portrait Studio. Built with Google Gemini API.</p>
      </footer>
    </div>
  );
};

export default App;