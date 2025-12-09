import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import SceneSelector from './components/SceneSelector';
import ResultViewer from './components/ResultViewer';
import SignupModal from './components/SignupModal';
import { SCENE_PRESETS } from './constants';
import { AppState } from './types';
import { generatePhotoshoot } from './services/gemini';
import { Wand2 } from 'lucide-react';

// Use local mock firebase imports to resolve module errors
import { 
  auth, 
  googleProvider, 
  db, 
  signInWithPopup, 
  signOut, 
  onAuthStateChanged, 
  type User, 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  increment 
} from './firebase';

const MAX_FREE_USAGE = 5;

const App: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedPresetId, setSelectedPresetId] = useState<string | null>(SCENE_PRESETS[0].id);
  const [customPrompt, setCustomPrompt] = useState<string>('');
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  
  // Auth & Usage State
  const [user, setUser] = useState<User | null>(null);
  const [usageCount, setUsageCount] = useState<number>(0);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [isAuthInitializing, setIsAuthInitializing] = useState(true);

  // Initialize auth listener and local usage
  useEffect(() => {
    // 1. Check LocalStorage for anonymous usage
    const savedUsage = localStorage.getItem('studiogen_usage');
    if (savedUsage) setUsageCount(parseInt(savedUsage, 10));

    // 2. Setup Firebase Auth Listener
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setIsAuthInitializing(false);

      if (currentUser) {
        // Close modal if open
        setIsAuthModalOpen(false);
        
        // Ensure user exists in Firestore
        try {
            const userRef = doc(db, "users", currentUser.uid);
            const userSnap = await getDoc(userRef);
            
            if (!userSnap.exists()) {
                await setDoc(userRef, {
                    email: currentUser.email,
                    displayName: currentUser.displayName,
                    joinedAt: new Date(),
                    generationCount: 0,
                    plan: 'pro' // Defaulting to pro for this demo logic
                });
            }
        } catch (e) {
            console.error("Error creating user record:", e);
        }
      }
    });

    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    try {
        await signInWithPopup(auth, googleProvider);
    } catch (error) {
        console.error("Login failed:", error);
        setErrorMsg("Could not sign in. Please check your network or Firebase config.");
    }
  };

  const handleLogout = async () => {
    try {
        await signOut(auth);
        // We do not reset usageCount here because we revert to "Anonymous" mode, 
        // which might still have the local storage count.
    } catch (error) {
        console.error("Logout failed:", error);
    }
  };

  const handleGenerate = async () => {
    // Logic: 
    // If NOT logged in: Check local usage count < 5.
    // If Logged in: Unlimited.

    if (!user && usageCount >= MAX_FREE_USAGE) {
        setIsAuthModalOpen(true);
        return;
    }

    if (!selectedImage) return;
    
    setAppState(AppState.GENERATING);
    setErrorMsg(null);
    setResultImage(null);

    try {
      let promptToUse = customPrompt.trim();
      
      if (!promptToUse && selectedPresetId) {
        const preset = SCENE_PRESETS.find(p => p.id === selectedPresetId);
        if (preset) {
          promptToUse = preset.prompt;
        }
      }

      if (!promptToUse) {
        promptToUse = "placed on a clean professional studio background with soft lighting";
      }

      // Call API
      const generatedImage = await generatePhotoshoot(selectedImage, promptToUse);
      
      setResultImage(generatedImage);
      setAppState(AppState.SUCCESS);

      // Post-Generation Logic
      if (user) {
        // Track usage in Firestore for registered users
        try {
            const userRef = doc(db, "users", user.uid);
            await updateDoc(userRef, {
                generationCount: increment(1),
                lastGeneratedAt: new Date()
            });
        } catch (e) {
            console.error("Failed to update stats", e);
        }
      } else {
        // Track usage in LocalStorage for anonymous users
        const newCount = usageCount + 1;
        setUsageCount(newCount);
        localStorage.setItem('studiogen_usage', newCount.toString());
      }

    } catch (error) {
      console.error(error);
      setAppState(AppState.ERROR);
      setErrorMsg("Failed to generate image. Please try again.");
    }
  };

  const isGenerateDisabled = !selectedImage || appState === AppState.GENERATING || isAuthInitializing;

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 font-sans selection:bg-primary/30 pb-20">
      <Header 
        usageCount={usageCount} 
        maxFreeUsage={MAX_FREE_USAGE}
        isLoggedIn={!!user}
        userEmail={user?.email}
        onLoginClick={() => setIsAuthModalOpen(true)}
        onLogoutClick={handleLogout}
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
            Virtual Photoshoots for <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Product Photography</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Upload your transparent product PNG and instantly generate professional marketing assets in any environment using AI.
          </p>
        </div>

        {/* Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Inputs */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-white mb-4">1. Upload Product</h2>
              <ImageUploader 
                selectedImage={selectedImage} 
                onImageSelect={setSelectedImage} 
              />
            </div>

            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-white mb-4">2. Select Scene</h2>
              <SceneSelector 
                presets={SCENE_PRESETS}
                selectedPresetId={selectedPresetId}
                onSelect={(id) => {
                    setSelectedPresetId(id);
                    setCustomPrompt(''); // Clear custom if preset selected
                }}
                customPrompt={customPrompt}
                onCustomPromptChange={(val) => {
                    setCustomPrompt(val);
                    if (val) setSelectedPresetId(null); // Clear preset if custom typing
                }}
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={isGenerateDisabled}
              className={`
                w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all duration-300 shadow-lg relative overflow-hidden
                ${isGenerateDisabled 
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-primary to-indigo-600 hover:from-primary/90 hover:to-indigo-600/90 text-white shadow-primary/25 hover:shadow-primary/40 hover:scale-[1.02]'
                }
              `}
            >
              {appState === AppState.GENERATING ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Wand2 className="w-5 h-5" />
                  {(!user && usageCount >= MAX_FREE_USAGE) ? 'Upgrade to Generate' : 'Generate Photoshoot'}
                </>
              )}
            </button>
            
            {errorMsg && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-300 rounded-lg text-sm text-center">
                    {errorMsg}
                </div>
            )}
          </div>

          {/* Right Column: Preview/Result */}
          <div className="lg:col-span-8">
             <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 h-full shadow-sm flex flex-col">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-semibold text-white">Studio Result</h2>
                    {resultImage && (
                        <span className="text-xs font-mono bg-green-500/10 text-green-400 px-2 py-1 rounded">
                            GENERATED SUCCESSFULLY
                        </span>
                    )}
                </div>
                
                <div className="flex-grow flex items-center justify-center bg-black/20 rounded-xl p-4 min-h-[500px]">
                    <ResultViewer 
                        resultImage={resultImage}
                        state={appState}
                        onRegenerate={handleGenerate}
                    />
                </div>
             </div>
          </div>

        </div>
      </main>

      <SignupModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)}
        onSimulateLogin={handleLogin}
      />
    </div>
  );
};

export default App;