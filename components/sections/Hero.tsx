'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  const scrollToDemo = () => {
    const demoSection = document.querySelector('#demo');
    if (demoSection) {
      demoSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-[80vh] md:min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-gray-50 to-red-50 pt-14 md:pt-16 pb-20 md:pb-0">
      <Container>
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center md:text-left z-10"
          >
            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[var(--dark-text)] mb-4 md:mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Automate Follow-Ups,{' '}
              <span className="text-[var(--primary)]">Convert More Sales</span>
            </motion.h1>

            <motion.p
              className="text-lg sm:text-xl text-[var(--accent)] mb-6 md:mb-8 max-w-2xl mx-auto md:mx-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Boost your sales by <strong className="text-[var(--success)]">20-30%</strong> with
              AI-powered automation. Save <strong className="text-[var(--success)]">60-80%</strong> on
              operational costs while personalizing every customer interaction.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <Button size="lg" pulse onClick={scrollToDemo}>
                Try Live Demo
                <ArrowRight className="inline-block ml-2" size={20} />
              </Button>
              <Button variant="outline" size="lg" onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}>
                Learn More
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="mt-8 md:mt-12 grid grid-cols-3 gap-4 max-w-lg mx-auto md:mx-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              <div className="text-center md:text-left">
                <div className="text-2xl sm:text-3xl font-bold text-[var(--primary)]">20-30%</div>
                <div className="text-xs sm:text-sm text-[var(--accent)]">Sales Growth</div>
              </div>
              <div className="text-center md:text-left">
                <div className="text-2xl sm:text-3xl font-bold text-[var(--primary)]">60-80%</div>
                <div className="text-xs sm:text-sm text-[var(--accent)]">Cost Savings</div>
              </div>
              <div className="text-center md:text-left">
                <div className="text-2xl sm:text-3xl font-bold text-[var(--primary)]">24/7</div>
                <div className="text-xs sm:text-sm text-[var(--accent)]">AI Support</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Animation */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden md:block"
          >
            <WorkflowAnimation />
          </motion.div>
        </div>
      </Container>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden md:block"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8, repeat: Infinity, repeatType: 'reverse' }}
      >
        <div className="w-6 h-10 border-2 border-[var(--primary)] rounded-full flex justify-center">
          <div className="w-1 h-3 bg-[var(--primary)] rounded-full mt-2 animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
};

// Workflow Animation Component
const WorkflowAnimation: React.FC = () => {
  const steps = [
    { label: 'Lead Captured', color: '#fe4d39', delay: 0 },
    { label: 'AI Analysis', color: '#28a745', delay: 0.5 },
    { label: 'Personalized Outreach', color: '#fe4d39', delay: 1 },
    { label: 'Sale Closed', color: '#28a745', delay: 1.5 },
  ];

  return (
    <div className="relative w-full h-96 flex items-center justify-center">
      <svg className="w-full h-full" viewBox="0 0 400 400">
        {/* Connection Lines */}
        {steps.map((_, index) => {
          if (index < steps.length - 1) {
            const y = 80 + index * 90;
            return (
              <motion.line
                key={`line-${index}`}
                x1="200"
                y1={y + 30}
                x2="200"
                y2={y + 60}
                stroke="#fe4d39"
                strokeWidth="3"
                strokeDasharray="5,5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{
                  duration: 1,
                  delay: steps[index].delay + 0.5,
                  repeat: Infinity,
                  repeatDelay: 2,
                }}
              />
            );
          }
          return null;
        })}

        {/* Workflow Steps */}
        {steps.map((step, index) => {
          const y = 80 + index * 90;
          return (
            <g key={step.label}>
              <motion.circle
                cx="200"
                cy={y}
                r="30"
                fill={step.color}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  duration: 0.5,
                  delay: step.delay,
                  repeat: Infinity,
                  repeatDelay: 2,
                }}
              />
              <motion.text
                x="200"
                y={y + 50}
                textAnchor="middle"
                fill="#343a40"
                fontSize="14"
                fontWeight="600"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: 0.5,
                  delay: step.delay + 0.3,
                  repeat: Infinity,
                  repeatDelay: 2,
                }}
              >
                {step.label}
              </motion.text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
