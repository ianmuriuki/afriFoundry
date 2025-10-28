import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Lightbulb, Shield, Brain, Globe, Users, Database, Wrench, TrendingUp } from 'lucide-react';

export default function WhatWeDo() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const offerings = [
    {
      icon: Lightbulb,
      title: 'Validation First',
      description: 'D.R.E.A.M. turns ideas viable through structured validation processes.',
    },
    {
      icon: Shield,
      title: 'Ethics Before Testing',
      description: 'Community approval ensures culturally sensitive and ethical innovation.',
    },
    {
      icon: Brain,
      title: 'AI-Powered Analysis',
      description: 'Instant African-context guidance tailored to local challenges and opportunities.',
    },
   
    // {
    //   icon: Database,
    //   title: 'Problem Bank',
    //   description: 'Real challenges from health, education, and innovation sectors across Africa.',
    // },
  
  ];

  return (
    <section id="what-we-do" ref={ref} className="py-32 bg-neutral">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-5 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="md:col-span-3 order-2 md:order-1"
          >
            <h2 className="text-3xl font-semibold mb-4">What We Do</h2>

            <div className="space-y-4">
              {offerings.map((offering, index) => {
                const Icon = offering.icon;
                const isExpanded = expandedIndex === index;

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="bg-white rounded-2xl shadow-soft overflow-hidden cursor-pointer hover:shadow-warm transition-all duration-300"
                    onClick={() => setExpandedIndex(isExpanded ? null : index)}
                  >
                    <div className="p-6 flex items-center gap-4">
                      <div
                        className="p-3 rounded-full"
                        style={{
                          background: 'linear-gradient(135deg, rgba(255,107,53,0.1), rgba(255,107,53,0.2))',
                        }}
                      >
                        <Icon className="text-primary" size={24} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-medium text-secondary">{offering.title}</h3>
                      </div>
                      <motion.div
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <svg
                          className="w-6 h-6 text-primary"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </motion.div>
                    </div>

                    <motion.div
                      initial={false}
                      animate={{
                        height: isExpanded ? 'auto' : 0,
                        opacity: isExpanded ? 1 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-0">
                        <p className="text-secondary opacity-80 leading-relaxed">{offering.description}</p>
                      </div>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-2 order-1 md:order-2"
          >
            <div className="sticky top-32">
              <img
                src="/images/whatwedo.jpg"
                alt="what we do"
                className="rounded-2xl shadow-soft w-full h-96 object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
