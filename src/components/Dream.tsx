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
      description: 'Start with our Problem Bank explore real African community challenges to ground your idea in impact.',
      icon: Search,
      color: '#FF6B35',
    },
    {
      letter: 'R',
      title: 'Refine',
      description: 'Validate and iterate your solution using structured feedback loops tailored for grassroots innovation.',
      icon: RefreshCw,
      color: '#FF6B35',
    },
    {
      letter: 'E',
      title: 'Ethics',
      description: 'Secure community-reviewed approval to ensure your work respects local values and builds trust.',
      icon: ShieldCheck,
      color: '#FF6B35',
    },
    {
      letter: 'A',
      title: 'Analyze',
      description: 'Leverage our African-context AI for instant insights, risk assessment, and optimization guidance.',
      icon: Microscope,
      color: '#FF6B35',
    },
    {
      letter: 'M',
      title: 'Manifest',
      description: 'Prototype, test, and connect to mentors/funders for seamless scaling to real-world deployment.',
      icon: Rocket,
      color: '#FF6B35',
    },
  ];

  return (
    <section id="dream" ref={ref} className="py-24 lg:py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 lg:mb-24"
        >
          <h2 className="text-3xl lg:text-4xl font-semibold mb-4 text-[#0A2540]">How D.R.E.A.M. Works</h2>
          <p className="text-lg text-[#0A2540]/80 max-w-3xl mx-auto leading-relaxed">
            Our framework guides innovators through a seamless, sequential cycle from discovery to manifestation ensuring ethical, scalable impact.
          </p>
        </motion.div>

        {/* Sequential Timeline: Horizontal on desktop, vertical stack on mobile */}
        <div className="relative">
          {/* Connecting Lines & Background Curve */}
          <div className="hidden lg:block absolute left-0 top-1/2 h-[2px] w-full bg-gradient-to-r from-transparent via-[#FF6B35]/20 to-transparent -translate-y-1/2" />
          <div className="hidden lg:block absolute inset-0 pointer-events-none">
            <svg className="w-full h-full" viewBox="0 0 1200 300" fill="none">
              <motion.path
                initial={{ pathLength: 0, opacity: 0 }}
                animate={isInView ? { pathLength: 1, opacity: 0.3 } : {}}
                transition={{ duration: 1.5, delay: 0.5, ease: 'easeOut' }}
                d="M 0 150 Q 300 100 600 150 Q 900 200 1200 150"
                stroke="#FF6B35"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="5,5"
              />
            </svg>
          </div>

          {/* Mobile Vertical Stack */}
          <div className="lg:hidden space-y-12">
            {dreamSteps.map((step, index) => (
              <motion.div
                key={step.letter}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-center space-x-4 pl-8 relative"
              >
                {/* Step Number/Letter Bubble */}
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white border-2 border-[#FF6B35] flex items-center justify-center shadow-soft hover:shadow-warm transition-shadow duration-300">
                  <span className="text-xl font-bold text-[#0A2540]">{step.letter}</span>
                </div>
                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <step.icon className="w-5 h-5 text-[#FF6B35]" />
                    <h4 className="text-lg font-semibold text-[#0A2540]">{step.title}</h4>
                  </div>
                  <p className="text-sm text-[#0A2540]/70 leading-relaxed">{step.description}</p>
                </div>
                {/* Connector Line Below */}
                <div className={`w-[2px] h-8 bg-[#FF6B35]/20 mx-auto ${index < dreamSteps.length - 1 ? 'block' : 'hidden'}`} />
              </motion.div>
            ))}
          </div>

          {/* Desktop Horizontal Flow */}
          <div className="hidden lg:flex justify-between items-center relative h-48">
            {dreamSteps.map((step, index) => (
              <motion.div
                key={step.letter}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className={`flex flex-col items-center text-center ${index !== 0 ? 'ml-16' : ''}`}
              >
                {/* Icon/Letter Bubble */}
                <div className="relative group">
                  <div className="w-20 h-20 rounded-full bg-white border-3 border-[#FF6B35] flex flex-col items-center justify-center shadow-soft hover:shadow-warm transition-all duration-300 hover:scale-110 z-10">
                    <step.icon className="w-6 h-6 text-[#FF6B35] mb-1" />
                    <span className="text-2xl font-bold text-[#0A2540]">{step.letter}</span>
                  </div>
                  {/* Tooltip */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-white p-4 rounded-2xl shadow-xl">
                    <h4 className="font-semibold text-[#0A2540] mb-1">{step.title}</h4>
                    <p className="text-xs text-[#0A2540]/70">{step.description}</p>
                  </div>
                </div>
                {/* Step Label */}
                {index < dreamSteps.length - 1 && (
                  <div className="mt-2 text-xs text-[#0A2540]/50 font-medium">Flow to {dreamSteps[index + 1].letter}</div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mission & Vision - Responsive Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-16 lg:mt-24 grid md:grid-cols-2 gap-8 lg:gap-16 max-w-9xl mx-auto"
        >
          <div className="bg-gradient-to-br from-[#F8FAFC] to-white p-6 lg:p-8 rounded-2xl shadow-soft border border-[#FF6B35]/10">
            <h3 className="text-lg lg:text-xl font-semibold mb-3 text-[#0A2540]">Our Mission</h3>
            <p className="text-base l:text-lg text-[#0A2540]/80 leading-relaxed">
              Empower African innovators to Think, Build, and Heal by turning bold ideas into validated, scalable solutions that serve real communities.
            </p>
          </div>

          <div className="bg-gradient-to-br from-[#F8FAFC] to-white p-6 lg:p-8 rounded-2xl shadow-soft border border-[#FF6B35]/10">
            <h3 className="text-lg lg:text-xl font-semibold mb-3 text-[#0A2540]">Our Vision</h3>
            <p className="text-base l:text-lg text-[#0A2540]/80 leading-relaxed">
              An Africa where no idea is lost due to lack of tools, funding, or opportunity making the continent the world’s fastest-growing and most inclusive innovation economy by 2035.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}