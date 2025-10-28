import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Search, RefreshCw, ShieldCheck, Microscope, Rocket } from 'lucide-react';

export default function Dream() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const dreamSteps = [
    {
      letter: 'D',
      title: 'Discover',
      description: 'Explore our Problem Bank of real African challenges',
      icon: Search,
      color: '#FF6B35',
      position: { top: '-10%', left: '45%' },
    },
    {
      letter: 'R',
      title: 'Refine',
      description: 'Validate and refine your solution approach',
      icon: RefreshCw,
      color: '#FF6B35',
      position: { top: '20%', left: '70%' },
    },
    {
      letter: 'E',
      title: 'Ethics',
      description: 'Secure community approval and ethical clearance',
      icon: ShieldCheck,
      color: '#FF6B35',
      position: { top: '75%', left: '65%' },
    },
    {
      letter: 'A',
      title: 'Analyze',
      description: 'Get AI-powered insights for African contexts',
      icon: Microscope,
      color: '#FF6B35',
      position: { top: '90%', left: '35%' },
    },
    {
      letter: 'M',
      title: 'Manifest',
      description: 'Build prototype and scale to impact',
      icon: Rocket,
      color: '#FF6B35',
      position: { top: '40%', left: '17%' },
    },
  ];

  return (
    <section id="dream" ref={ref} className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-40"
        >
          <h2 className="text-4xl font-semibold mb-4">How D.R.E.A.M. works </h2>
          <p className="text-l text-secondary opacity-100 max-w-3xl mx-auto leading-relaxed">
            Our framework transforms ideas into community-ready solutions through a structured,
            ethical, and empowering process.
          </p>
        </motion.div>

        <div className="relative h-[600px] mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(255,107,53,0.05) 0%, rgba(255,107,53,0) 70%)',
            }}
          />

          {dreamSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.letter}
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ top: step.position.top, left: step.position.left }}
              >
                <div className="relative group cursor-pointer">
                  <div
                    className="w-32 h-32 rounded-full flex flex-col items-center justify-center bg-white shadow-warm hover:shadow-xl transition-all duration-300 hover:scale-110"
                    style={{
                      border: `3px solid ${step.color}`,
                    }}
                  >
                    <Icon className="text-primary mb-2" size={32} />
                    <span className="text-3xl font-bold text-secondary">{step.letter}</span>
                  </div>

                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-48 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <div className="bg-white p-4 rounded-2xl shadow-warm text-center">
                      <h4 className="font-semibold text-secondary mb-2">{step.title}</h4>
                      <p className="text-sm text-secondary opacity-80">{step.description}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}

          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ opacity: 0.3 }}
          >
            <motion.circle
              initial={{ pathLength: 0 }}
              animate={isInView ? { pathLength: 1 } : {}}
              transition={{ duration: 2, ease: 'easeInOut' }}
              cx="50%"
              cy="50%"
              r="35%"
              fill="none"
              stroke="#FF6B35"
              strokeWidth="2"
              strokeDasharray="5,5"
            />
          </svg>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="grid md:grid-cols-2 gap-40 max-w-8xl mx-auto"
        >
          <div className="bg-gradient-to-br from-neutral to-white p-8 rounded-3xl shadow-soft">
            <h3 className="text-xl font-semibold mb-4 text-secondary">Our Mission</h3>
            <p className="text-l text-secondary opacity-100 leading-relaxed">
              Empower Africa's grassroots innovators to Think, Build, and Heal their communities
              through validated, ethical, and impactful solutions.
            </p>
          </div>

          <div className="bg-gradient-to-br from-neutral to-white p-8 rounded-3xl shadow-soft">
            <h3 className="text-xl font-semibold mb-4 text-secondary">Our Vision</h3>
            <p className="text-l text-secondary opacity-100 leading-relaxed">
              Create an inclusive innovation economy across Africa by 2035, where every idea has the
              opportunity to transform into reality.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
