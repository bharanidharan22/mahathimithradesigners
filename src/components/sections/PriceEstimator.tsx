'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Check, 
  IndianRupee, 
  MessageCircle, 
  Download, 
  Calculator,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

const FABRICS = [
  { id: 'silk', name: 'Silk', basePrice: 500 },
  { id: 'cotton', name: 'Cotton', basePrice: 300 },
  { id: 'velvet', name: 'Velvet', basePrice: 600 },
  { id: 'net', name: 'Net', basePrice: 400 },
  { id: 'linen', name: 'Linen', basePrice: 350 },
  { id: 'organza', name: 'Organza', basePrice: 450 },
];

const COMPLEXITIES = [
  { id: 'simple', name: 'Simple', multiplier: 1, desc: 'Basic patterns, less dense' },
  { id: 'medium', name: 'Medium', multiplier: 1.5, desc: 'Standard density, moderate details' },
  { id: 'complex', name: 'Complex', multiplier: 2, desc: 'High density, intricate patterns' },
  { id: 'expert', name: 'Expert/Heavy', multiplier: 3, desc: 'Bridal wear, full heavy work' },
];

const MACHINE_TYPES = [
  { id: 'computer', name: 'Computer Embroidery', price: 0 },
  { id: 'aari', name: 'Aari Machine', price: 500 },
  { id: 'combination', name: 'Combination Work', price: 800 },
];

const SIZES = [
  { id: 'small', name: 'Small (< 6 inch)', multiplier: 0.8 },
  { id: 'medium', name: 'Medium (6 - 12 inch)', multiplier: 1 },
  { id: 'large', name: 'Large (12 - 18 inch)', multiplier: 1.5 },
  { id: 'full', name: 'Full Coverage (18+ inch)', multiplier: 2 },
];

const THREAD_TYPES = [
  { id: 'regular', name: 'Regular Thread', price: 0 },
  { id: 'silk', name: 'Silk Thread', price: 300 },
  { id: 'metallic', name: 'Metallic/Zari', price: 500 },
];

const STONE_WORKS = [
  { id: 'none', name: 'No Stone Work', price: 0 },
  { id: 'basic', name: 'Basic Stones', price: 500 },
  { id: 'premium', name: 'Premium/Kundan', price: 1500 },
];

