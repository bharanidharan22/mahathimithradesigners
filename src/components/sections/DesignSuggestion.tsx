'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Heart, GlassWater, Building, PartyPopper, Sun, 
  ChevronRight, ChevronLeft, Share2, Image as ImageIcon,
  Gem, Sparkles, Scissors, Shirt, Diamond, Flower2, Package, ShoppingBag
} from 'lucide-react';
import Image from 'next/image';

const steps = ['Occasion', 'Dress Type', 'Style', 'Budget', 'Results'];

const occasions = [
  { id: 'wedding', label: 'Wedding', icon: Gem },
  { id: 'reception', label: 'Reception', icon: GlassWater },
  { id: 'engagement', label: 'Engagement', icon: Heart },
  { id: 'temple', label: 'Temple', icon: Building },
  { id: 'party', label: 'Party', icon: PartyPopper },
  { id: 'casual', label: 'Casual', icon: Sun },
];

const dressTypes = [
  { id: 'saree', label: 'Saree', icon: Sparkles },
  { id: 'lehenga', label: 'Lehenga', icon: Scissors },
  { id: 'salwar', label: 'Salwar', icon: Shirt },
  { id: 'gown', label: 'Gown', icon: Diamond },
];

const styles = [
  { id: 'floral', label: 'Floral', icon: Flower2 },
  { id: 'peacock', label: 'Peacock', icon: Sparkles },
  { id: 'traditional', label: 'Traditional', icon: Building },
  { id: 'modern', label: 'Modern', icon: Diamond },
  { id: 'stonework', label: 'Stone Work', icon: Gem },
  { id: 'zardosi', label: 'Zardosi', icon: Scissors },
  { id: 'minimal', label: 'Minimal', icon: Sun },
];

const mockResults = [
  {
    id: 1,
    title: 'Royal Peacock Bridal Work',
    priceRange: '₹12,000 - ₹15,000',
    match: 95,
    features: ['Premium Zardosi', 'Kundan Stones', 'Hand Crafted'],
    image: 'https://images.unsplash.com/photo-1584308940866-22a363717208?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 2,
    title: 'Classic Floral Elegance',
    priceRange: '₹8,000 - ₹10,000',
    match: 88,
    features: ['French Knots', 'Pearl Work', 'Intricate Details'],
    image: 'https://images.unsplash.com/photo-1605001011155-25facac046e7?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 3,
    title: 'Minimalist Contemporary',
    priceRange: '₹4,000 - ₹6,000',
    match: 82,
    features: ['Thread Work', 'Modern Motifs', 'Lightweight'],
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=800&auto=format&fit=crop',
  }
];

