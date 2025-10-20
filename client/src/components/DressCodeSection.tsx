import { motion } from 'framer-motion';

import guestsImage from "@assets/3d19562a-9b12-49b1-8de5-10dea1b2f291_1760702376923.png";
import principalSponsorsImage from "@assets/image_1760702400883.png";

const DressCodeSection = () => {
  return (
    <motion.section 
      id="dresscode" 
      className="section-pastel-blue py-12 px-4 relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 7.5 }}
    >
      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16 relative"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 7.8 }}
        >
          <h2 className="font-display italic text-gold mb-8 text-[48px]" data-testid="text-dresscode-title">
            Attire Guide
          </h2>
        </motion.div>

        {/* Modern Dress Code Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Principal Sponsors */}
          <motion.div 
            className="group"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 8.1 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="bg-card/30 border border-border rounded-xl p-8 shadow-soft hover-elegant transition-all duration-500 h-full relative">
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.6, delay: 8.3 }}
                >
                  <div className="mb-6 relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent rounded-2xl"></div>
                    <h3 className="text-xl font-display font-medium text-foreground mb-4 relative z-10">
                      FOR ENTOURAGE
                    </h3>
                    <p className="text-sm text-foreground/80 mb-3">(Principal Sponsors & Wedding Party)</p>
                  </div>
                </motion.div>
                <motion.img 
                  src={principalSponsorsImage}
                  alt="Entourage attire guide"
                  className="w-full max-w-md mx-auto object-contain rounded-2xl shadow-md group-hover:shadow-lg transition-shadow duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 8.5 }}
                />
                <div className="mt-6 space-y-3">
                  <div>
                    <p className="text-sm font-semibold text-foreground/90 mb-1">Kindly wear</p>
                    <p className="text-xs text-foreground/70">Burgundy and Navy Blue attire</p>
                    <div className="flex justify-center gap-3 mt-2">
                      <div className="w-10 h-10 rounded-full border-2 border-border shadow-md" style={{ backgroundColor: '#800020' }}></div>
                      <div className="w-10 h-10 rounded-full border-2 border-border shadow-md" style={{ backgroundColor: '#000080' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Guests */}
          <motion.div 
            className="group"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 8.4 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="bg-card/30 border border-border rounded-xl p-8 shadow-soft hover-elegant transition-all duration-500 h-full relative">
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.6, delay: 8.6 }}
                >
                  <div className="mb-6 relative">
                    <div className="absolute inset-0 bg-gradient-to-l from-primary/10 to-transparent rounded-2xl"></div>
                    <h3 className="text-xl font-display font-medium text-foreground mb-4 relative z-10">
                      FOR GUESTS
                    </h3>
                  </div>
                </motion.div>
                <motion.img 
                  src={guestsImage}
                  alt="Guests attire guide"
                  className="w-full max-w-md mx-auto object-contain rounded-2xl shadow-md group-hover:shadow-lg transition-shadow duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 8.8 }}
                />
                <div className="mt-6 space-y-3">
                  <div>
                    <p className="text-sm font-semibold text-foreground/90 mb-1">Semi-Formal Attire</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground/90 mb-1">Gentlemen</p>
                    <p className="text-xs text-foreground/70">Polo or long sleeves with slacks</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground/90 mb-1">Ladies</p>
                    <p className="text-xs text-foreground/70">Dresses, skirts, or elegant coordinates in soft or neutral tones</p>
                    <div className="flex justify-center gap-3 mt-2">
                      <div className="w-10 h-10 rounded-full border-2 border-border shadow-md" style={{ backgroundColor: '#F5F5DC' }}></div>
                      <div className="w-10 h-10 rounded-full border-2 border-border shadow-md" style={{ backgroundColor: '#E8E8E8' }}></div>
                      <div className="w-10 h-10 rounded-full border-2 border-border shadow-md" style={{ backgroundColor: '#D4C5B0' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Additional Guidelines */}
        <motion.div
          className="bg-white/5 border border-primary/20 rounded-2xl p-8 max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 9.0 }}
        >
          <h3 className="text-2xl font-display text-foreground text-center mb-8">Additional Guidelines</h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Entourage */}
            <div className="bg-card/20 rounded-xl p-6">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-gold mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="text-base font-display font-semibold text-foreground mb-2">
                    Entourage
                  </h4>
                  <p className="text-sm text-foreground/70">
                    Kindly wear Burgundy and Navy Blue attire.
                  </p>
                </div>
              </div>
            </div>

            {/* Guests - Semi-Formal */}
            <div className="bg-card/20 rounded-xl p-6">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-gold mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="text-base font-display font-semibold text-foreground mb-2">Guests/Visitors</h4>
                  <p className="text-sm text-foreground/70">Please come in Semi-Formal Attire.</p>
                </div>
              </div>
            </div>

            {/* Gentlemen */}
            <div className="bg-card/20 rounded-xl p-6">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-gold mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="text-base font-display font-semibold text-foreground mb-2">Gentlemen</h4>
                  <p className="text-sm text-foreground/70">Polo or long sleeves with slacks.</p>
                </div>
              </div>
            </div>

            {/* Ladies */}
            <div className="bg-card/20 rounded-xl p-6">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-gold mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="text-base font-display font-semibold text-foreground mb-2">Ladies</h4>
                  <p className="text-sm text-foreground/70">Dresses, skirts, or elegant coordinates in soft or neutral tones.</p>
                </div>
              </div>
            </div>

            {/* No white colors */}
            <div className="bg-card/20 rounded-xl p-6">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-gold mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="text-base font-display font-semibold text-foreground mb-2">
                    No white colors
                  </h4>
                  <p className="text-sm text-foreground/70">
                    Kindly avoid wearing white, as this color is reserved for the bride.
                  </p>
                </div>
              </div>
            </div>

            {/* Respectful attire */}
            <div className="bg-card/20 rounded-xl p-6">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-gold mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="text-base font-display font-semibold text-foreground mb-2">
                    Let's celebrate love in style and elegance!
                  </h4>
                  <p className="text-sm text-foreground/70">
                    Kindly ensure your attire is respectful and appropriate for a religious ceremony.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </motion.section>
  );
};

export default DressCodeSection;