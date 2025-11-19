'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Zap, Mail, CheckCircle } from 'lucide-react';

export const AutomationShowcase: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-gray-900 to-gray-800 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[var(--primary)] rounded-full filter blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[var(--success)] rounded-full filter blur-3xl" />
      </div>

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Practice What We Preach
          </h2>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            This website uses our own automation technology. Experience it firsthand!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left: Animation Demo */}
          <div>
            <Card className="bg-white text-[var(--dark-text)] p-8">
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2">
                  Real-Time Lead Capture
                </h3>
                <p className="text-[var(--accent)]">
                  Watch what happens when you submit the form →
                </p>
              </div>

              {/* Simulated Workflow */}
              <div className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500"
                >
                  <Zap className="text-blue-500 flex-shrink-0 mt-1" size={20} />
                  <div>
                    <div className="font-semibold">Instant Trigger</div>
                    <div className="text-sm text-[var(--accent)]">
                      Form submission activates automation workflow
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="flex items-start gap-3 p-4 bg-purple-50 rounded-lg border-l-4 border-purple-500"
                >
                  <Mail className="text-purple-500 flex-shrink-0 mt-1" size={20} />
                  <div>
                    <div className="font-semibold">AI Personalization</div>
                    <div className="text-sm text-[var(--accent)]">
                      Custom email generated based on your interests
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 }}
                  className="flex items-start gap-3 p-4 bg-green-50 rounded-lg border-l-4 border-green-500"
                >
                  <CheckCircle className="text-green-500 flex-shrink-0 mt-1" size={20} />
                  <div>
                    <div className="font-semibold">Lead Qualified</div>
                    <div className="text-sm text-[var(--accent)]">
                      Added to nurture sequence with follow-up scheduled
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Live Preview Box */}
              <div className="mt-6 p-4 bg-gray-900 rounded-lg text-white font-mono text-xs">
                <div className="text-green-400 mb-2">// Live automation preview</div>
                <div className="text-gray-400">
                  <span className="text-yellow-400">if</span> (formSubmitted) {'{'}
                </div>
                <div className="text-gray-400 pl-4">
                  <span className="text-blue-300">sendEmail</span>
                  <span className="text-gray-500">(</span>
                  <span className="text-green-300">'personalized-welcome'</span>
                  <span className="text-gray-500">);</span>
                </div>
                <div className="text-gray-400 pl-4">
                  <span className="text-blue-300">scheduleFollowUp</span>
                  <span className="text-gray-500">(</span>
                  <span className="text-orange-300">24</span>
                  <span className="text-gray-500">,</span>{' '}
                  <span className="text-green-300">'hours'</span>
                  <span className="text-gray-500">);</span>
                </div>
                <div className="text-gray-400 pl-4">
                  <span className="text-blue-300">updateCRM</span>
                  <span className="text-gray-500">(leadData);</span>
                </div>
                <div className="text-gray-400">{'}'}</div>
              </div>
            </Card>
          </div>

          {/* Right: Contact Form */}
          <div>
            <Card className="bg-white/10 backdrop-blur-md text-white p-8 border border-white/20">
              <h3 className="text-2xl font-bold mb-6">
                Experience Our Automation
              </h3>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert('🎉 Automation triggered! Check your email in the next 60 seconds for a personalized message from our AI.');
                }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    className="w-full px-4 py-3 bg-white/10 border-2 border-white/30 rounded-lg focus:border-[var(--primary)] focus:outline-none text-white placeholder-gray-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="john@company.com"
                    className="w-full px-4 py-3 bg-white/10 border-2 border-white/30 rounded-lg focus:border-[var(--primary)] focus:outline-none text-white placeholder-gray-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Company Size
                  </label>
                  <select
                    required
                    className="w-full px-4 py-3 bg-white/10 border-2 border-white/30 rounded-lg focus:border-[var(--primary)] focus:outline-none text-white"
                  >
                    <option value="" className="text-gray-900">
                      Select size
                    </option>
                    <option value="1-10" className="text-gray-900">
                      1-10 employees
                    </option>
                    <option value="11-50" className="text-gray-900">
                      11-50 employees
                    </option>
                    <option value="51-200" className="text-gray-900">
                      51-200 employees
                    </option>
                    <option value="200+" className="text-gray-900">
                      200+ employees
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    What interests you most?
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Tell us about your biggest sales challenge..."
                    className="w-full px-4 py-3 bg-white/10 border-2 border-white/30 rounded-lg focus:border-[var(--primary)] focus:outline-none text-white placeholder-gray-400 resize-none"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full">
                  Trigger Automation Now
                  <Zap className="inline-block ml-2" size={20} />
                </Button>

                <p className="text-xs text-center text-gray-400">
                  By submitting, you'll see our AI automation in action within 60
                  seconds
                </p>
              </form>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
};