export default function PriceEstimator() {
  const [selections, setSelections] = useState({
    fabric: FABRICS[0],
    complexity: COMPLEXITIES[0],
    machineType: MACHINE_TYPES[0],
    size: SIZES[1],
    threadType: THREAD_TYPES[0],
    stoneWork: STONE_WORKS[0],
  });

  const [expandedSection, setExpandedSection] = useState<string | null>('fabric');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 0, exact: 0 });

  useEffect(() => {
    // Formula: (fabricBase × complexityMultiplier × sizeMultiplier) + machineType + threadType + stoneWork
    const exact = 
      (selections.fabric.basePrice * selections.complexity.multiplier * selections.size.multiplier) +
      selections.machineType.price +
      selections.threadType.price +
      selections.stoneWork.price;

    setPriceRange({
      exact,
      min: Math.floor(exact * 0.85),
      max: Math.ceil(exact * 1.15)
    });
  }, [selections]);

  const toggleSection = (section: string) => {
    setExpandedSection(prev => prev === section ? null : section);
  };

  const handleSelect = (category: string, item: any) => {
    setSelections(prev => ({ ...prev, [category]: item }));
  };

  return (
    <section id="pricing" className="py-20 bg-[#1E2432] text-white">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#252B3B] border border-[#C9A84C]/30 text-[#D4AF37] mb-6"
          >
            <Calculator className="w-5 h-5" />
            <span className="text-sm font-semibold tracking-wider uppercase">Interactive Estimator</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-bold mb-6"
          >
            <span className="bg-gradient-to-r from-[#C9A84C] via-[#E8D48B] to-[#D4AF37] bg-clip-text text-transparent">
              Price Estimator
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-[#B8BCC8] max-w-2xl mx-auto"
          >
            Get an instant estimate for your embroidery project. Configure your requirements below.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            
            {/* Step 1: Fabric */}
            <div className="bg-[#252B3B] rounded-2xl border border-[#C9A84C]/20 overflow-hidden">
              <button 
                onClick={() => toggleSection('fabric')}
                className="w-full flex items-center justify-between p-6 bg-[#252B3B] hover:bg-[#252B3B]/80 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#D4AF37] text-[#0D1117] flex items-center justify-center font-bold">1</div>
                  <h3 className="text-xl font-serif font-semibold text-white">Fabric Selection</h3>
                </div>
                {expandedSection === 'fabric' ? <ChevronUp className="text-[#B8BCC8]" /> : <ChevronDown className="text-[#B8BCC8]" />}
              </button>
              
              <AnimatePresence>
                {expandedSection === 'fabric' && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-6 pb-6"
                  >
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4 border-t border-[#C9A84C]/10">
                      {FABRICS.map(fabric => (
                        <button
                          key={fabric.id}
                          onClick={() => handleSelect('fabric', fabric)}
                          className={`relative p-4 rounded-xl border text-left transition-all ${
                            selections.fabric.id === fabric.id 
                            ? 'border-[#D4AF37] bg-[#D4AF37]/10' 
                            : 'border-[#C9A84C]/20 bg-[#1E2432] hover:border-[#D4AF37]/50'
                          }`}
                        >
                          {selections.fabric.id === fabric.id && (
                            <div className="absolute top-2 right-2 text-[#D4AF37]">
                              <Check className="w-4 h-4" />
                            </div>
                          )}
                          <div className="font-medium text-white mb-1">{fabric.name}</div>
                          <div className="text-sm text-[#B8BCC8]">Base: ₹{fabric.basePrice}</div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Step 2: Complexity */}
            <div className="bg-[#252B3B] rounded-2xl border border-[#C9A84C]/20 overflow-hidden">
              <button 
                onClick={() => toggleSection('complexity')}
                className="w-full flex items-center justify-between p-6 bg-[#252B3B] hover:bg-[#252B3B]/80 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#D4AF37] text-[#0D1117] flex items-center justify-center font-bold">2</div>
                  <h3 className="text-xl font-serif font-semibold text-white">Design Complexity</h3>
                </div>
                {expandedSection === 'complexity' ? <ChevronUp className="text-[#B8BCC8]" /> : <ChevronDown className="text-[#B8BCC8]" />}
              </button>
              
              <AnimatePresence>
                {expandedSection === 'complexity' && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-6 pb-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#C9A84C]/10">
                      {COMPLEXITIES.map(comp => (
                        <button
                          key={comp.id}
                          onClick={() => handleSelect('complexity', comp)}
                          className={`relative p-4 rounded-xl border text-left transition-all ${
                            selections.complexity.id === comp.id 
                            ? 'border-[#D4AF37] bg-[#D4AF37]/10' 
                            : 'border-[#C9A84C]/20 bg-[#1E2432] hover:border-[#D4AF37]/50'
                          }`}
                        >
                          {selections.complexity.id === comp.id && (
                            <div className="absolute top-2 right-2 text-[#D4AF37]">
                              <Check className="w-4 h-4" />
                            </div>
                          )}
                          <div className="flex justify-between items-start mb-1">
                            <div className="font-medium text-white">{comp.name}</div>
                            <div className="text-sm font-semibold text-[#D4AF37]">{comp.multiplier}x</div>
                          </div>
                          <div className="text-sm text-[#B8BCC8]">{comp.desc}</div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Step 3: Machine Type */}
            <div className="bg-[#252B3B] rounded-2xl border border-[#C9A84C]/20 overflow-hidden">
              <button 
                onClick={() => toggleSection('machine')}
                className="w-full flex items-center justify-between p-6 bg-[#252B3B] hover:bg-[#252B3B]/80 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#D4AF37] text-[#0D1117] flex items-center justify-center font-bold">3</div>
                  <h3 className="text-xl font-serif font-semibold text-white">Machine Type</h3>
                </div>
                {expandedSection === 'machine' ? <ChevronUp className="text-[#B8BCC8]" /> : <ChevronDown className="text-[#B8BCC8]" />}
              </button>
              
              <AnimatePresence>
                {expandedSection === 'machine' && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-6 pb-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-[#C9A84C]/10">
                      {MACHINE_TYPES.map(type => (
                        <button
                          key={type.id}
                          onClick={() => handleSelect('machineType', type)}
                          className={`relative p-4 rounded-xl border text-left transition-all ${
                            selections.machineType.id === type.id 
                            ? 'border-[#D4AF37] bg-[#D4AF37]/10' 
                            : 'border-[#C9A84C]/20 bg-[#1E2432] hover:border-[#D4AF37]/50'
                          }`}
                        >
                          {selections.machineType.id === type.id && (
                            <div className="absolute top-2 right-2 text-[#D4AF37]">
                              <Check className="w-4 h-4" />
                            </div>
                          )}
                          <div className="font-medium text-white mb-1">{type.name}</div>
                          <div className="text-sm text-[#B8BCC8]">+{type.price === 0 ? 'Free' : `₹${type.price}`}</div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Step 4: Size */}
            <div className="bg-[#252B3B] rounded-2xl border border-[#C9A84C]/20 overflow-hidden">
              <button 
                onClick={() => toggleSection('size')}
                className="w-full flex items-center justify-between p-6 bg-[#252B3B] hover:bg-[#252B3B]/80 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#D4AF37] text-[#0D1117] flex items-center justify-center font-bold">4</div>
                  <h3 className="text-xl font-serif font-semibold text-white">Size</h3>
                </div>
                {expandedSection === 'size' ? <ChevronUp className="text-[#B8BCC8]" /> : <ChevronDown className="text-[#B8BCC8]" />}
              </button>
              
              <AnimatePresence>
                {expandedSection === 'size' && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-6 pb-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#C9A84C]/10">
                      {SIZES.map(size => (
                        <button
                          key={size.id}
                          onClick={() => handleSelect('size', size)}
                          className={`relative p-4 rounded-xl border text-left transition-all ${
                            selections.size.id === size.id 
                            ? 'border-[#D4AF37] bg-[#D4AF37]/10' 
                            : 'border-[#C9A84C]/20 bg-[#1E2432] hover:border-[#D4AF37]/50'
                          }`}
                        >
                          {selections.size.id === size.id && (
                            <div className="absolute top-2 right-2 text-[#D4AF37]">
                              <Check className="w-4 h-4" />
                            </div>
                          )}
                          <div className="flex justify-between items-start mb-1">
                            <div className="font-medium text-white">{size.name}</div>
                            <div className="text-sm font-semibold text-[#D4AF37]">{size.multiplier}x</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Step 5: Thread Type */}
            <div className="bg-[#252B3B] rounded-2xl border border-[#C9A84C]/20 overflow-hidden">
              <button 
                onClick={() => toggleSection('thread')}
                className="w-full flex items-center justify-between p-6 bg-[#252B3B] hover:bg-[#252B3B]/80 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#D4AF37] text-[#0D1117] flex items-center justify-center font-bold">5</div>
                  <h3 className="text-xl font-serif font-semibold text-white">Thread Type</h3>
                </div>
                {expandedSection === 'thread' ? <ChevronUp className="text-[#B8BCC8]" /> : <ChevronDown className="text-[#B8BCC8]" />}
              </button>
              
              <AnimatePresence>
                {expandedSection === 'thread' && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-6 pb-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-[#C9A84C]/10">
                      {THREAD_TYPES.map(thread => (
                        <button
                          key={thread.id}
                          onClick={() => handleSelect('threadType', thread)}
                          className={`relative p-4 rounded-xl border text-left transition-all ${
                            selections.threadType.id === thread.id 
                            ? 'border-[#D4AF37] bg-[#D4AF37]/10' 
                            : 'border-[#C9A84C]/20 bg-[#1E2432] hover:border-[#D4AF37]/50'
                          }`}
                        >
                          {selections.threadType.id === thread.id && (
                            <div className="absolute top-2 right-2 text-[#D4AF37]">
                              <Check className="w-4 h-4" />
                            </div>
                          )}
                          <div className="font-medium text-white mb-1">{thread.name}</div>
                          <div className="text-sm text-[#B8BCC8]">+{thread.price === 0 ? 'Free' : `₹${thread.price}`}</div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Step 6: Stone Work */}
            <div className="bg-[#252B3B] rounded-2xl border border-[#C9A84C]/20 overflow-hidden">
              <button 
                onClick={() => toggleSection('stone')}
                className="w-full flex items-center justify-between p-6 bg-[#252B3B] hover:bg-[#252B3B]/80 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#D4AF37] text-[#0D1117] flex items-center justify-center font-bold">6</div>
                  <h3 className="text-xl font-serif font-semibold text-white">Stone Work</h3>
                </div>
                {expandedSection === 'stone' ? <ChevronUp className="text-[#B8BCC8]" /> : <ChevronDown className="text-[#B8BCC8]" />}
              </button>
              
              <AnimatePresence>
                {expandedSection === 'stone' && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-6 pb-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-[#C9A84C]/10">
                      {STONE_WORKS.map(stone => (
                        <button
                          key={stone.id}
                          onClick={() => handleSelect('stoneWork', stone)}
                          className={`relative p-4 rounded-xl border text-left transition-all ${
                            selections.stoneWork.id === stone.id 
                            ? 'border-[#D4AF37] bg-[#D4AF37]/10' 
                            : 'border-[#C9A84C]/20 bg-[#1E2432] hover:border-[#D4AF37]/50'
                          }`}
                        >
                          {selections.stoneWork.id === stone.id && (
                            <div className="absolute top-2 right-2 text-[#D4AF37]">
                              <Check className="w-4 h-4" />
                            </div>
                          )}
                          <div className="font-medium text-white mb-1">{stone.name}</div>
                          <div className="text-sm text-[#B8BCC8]">+{stone.price === 0 ? 'Free' : `₹${stone.price}`}</div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <motion.div 
                key={priceRange.exact}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-[#252B3B] p-6 rounded-2xl border border-[#C9A84C]/30 shadow-xl"
              >
                <h3 className="text-xl font-serif font-semibold text-white mb-6 text-center">Estimated Price</h3>
                
                <div className="flex flex-col items-center justify-center mb-6">
                  <div className="text-[#D4AF37] text-sm uppercase tracking-wide font-medium mb-2">Estimated Range</div>
                  <div className="text-3xl sm:text-4xl font-bold text-white flex items-center justify-center">
                    <IndianRupee className="w-6 h-6 mr-1" />
                    <span>{priceRange.min.toLocaleString('en-IN')}</span>
                    <span className="mx-2 text-[#6B7280]">-</span>
                    <IndianRupee className="w-6 h-6 mr-1" />
                    <span>{priceRange.max.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <div className="space-y-3 mb-6 pt-6 border-t border-[#C9A84C]/20 text-sm">
                  <div className="flex justify-between text-[#B8BCC8]">
                    <span>Fabric ({selections.fabric.name})</span>
                    <span>₹{selections.fabric.basePrice}</span>
                  </div>
                  <div className="flex justify-between text-[#B8BCC8]">
                    <span>Complexity ({selections.complexity.name})</span>
                    <span>x{selections.complexity.multiplier}</span>
                  </div>
                  <div className="flex justify-between text-[#B8BCC8]">
                    <span>Size ({selections.size.name})</span>
                    <span>x{selections.size.multiplier}</span>
                  </div>
                  <div className="flex justify-between text-[#B8BCC8]">
                    <span>Machine ({selections.machineType.name})</span>
                    <span>+₹{selections.machineType.price}</span>
                  </div>
                  <div className="flex justify-between text-[#B8BCC8]">
                    <span>Thread ({selections.threadType.name})</span>
                    <span>+₹{selections.threadType.price}</span>
                  </div>
                  <div className="flex justify-between text-[#B8BCC8]">
                    <span>Stone Work ({selections.stoneWork.name})</span>
                    <span>+₹{selections.stoneWork.price}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <button className="w-full py-4 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C9A84C] text-[#0D1117] font-bold text-lg flex items-center justify-center gap-2 hover:shadow-[0_0_15px_rgba(201,168,76,0.5)] transition-all">
                    <MessageCircle className="w-5 h-5" />
                    Get Exact Quote on WhatsApp
                  </button>
                  <button className="w-full py-3 rounded-xl border border-[#C9A84C]/50 text-[#E8D48B] font-medium flex items-center justify-center gap-2 hover:bg-[#C9A84C]/10 transition-colors">
                    <Download className="w-4 h-4" />
                    Download PDF Quote
                  </button>
                </div>

                <p className="text-xs text-[#6B7280] mt-6 text-center italic">
                  *Prices are estimates. Final price may vary based on specific design requirements, exact measurements, and custom additions.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
