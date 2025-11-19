'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { DollarSign, TrendingUp, Clock } from 'lucide-react';

interface ROIData {
  monthlyLeads: number;
  avgDealValue: number;
  currentFollowUpCost: number;
}

export const ROICalculator: React.FC = () => {
  const [data, setData] = useState<ROIData>({
    monthlyLeads: 100,
    avgDealValue: 500,
    currentFollowUpCost: 2000,
  });

  const [results, setResults] = useState({
    currentRevenue: 0,
    withConvurta: 0,
    savings: 0,
    additionalRevenue: 0,
  });

  useEffect(() => {
    // Calculate ROI
    const conversionRate = 0.15; // 15% baseline
    const conversionRateWithAI = 0.20; // 20% with AI (25% improvement)

    const currentRevenue = data.monthlyLeads * conversionRate * data.avgDealValue;
    const revenueWithAI = data.monthlyLeads * conversionRateWithAI * data.avgDealValue;
    const costSavings = data.currentFollowUpCost * 0.7; // 70% cost reduction
    const additionalRevenue = revenueWithAI - currentRevenue;

    setResults({
      currentRevenue,
      withConvurta: revenueWithAI,
      savings: costSavings,
      additionalRevenue,
    });
  }, [data]);

  const chartData = [
    {
      name: 'Current',
      Revenue: Math.round(results.currentRevenue),
      Costs: data.currentFollowUpCost,
    },
    {
      name: 'With Convurta',
      Revenue: Math.round(results.withConvurta),
      Costs: Math.round(data.currentFollowUpCost - results.savings),
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-white">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--dark-text)] mb-4">
            Calculate Your ROI
          </h2>
          <p className="text-lg md:text-xl text-[var(--accent)] max-w-3xl mx-auto">
            See how much you could save and earn with automated follow-ups
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Inputs */}
          <Card className="p-6 md:p-8">
            <h3 className="text-2xl font-bold text-[var(--dark-text)] mb-6">
              Your Current Metrics
            </h3>

            <div className="space-y-6">
              {/* Monthly Leads */}
              <div>
                <label className="flex justify-between items-center mb-2">
                  <span className="text-[var(--dark-text)] font-medium">
                    Monthly Leads
                  </span>
                  <span className="text-[var(--primary)] font-bold text-lg">
                    {data.monthlyLeads}
                  </span>
                </label>
                <input
                  type="range"
                  min="10"
                  max="1000"
                  step="10"
                  value={data.monthlyLeads}
                  onChange={(e) =>
                    setData({ ...data, monthlyLeads: parseInt(e.target.value) })
                  }
                  className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                  style={{
                    background: `linear-gradient(to right, var(--primary) 0%, var(--primary) ${
                      (data.monthlyLeads / 1000) * 100
                    }%, #e5e7eb ${(data.monthlyLeads / 1000) * 100}%, #e5e7eb 100%)`,
                  }}
                />
                <div className="flex justify-between text-xs text-[var(--accent)] mt-1">
                  <span>10</span>
                  <span>1000</span>
                </div>
              </div>

              {/* Average Deal Value */}
              <div>
                <label className="flex justify-between items-center mb-2">
                  <span className="text-[var(--dark-text)] font-medium">
                    Average Deal Value ($)
                  </span>
                  <span className="text-[var(--primary)] font-bold text-lg">
                    ${data.avgDealValue}
                  </span>
                </label>
                <input
                  type="range"
                  min="100"
                  max="10000"
                  step="100"
                  value={data.avgDealValue}
                  onChange={(e) =>
                    setData({ ...data, avgDealValue: parseInt(e.target.value) })
                  }
                  className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                  style={{
                    background: `linear-gradient(to right, var(--primary) 0%, var(--primary) ${
                      (data.avgDealValue / 10000) * 100
                    }%, #e5e7eb ${(data.avgDealValue / 10000) * 100}%, #e5e7eb 100%)`,
                  }}
                />
                <div className="flex justify-between text-xs text-[var(--accent)] mt-1">
                  <span>$100</span>
                  <span>$10,000</span>
                </div>
              </div>

              {/* Current Follow-up Cost */}
              <div>
                <label className="flex justify-between items-center mb-2">
                  <span className="text-[var(--dark-text)] font-medium">
                    Monthly Follow-up Costs ($)
                  </span>
                  <span className="text-[var(--primary)] font-bold text-lg">
                    ${data.currentFollowUpCost}
                  </span>
                </label>
                <input
                  type="range"
                  min="500"
                  max="10000"
                  step="100"
                  value={data.currentFollowUpCost}
                  onChange={(e) =>
                    setData({
                      ...data,
                      currentFollowUpCost: parseInt(e.target.value),
                    })
                  }
                  className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                  style={{
                    background: `linear-gradient(to right, var(--primary) 0%, var(--primary) ${
                      (data.currentFollowUpCost / 10000) * 100
                    }%, #e5e7eb ${(data.currentFollowUpCost / 10000) * 100}%, #e5e7eb 100%)`,
                  }}
                />
                <div className="flex justify-between text-xs text-[var(--accent)] mt-1">
                  <span>$500</span>
                  <span>$10,000</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Results */}
          <div className="space-y-6">
            {/* Chart */}
            <Card className="p-6 md:p-8">
              <h3 className="text-xl font-bold text-[var(--dark-text)] mb-4">
                Revenue & Cost Comparison
              </h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip
                    formatter={(value) => `$${value.toLocaleString()}`}
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend />
                  <Bar dataKey="Revenue" fill="var(--success)" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="Costs" fill="var(--primary)" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            {/* Metrics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <motion.div
                className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4 border-2 border-green-200"
                whileHover={{ scale: 1.05 }}
              >
                <DollarSign className="text-[var(--success)] mb-2" size={24} />
                <div className="text-2xl font-bold text-[var(--success)]">
                  ${Math.round(results.savings).toLocaleString()}
                </div>
                <div className="text-sm text-green-700 font-medium">
                  Monthly Savings
                </div>
              </motion.div>

              <motion.div
                className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl p-4 border-2 border-red-200"
                whileHover={{ scale: 1.05 }}
              >
                <TrendingUp className="text-[var(--primary)] mb-2" size={24} />
                <div className="text-2xl font-bold text-[var(--primary)]">
                  ${Math.round(results.additionalRevenue).toLocaleString()}
                </div>
                <div className="text-sm text-red-700 font-medium">
                  Extra Revenue
                </div>
              </motion.div>

              <motion.div
                className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 border-2 border-blue-200"
                whileHover={{ scale: 1.05 }}
              >
                <Clock className="text-blue-600 mb-2" size={24} />
                <div className="text-2xl font-bold text-blue-600">
                  70%
                </div>
                <div className="text-sm text-blue-700 font-medium">
                  Time Saved
                </div>
              </motion.div>
            </div>

            {/* Total Impact */}
            <Card className="p-6 bg-gradient-to-br from-[var(--primary)] to-[var(--primary-hover)] text-white">
              <div className="text-center">
                <div className="text-sm font-medium mb-2 opacity-90">
                  Total Monthly Impact
                </div>
                <div className="text-4xl md:text-5xl font-bold mb-2">
                  ${Math.round(results.savings + results.additionalRevenue).toLocaleString()}
                </div>
                <div className="text-sm opacity-90">
                  That's ${(Math.round(results.savings + results.additionalRevenue) * 12).toLocaleString()}/year!
                </div>
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
};
