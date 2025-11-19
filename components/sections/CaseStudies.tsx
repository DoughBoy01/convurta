'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { ChevronLeft, ChevronRight, Quote, TrendingUp } from 'lucide-react';

interface CaseStudy {
  id: number;
  company: string;
  industry: string;
  challenge: string;
  solution: string;
  results: {
    metric: string;
    before: string;
    after: string;
    improvement: string;
  }[];
  quote: string;
  author: string;
  role: string;
}

const caseStudies: CaseStudy[] = [
  {
    id: 1,
    company: 'TechStyle Commerce',
    industry: 'E-commerce',
    challenge: 'Struggling with 65% cart abandonment rate and slow follow-up response times',
    solution: 'Implemented Convurta\'s AI Calling + Conversational AI for instant recovery',
    results: [
      {
        metric: 'Cart Recovery',
        before: '15%',
        after: '45%',
        improvement: '+300%',
      },
      {
        metric: 'Response Time',
        before: '24 hours',
        after: '2 minutes',
        improvement: '720x faster',
      },
      {
        metric: 'Revenue',
        before: '$50k/mo',
        after: '$95k/mo',
        improvement: '+90%',
      },
    ],
    quote: 'Convurta transformed our abandoned cart recovery from a manual nightmare into an automated revenue machine. The ROI was visible within the first month.',
    author: 'Jennifer Martinez',
    role: 'VP of Sales',
  },
  {
    id: 2,
    company: 'Growth Solutions Inc',
    industry: 'SaaS',
    challenge: 'Sales team overwhelmed with lead qualification, missing high-value opportunities',
    solution: 'Deployed Smart Workflows with AI-powered lead scoring and nurturing',
    results: [
      {
        metric: 'Lead Qualification',
        before: '20 leads/day',
        after: '150 leads/day',
        improvement: '+650%',
      },
      {
        metric: 'Sales Cycle',
        before: '45 days',
        after: '28 days',
        improvement: '-38%',
      },
      {
        metric: 'Conversion Rate',
        before: '12%',
        after: '31%',
        improvement: '+158%',
      },
    ],
    quote: 'Our sales team went from drowning in unqualified leads to focusing only on hot prospects. Pipeline quality improved dramatically.',
    author: 'David Chen',
    role: 'Head of Growth',
  },
  {
    id: 3,
    company: 'RetailMax',
    industry: 'Retail',
    challenge: 'High customer service costs and slow response during peak seasons',
    solution: 'Integrated Conversational AI for 24/7 customer support and upselling',
    results: [
      {
        metric: 'Support Costs',
        before: '$15k/mo',
        after: '$4k/mo',
        improvement: '-73%',
      },
      {
        metric: 'Customer Satisfaction',
        before: '3.2/5',
        after: '4.7/5',
        improvement: '+47%',
      },
      {
        metric: 'Upsell Revenue',
        before: '$8k/mo',
        after: '$28k/mo',
        improvement: '+250%',
      },
    ],
    quote: 'The AI handles routine inquiries perfectly and knows exactly when to escalate to humans. Customer satisfaction scores have never been higher.',
    author: 'Sarah Williams',
    role: 'Customer Experience Director',
  },
];

export const CaseStudies: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prevIndex) => {
      const nextIndex = prevIndex + newDirection;
      if (nextIndex < 0) return caseStudies.length - 1;
      if (nextIndex >= caseStudies.length) return 0;
      return nextIndex;
    });
  };

  const handleDragEnd = (e: MouseEvent | TouchEvent | PointerEvent, { offset, velocity }: PanInfo) => {
    const swipe = swipePower(offset.x, velocity.x);

    if (swipe < -swipeConfidenceThreshold) {
      paginate(1);
    } else if (swipe > swipeConfidenceThreshold) {
      paginate(-1);
    }
  };

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(() => {
      paginate(1);
    }, 8000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const currentStudy = caseStudies[currentIndex];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--dark-text)] mb-4">
            Real Results From Real Companies
          </h2>
          <p className="text-lg md:text-xl text-[var(--accent)] max-w-3xl mx-auto">
            See how businesses like yours achieved breakthrough growth with AI automation
          </p>
        </motion.div>

        <div className="relative">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: 'spring', stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
              }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={1}
              onDragEnd={handleDragEnd}
              className="cursor-grab active:cursor-grabbing"
            >
              <Card className="p-6 md:p-10">
                <div className="grid md:grid-cols-2 gap-8">
                  {/* Left: Company Info & Quote */}
                  <div>
                    <div className="mb-6">
                      <h3 className="text-2xl md:text-3xl font-bold text-[var(--dark-text)] mb-2">
                        {currentStudy.company}
                      </h3>
                      <div className="text-[var(--primary)] font-semibold">
                        {currentStudy.industry}
                      </div>
                    </div>

                    <div className="space-y-4 mb-6">
                      <div>
                        <h4 className="font-semibold text-[var(--dark-text)] mb-1">
                          Challenge
                        </h4>
                        <p className="text-[var(--accent)]">{currentStudy.challenge}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-[var(--dark-text)] mb-1">
                          Solution
                        </h4>
                        <p className="text-[var(--accent)]">{currentStudy.solution}</p>
                      </div>
                    </div>

                    {/* Quote */}
                    <div className="bg-gradient-to-br from-[var(--primary)]/10 to-[var(--primary)]/5 rounded-xl p-6 relative">
                      <Quote className="absolute top-4 right-4 text-[var(--primary)] opacity-20" size={48} />
                      <p className="text-[var(--dark-text)] italic mb-4 relative z-10">
                        "{currentStudy.quote}"
                      </p>
                      <div className="relative z-10">
                        <div className="font-semibold text-[var(--dark-text)]">
                          {currentStudy.author}
                        </div>
                        <div className="text-sm text-[var(--accent)]">
                          {currentStudy.role}, {currentStudy.company}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right: Metrics */}
                  <div>
                    <h4 className="text-xl font-bold text-[var(--dark-text)] mb-6 flex items-center gap-2">
                      <TrendingUp className="text-[var(--success)]" />
                      Results
                    </h4>

                    <div className="space-y-6">
                      {currentStudy.results.map((result, index) => (
                        <motion.div
                          key={result.metric}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="bg-white rounded-xl p-6 shadow-md border border-gray-100"
                        >
                          <div className="text-sm font-medium text-[var(--accent)] mb-2">
                            {result.metric}
                          </div>
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <div className="text-xs text-[var(--accent)]">Before</div>
                              <div className="text-lg font-semibold text-gray-500">
                                {result.before}
                              </div>
                            </div>
                            <div className="text-2xl text-[var(--accent)]">→</div>
                            <div>
                              <div className="text-xs text-[var(--accent)]">After</div>
                              <div className="text-lg font-semibold text-[var(--dark-text)]">
                                {result.after}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="inline-block bg-[var(--success)] text-white text-sm font-bold px-3 py-1 rounded-full">
                              {result.improvement}
                            </span>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <button
            onClick={() => paginate(-1)}
            className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 w-12 h-12 bg-white rounded-full shadow-lg items-center justify-center text-[var(--primary)] hover:bg-[var(--primary)] hover:text-white transition-colors"
            aria-label="Previous case study"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={() => paginate(1)}
            className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 w-12 h-12 bg-white rounded-full shadow-lg items-center justify-center text-[var(--primary)] hover:bg-[var(--primary)] hover:text-white transition-colors"
            aria-label="Next case study"
          >
            <ChevronRight size={24} />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {caseStudies.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex
                    ? 'bg-[var(--primary)] w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to case study ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};
