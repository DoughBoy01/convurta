'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { ArrowRight, Sparkles } from 'lucide-react';
import { BackgroundBeams } from '@/components/ui/background-beams';
import { ShimmerButton } from '@/components/ui/shimmer-button';
import NumberTicker from '@/components/ui/number-ticker';
import { GradientText } from '@/components/ui/text-gradient';

export const Hero: React.FC = () => {
  const scrollToDemo = () => {
    const demoSection = document.querySelector('#demo');
    if (demoSection) {
      demoSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToServices = () => {
    const servicesSection = document.querySelector('#services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-14 md:pt-16 pb-20 md:pb-0">
      <BackgroundBeams />

      <Container className="relative z-10">
        <div className="text-center max-w-5xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 mb-6"
          >
            <Sparkles className="w-4 h-4 text-red-500" />
            <span className="text-sm font-medium text-red-700 dark:text-red-300">
              AI-Powered Sales Automation
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            className="text-5xl sm:text-6xl lg:text-7xl font-bold text-[var(--dark-text)] dark:text-white mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
          >
            Automate Follow-Ups,{' '}
            <br className="hidden sm:block" />
            <GradientText className="text-5xl sm:text-6xl lg:text-7xl font-bold">
              Convert More Sales
            </GradientText>
          </motion.h1>

          <motion.p
            className="text-xl sm:text-2xl text-[var(--accent)] dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Boost your sales by{' '}
            <span className="font-bold text-green-600 dark:text-green-400">20-30%</span> with
            AI-powered automation. Save{' '}
            <span className="font-bold text-green-600 dark:text-green-400">60-80%</span> on
            operational costs while personalizing every customer interaction.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <ShimmerButton
              onClick={scrollToDemo}
              className="text-base font-semibold px-8 py-4 shadow-xl shadow-red-500/20"
            >
              <span className="flex items-center gap-2">
                Try Live Demo
                <ArrowRight className="w-5 h-5" />
              </span>
            </ShimmerButton>

            <motion.button
              onClick={scrollToServices}
              className="px-8 py-4 text-base font-semibold rounded-lg border-2 border-[var(--primary)] text-[var(--primary)] dark:border-red-400 dark:text-red-400 hover:bg-[var(--primary)] hover:text-white dark:hover:bg-red-500 dark:hover:text-white transition-all duration-300 hover:scale-105 active:scale-95"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Learn More
            </motion.button>
          </motion.div>

          {/* Stats - Animated Numbers */}
          <motion.div
            className="grid grid-cols-3 gap-8 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
              <div className="relative bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
                <div className="text-4xl sm:text-5xl font-bold mb-2">
                  <NumberTicker value={20} className="text-[var(--primary)] dark:text-red-400" />
                  <span className="text-[var(--primary)] dark:text-red-400">-</span>
                  <NumberTicker value={30} delay={0.2} className="text-[var(--primary)] dark:text-red-400" />
                  <span className="text-[var(--primary)] dark:text-red-400">%</span>
                </div>
                <div className="text-sm font-medium text-[var(--accent)] dark:text-gray-400">
                  Sales Growth
                </div>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
              <div className="relative bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
                <div className="text-4xl sm:text-5xl font-bold mb-2">
                  <NumberTicker value={60} delay={0.1} className="text-[var(--primary)] dark:text-red-400" />
                  <span className="text-[var(--primary)] dark:text-red-400">-</span>
                  <NumberTicker value={80} delay={0.3} className="text-[var(--primary)] dark:text-red-400" />
                  <span className="text-[var(--primary)] dark:text-red-400">%</span>
                </div>
                <div className="text-sm font-medium text-[var(--accent)] dark:text-gray-400">
                  Cost Savings
                </div>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
              <div className="relative bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
                <div className="text-4xl sm:text-5xl font-bold mb-2">
                  <NumberTicker value={24} delay={0.2} className="text-[var(--primary)] dark:text-red-400" />
                  <span className="text-[var(--primary)] dark:text-red-400">/7</span>
                </div>
                <div className="text-sm font-medium text-[var(--accent)] dark:text-gray-400">
                  AI Support
                </div>
              </div>
            </div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden md:block"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8, repeat: Infinity, repeatType: 'reverse' }}
          >
            <div className="w-6 h-10 border-2 border-[var(--primary)] dark:border-red-400 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-[var(--primary)] dark:bg-red-400 rounded-full mt-2 animate-bounce" />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};