export default function DesignSuggestion() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selections, setSelections] = useState({
    occasion: '',
    dressType: '',
    style: '',
    budget: 15000,
  });

  const updateSelection = (key: keyof typeof selections, value: string | number) => {
    setSelections((prev) => ({ ...prev, [key]: value }));
  };

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  return (
    <section id="design-suggestion" className="py-24 bg-gradient-to-b from-[#1E2432] to-[#0D1117] relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-5xl relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-playfair font-bold mb-4 bg-gradient-to-r from-[#D4AF37] via-[#E8D48B] to-[#D4AF37] text-transparent bg-clip-text"
          >
            AI Design Suggestion
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[#B8BCC8] text-lg max-w-2xl mx-auto"
          >
            Let us recommend the perfect embroidery design for you
          </motion.p>
        </div>

        {/* Progress Bar */}
        <div className="mb-12 relative">
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-[#252B3B] -translate-y-1/2 z-0 hidden sm:block"></div>
          <div 
            className="absolute top-1/2 left-0 h-0.5 bg-[#C9A84C] -translate-y-1/2 z-0 transition-all duration-500 hidden sm:block" 
            style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
          ></div>
          
          <div className="flex justify-between relative z-10">
            {steps.map((step, index) => {
              const isCompleted = index + 1 < currentStep;
              const isCurrent = index + 1 === currentStep;
              return (
                <div key={step} className="flex flex-col items-center">
                  <div 
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold mb-2 transition-colors duration-300 ${
                      isCompleted 
                        ? 'bg-[#C9A84C] text-[#0D1117]' 
                        : isCurrent 
                          ? 'bg-[#0D1117] border-2 border-[#C9A84C] text-[#C9A84C]' 
                          : 'bg-[#252B3B] text-[#6B7280]'
                    }`}
                  >
                    {isCompleted ? <Heart size={14} className="fill-current" /> : index + 1}
                  </div>
                  <span className={`text-xs sm:text-sm ${isCurrent || isCompleted ? 'text-[#C9A84C]' : 'text-[#6B7280]'}`}>
                    {step}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Form Area */}
        <div className="bg-[#252B3B]/50 backdrop-blur-sm border border-[rgba(201,168,76,0.3)] rounded-2xl p-6 sm:p-10 min-h-[400px] flex flex-col justify-between">
          <AnimatePresence mode="wait" custom={1}>
            
            {/* Step 1: Occasion */}
            {currentStep === 1 && (
              <motion.div
                key="step1"
                custom={1}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3 }}
                className="flex-grow"
              >
                <h3 className="text-2xl font-playfair text-white mb-8 text-center">What is the occasion?</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {occasions.map((occ) => {
                    const isSelected = selections.occasion === occ.id;
                    const Icon = occ.icon;
                    return (
                      <button
                        key={occ.id}
                        onClick={() => updateSelection('occasion', occ.id)}
                        className={`flex flex-col items-center justify-center p-6 rounded-xl transition-all duration-300 hover:scale-105 ${
                          isSelected 
                            ? 'bg-[rgba(201,168,76,0.1)] border-2 border-[#C9A84C]' 
                            : 'bg-[#1E2432] border-2 border-transparent hover:border-[rgba(201,168,76,0.3)]'
                        }`}
                      >
                        <Icon size={32} className={`mb-3 ${isSelected ? 'text-[#C9A84C]' : 'text-[#B8BCC8]'}`} />
                        <span className={`font-medium ${isSelected ? 'text-[#D4AF37]' : 'text-[#B8BCC8]'}`}>{occ.label}</span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* Step 2: Dress Type */}
            {currentStep === 2 && (
              <motion.div
                key="step2"
                custom={1}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3 }}
                className="flex-grow"
              >
                <h3 className="text-2xl font-playfair text-white mb-8 text-center">Select Dress Type</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {dressTypes.map((type) => {
                    const isSelected = selections.dressType === type.id;
                    const Icon = type.icon;
                    return (
                      <button
                        key={type.id}
                        onClick={() => updateSelection('dressType', type.id)}
                        className={`flex flex-col items-center justify-center p-8 rounded-xl transition-all duration-300 hover:scale-105 ${
                          isSelected 
                            ? 'bg-[rgba(201,168,76,0.1)] border-2 border-[#C9A84C]' 
                            : 'bg-[#1E2432] border-2 border-transparent hover:border-[rgba(201,168,76,0.3)]'
                        }`}
                      >
                        <Icon size={40} className={`mb-4 ${isSelected ? 'text-[#C9A84C]' : 'text-[#B8BCC8]'}`} />
                        <span className={`font-medium ${isSelected ? 'text-[#D4AF37]' : 'text-[#B8BCC8]'}`}>{type.label}</span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* Step 3: Style */}
            {currentStep === 3 && (
              <motion.div
                key="step3"
                custom={1}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3 }}
                className="flex-grow"
              >
                <h3 className="text-2xl font-playfair text-white mb-8 text-center">Preferred Style</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {styles.map((style) => {
                    const isSelected = selections.style === style.id;
                    const Icon = style.icon;
                    return (
                      <button
                        key={style.id}
                        onClick={() => updateSelection('style', style.id)}
                        className={`flex flex-col items-center justify-center p-6 rounded-xl transition-all duration-300 hover:scale-105 ${
                          isSelected 
                            ? 'bg-[rgba(201,168,76,0.1)] border-2 border-[#C9A84C]' 
                            : 'bg-[#1E2432] border-2 border-transparent hover:border-[rgba(201,168,76,0.3)]'
                        }`}
                      >
                        <Icon size={28} className={`mb-3 ${isSelected ? 'text-[#C9A84C]' : 'text-[#B8BCC8]'}`} />
                        <span className={`font-medium text-sm ${isSelected ? 'text-[#D4AF37]' : 'text-[#B8BCC8]'}`}>{style.label}</span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* Step 4: Budget */}
            {currentStep === 4 && (
              <motion.div
                key="step4"
                custom={1}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3 }}
                className="flex-grow flex flex-col items-center justify-center"
              >
                <h3 className="text-2xl font-playfair text-white mb-12 text-center">Set Your Budget Limit</h3>
                
                <div className="w-full max-w-md">
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-[#B8BCC8]">₹1,000</span>
                    <motion.span 
                      key={selections.budget}
                      initial={{ scale: 1.2, color: '#FFFFFF' }}
                      animate={{ scale: 1, color: '#D4AF37' }}
                      className="text-3xl font-bold font-playfair text-[#D4AF37]"
                    >
                      ₹{selections.budget.toLocaleString()}
                    </motion.span>
                    <span className="text-[#B8BCC8]">₹25,000+</span>
                  </div>
                  
                  <input
                    type="range"
                    min="1000"
                    max="25000"
                    step="500"
                    value={selections.budget}
                    onChange={(e) => updateSelection('budget', parseInt(e.target.value))}
                    className="w-full h-2 bg-[#1E2432] rounded-lg appearance-none cursor-pointer accent-[#C9A84C]"
                  />
                  
                  <div className="mt-8 text-center text-[#6B7280] text-sm">
                    Drag the slider to adjust your estimated maximum budget.
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 5: Results */}
            {currentStep === 5 && (
              <motion.div
                key="step5"
                custom={1}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3 }}
                className="flex-grow"
              >
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-playfair text-[#D4AF37] mb-2">We Found Perfect Matches!</h3>
                  <p className="text-[#B8BCC8]">Based on your preferences</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {mockResults.map((result, idx) => (
                    <motion.div
                      key={result.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="bg-[#1E2432] rounded-xl overflow-hidden border border-[rgba(201,168,76,0.2)] hover:border-[#C9A84C] transition-colors group flex flex-col"
                    >
                      <div className="relative h-48 w-full">
                        <Image
                          src={result.image}
                          alt={result.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute top-2 right-2 bg-[#0D1117]/80 backdrop-blur-md px-2 py-1 rounded-full border border-[#C9A84C] text-[#C9A84C] text-xs font-bold flex items-center gap-1">
                          <Sparkles size={12} />
                          {result.match}% Match
                        </div>
                      </div>
                      
                      <div className="p-5 flex-grow flex flex-col">
                        <h4 className="font-playfair text-white text-lg mb-1">{result.title}</h4>
                        <p className="text-[#D4AF37] font-semibold mb-3">{result.priceRange}</p>
                        
                        <div className="flex flex-wrap gap-2 mb-4 mt-auto">
                          {result.features.map((feature, i) => (
                            <span key={i} className="text-[10px] uppercase tracking-wider bg-[#252B3B] text-[#B8BCC8] px-2 py-1 rounded-sm">
                              {feature}
                            </span>
                          ))}
                        </div>
                        
                        <div className="grid grid-cols-2 gap-2 mt-2">
                          <button className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg bg-[rgba(201,168,76,0.1)] text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#0D1117] transition-colors text-xs font-medium">
                            <Share2 size={14} />
                            Share
                          </button>
                          <button className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg bg-[#C9A84C] text-[#0D1117] hover:bg-[#D4AF37] transition-colors text-xs font-medium">
                            <ImageIcon size={14} />
                            View
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation */}
          <div className="mt-10 pt-6 border-t border-[rgba(201,168,76,0.1)] flex justify-between items-center">
            {currentStep > 1 && currentStep < 5 ? (
              <button
                onClick={prevStep}
                className="flex items-center gap-2 text-[#B8BCC8] hover:text-white transition-colors px-4 py-2"
              >
                <ChevronLeft size={18} />
                Back
              </button>
            ) : (
              <div></div>
            )}

            {currentStep < 4 ? (
              <button
                onClick={nextStep}
                disabled={
                  (currentStep === 1 && !selections.occasion) ||
                  (currentStep === 2 && !selections.dressType) ||
                  (currentStep === 3 && !selections.style)
                }
                className="flex items-center gap-2 bg-[#C9A84C] text-[#0D1117] hover:bg-[#D4AF37] transition-colors px-6 py-2.5 rounded-full font-semibold disabled:opacity-50 disabled:cursor-not-allowed ml-auto"
              >
                Next Step
                <ChevronRight size={18} />
              </button>
            ) : currentStep === 4 ? (
              <button
                onClick={nextStep}
                className="flex items-center gap-2 bg-gradient-to-r from-[#D4AF37] to-[#C9A84C] text-[#0D1117] hover:shadow-[0_0_15px_rgba(201,168,76,0.5)] transition-all px-8 py-3 rounded-full font-bold ml-auto"
              >
                Get Suggestions
                <Sparkles size={18} />
              </button>
            ) : (
              <button
                onClick={() => {
                  setCurrentStep(1);
                  setSelections({ occasion: '', dressType: '', style: '', budget: 15000 });
                }}
                className="flex items-center gap-2 text-[#C9A84C] hover:text-[#D4AF37] transition-colors px-4 py-2 mx-auto font-medium"
              >
                Start Over
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
