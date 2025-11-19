'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Check, ArrowRight, User, Mail, Phone, MessageCircle } from 'lucide-react';

interface Step {
  id: number;
  title: string;
  description: string;
  icon: React.ElementType;
}

const steps: Step[] = [
  {
    id: 1,
    title: 'Lead Captured',
    description: 'Visitor submits contact form on your website',
    icon: User,
  },
  {
    id: 2,
    title: 'AI Analysis',
    description: 'AI analyzes lead data and determines best approach',
    icon: MessageCircle,
  },
  {
    id: 3,
    title: 'Personalized Outreach',
    description: 'Automated email and SMS sent with personalized content',
    icon: Mail,
  },
  {
    id: 4,
    title: 'Follow-up Call',
    description: 'AI calling system schedules and conducts follow-up',
    icon: Phone,
  },
];

export const DemoSimulator: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [started, setStarted] = useState(false);
  const [leadData, setLeadData] = useState({
    name: 'Sarah Johnson',
    email: 'sarah.j@example.com',
    interest: 'E-commerce automation',
  });
  const [aiResponses, setAiResponses] = useState<string[]>([]);

  const startDemo = () => {
    setStarted(true);
    setCurrentStep(0);
    setAiResponses([]);
    simulateSteps();
  };

  const simulateSteps = () => {
    let step = 0;
    const interval = setInterval(() => {
      if (step < steps.length) {
        setCurrentStep(step);
        addAIResponse(step);
        step++;
      } else {
        clearInterval(interval);
      }
    }, 2000);
  };

  const addAIResponse = (stepIndex: number) => {
    const responses = [
      `📋 Lead captured: ${leadData.name} interested in ${leadData.interest}`,
      `🤖 AI detected: High-value lead with e-commerce background. Recommending personalized workflow.`,
      `✉️ Email sent: "Hi ${leadData.name.split(' ')[0]}, I noticed you're interested in e-commerce automation..."`,
      `📞 AI Call scheduled for tomorrow at 2 PM. Pre-qualified lead score: 85/100`,
    ];
    setAiResponses((prev) => [...prev, responses[stepIndex]]);
  };

  const resetDemo = () => {
    setStarted(false);
    setCurrentStep(0);
    setAiResponses([]);
  };

  return (
    <section id="demo" className="py-16 md:py-24 bg-white">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--dark-text)] mb-4">
            See It In Action
          </h2>
          <p className="text-lg md:text-xl text-[var(--accent)] max-w-3xl mx-auto">
            Watch how our AI transforms a lead into a qualified opportunity in real-time
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Demo Controls */}
          <Card className="p-6 md:p-8">
            <h3 className="text-2xl font-bold text-[var(--dark-text)] mb-6">
              Simulated Lead Data
            </h3>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-[var(--dark-text)] mb-2">
                  Name
                </label>
                <input
                  type="text"
                  value={leadData.name}
                  onChange={(e) => setLeadData({ ...leadData, name: e.target.value })}
                  disabled={started}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[var(--primary)] focus:outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--dark-text)] mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={leadData.email}
                  onChange={(e) => setLeadData({ ...leadData, email: e.target.value })}
                  disabled={started}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[var(--primary)] focus:outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--dark-text)] mb-2">
                  Interest
                </label>
                <select
                  value={leadData.interest}
                  onChange={(e) => setLeadData({ ...leadData, interest: e.target.value })}
                  disabled={started}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[var(--primary)] focus:outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
                >
                  <option>E-commerce automation</option>
                  <option>Lead nurturing</option>
                  <option>Sales optimization</option>
                  <option>Customer retention</option>
                </select>
              </div>
            </div>

            {!started ? (
              <Button size="lg" onClick={startDemo} className="w-full">
                Start Simulation
                <ArrowRight className="inline-block ml-2" size={20} />
              </Button>
            ) : (
              <Button size="lg" variant="outline" onClick={resetDemo} className="w-full">
                Reset Demo
              </Button>
            )}

            {/* Progress Steps */}
            <div className="mt-8">
              <h4 className="font-semibold text-[var(--dark-text)] mb-4">
                Automation Steps
              </h4>
              <div className="space-y-3">
                {steps.map((step, index) => {
                  const Icon = step.icon;
                  const isCompleted = started && currentStep > index;
                  const isCurrent = started && currentStep === index;

                  return (
                    <motion.div
                      key={step.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className={`flex items-start gap-3 p-3 rounded-lg transition-colors ${
                        isCurrent
                          ? 'bg-[var(--primary)]/10 border-2 border-[var(--primary)]'
                          : isCompleted
                          ? 'bg-green-50 border-2 border-green-200'
                          : 'bg-gray-50'
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                          isCompleted
                            ? 'bg-[var(--success)]'
                            : isCurrent
                            ? 'bg-[var(--primary)]'
                            : 'bg-gray-300'
                        }`}
                      >
                        {isCompleted ? (
                          <Check size={16} className="text-white" />
                        ) : (
                          <Icon size={16} className="text-white" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className={`font-semibold ${isCurrent ? 'text-[var(--primary)]' : 'text-[var(--dark-text)]'}`}>
                          {step.title}
                        </div>
                        <div className="text-sm text-[var(--accent)]">
                          {step.description}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </Card>

          {/* AI Response Output */}
          <Card className="p-6 md:p-8 bg-gray-900 text-white">
            <h3 className="text-2xl font-bold mb-6">AI System Output</h3>

            <div className="bg-black/30 rounded-lg p-4 min-h-[400px] font-mono text-sm">
              <div className="mb-2 text-green-400">$ convurta-ai --simulate</div>
              <div className="mb-4 text-gray-400">
                Initializing AI automation system...
              </div>

              <AnimatePresence>
                {aiResponses.map((response, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-3 text-green-300"
                  >
                    <span className="text-gray-500">[{new Date().toLocaleTimeString()}]</span>{' '}
                    {response}
                  </motion.div>
                ))}
              </AnimatePresence>

              {started && currentStep >= steps.length && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-6 p-4 bg-green-900/30 border border-green-500 rounded"
                >
                  <div className="text-green-400 font-bold mb-2">
                    ✅ Automation Complete!
                  </div>
                  <div className="text-sm text-gray-300">
                    Lead successfully qualified and nurtured. Expected conversion
                    probability: 75%
                  </div>
                </motion.div>
              )}

              {started && currentStep < steps.length && (
                <motion.div
                  animate={{ opacity: [1, 0.5, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="text-yellow-400"
                >
                  ● Processing step {currentStep + 1} of {steps.length}...
                </motion.div>
              )}
            </div>
          </Card>
        </div>
      </Container>
    </section>
  );
};
