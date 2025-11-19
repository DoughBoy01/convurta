'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { Container } from '@/components/ui/Container';
import { Phone, MessageCircle, Workflow, X, TrendingUp, Clock, Users } from 'lucide-react';

interface Service {
  icon: React.ElementType;
  title: string;
  description: string;
  metrics: { label: string; value: string; icon: React.ElementType }[];
  features: string[];
}

const services: Service[] = [
  {
    icon: Phone,
    title: 'AI Calling',
    description: 'Intelligent voice automation that handles follow-up calls 24/7, qualifying leads and scheduling meetings with natural conversations.',
    metrics: [
      { label: 'Time Saved', value: '80%', icon: Clock },
      { label: 'Lead Response', value: '3x Faster', icon: TrendingUp },
      { label: 'Conversion Rate', value: '+25%', icon: Users },
    ],
    features: [
      'Natural language processing for human-like conversations',
      'Automatic lead qualification and scoring',
      'Smart scheduling and calendar integration',
      'Real-time analytics and insights',
    ],
  },
  {
    icon: MessageCircle,
    title: 'Conversational AI',
    description: 'AI-powered chat that engages visitors instantly, answers questions, and nurtures leads with personalized responses.',
    metrics: [
      { label: 'Response Time', value: 'Instant', icon: Clock },
      { label: 'Engagement', value: '+40%', icon: TrendingUp },
      { label: 'Available', value: '24/7', icon: Users },
    ],
    features: [
      'Multi-channel support (web, SMS, email)',
      'Context-aware conversations',
      'Seamless handoff to human agents',
      'Multilingual support',
    ],
  },
  {
    icon: Workflow,
    title: 'Smart Workflows',
    description: 'Automated sequences that nurture leads through personalized journeys, from first contact to closed deal.',
    metrics: [
      { label: 'Automation', value: '90%', icon: Clock },
      { label: 'Pipeline Growth', value: '+300%', icon: TrendingUp },
      { label: 'Cost Reduction', value: '60%', icon: Users },
    ],
    features: [
      'Trigger-based automation rules',
      'A/B testing for optimal performance',
      'CRM integration and sync',
      'Custom workflow builder',
    ],
  },
];

export const Services: React.FC = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  return (
    <section id="services" className="py-16 md:py-24 bg-white">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--dark-text)] mb-4">
            Powered by AI Innovation
          </h2>
          <p className="text-lg md:text-xl text-[var(--accent)] max-w-3xl mx-auto">
            Transform your sales process with three powerful automation tools that work together seamlessly
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={service.title}
                hoverable
                onClick={() => setSelectedService(service)}
                className="p-6 md:p-8 cursor-pointer group"
              >
                <div className="flex flex-col h-full">
                  {/* Icon */}
                  <div className="w-16 h-16 bg-gradient-to-br from-[var(--primary)] to-[var(--primary-hover)] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon size={32} className="text-white" />
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl md:text-2xl font-bold text-[var(--dark-text)] mb-3">
                    {service.title}
                  </h3>
                  <p className="text-[var(--accent)] mb-6 flex-grow">
                    {service.description}
                  </p>

                  {/* Quick Metrics */}
                  <div className="grid grid-cols-3 gap-2 pt-4 border-t border-gray-200">
                    {service.metrics.map((metric) => {
                      const MetricIcon = metric.icon;
                      return (
                        <div key={metric.label} className="text-center">
                          <div className="flex items-center justify-center mb-1">
                            <MetricIcon size={16} className="text-[var(--primary)]" />
                          </div>
                          <div className="text-sm font-bold text-[var(--primary)]">
                            {metric.value}
                          </div>
                          <div className="text-xs text-[var(--accent)]">
                            {metric.label}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Learn More Button */}
                  <motion.div
                    className="mt-4 text-[var(--primary)] font-semibold flex items-center justify-center md:justify-start group-hover:gap-2 transition-all"
                    whileHover={{ x: 5 }}
                  >
                    Learn More →
                  </motion.div>
                </div>
              </Card>
            );
          })}
        </div>
      </Container>

      {/* Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-8 relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
                aria-label="Close modal"
              >
                <X size={24} />
              </button>

              <div className="flex items-start gap-4 mb-6">
                {React.createElement(selectedService.icon, {
                  size: 48,
                  className: 'text-[var(--primary)]',
                })}
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-[var(--dark-text)] mb-2">
                    {selectedService.title}
                  </h3>
                  <p className="text-[var(--accent)]">{selectedService.description}</p>
                </div>
              </div>

              {/* Detailed Metrics */}
              <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-[var(--secondary)] rounded-xl">
                {selectedService.metrics.map((metric) => {
                  const MetricIcon = metric.icon;
                  return (
                    <div key={metric.label} className="text-center">
                      <MetricIcon size={24} className="text-[var(--primary)] mx-auto mb-2" />
                      <div className="text-xl md:text-2xl font-bold text-[var(--primary)] mb-1">
                        {metric.value}
                      </div>
                      <div className="text-sm text-[var(--accent)]">{metric.label}</div>
                    </div>
                  );
                })}
              </div>

              {/* Features */}
              <div>
                <h4 className="text-xl font-bold text-[var(--dark-text)] mb-4">
                  Key Features
                </h4>
                <ul className="space-y-3">
                  {selectedService.features.map((feature, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <div className="w-6 h-6 bg-[var(--success)] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg
                          className="w-4 h-4 text-white"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                      <span className="text-[var(--dark-text)]">{feature}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
