import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="about"
      ref={ref}
      className="py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-5 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="md:col-span-2"
          >
            <img
              src="/images/aboutus.jpg"
              alt="about us"
              className="rounded-3xl shadow-soft w-full h-96 object-cover"
              style={{ clipPath: 'ellipse(90% 95% at 50% 50%)' }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-3"
          >
            <div
              className="bg-gradient-to-br from-white to-neutral p-8 rounded-3xl shadow-soft"
              style={{ clipPath: 'polygon(0 0, 100% 0, 100% 95%, 50% 100%, 0 95%)' }}
            >
              <h2 className="text-4xl font-semibold mb-6">About Us</h2>
              <p className="text-l leading-relaxed text-secondary opacity-100">
                <span className="text-primary font-medium">AfriFoundry</span> bridges raw ideas to community-ready solutions via{' '}
                <span className="text-primary font-medium">D.R.E.A.M.</span>, starting with our
                Problem Bank of real African challenges. We empower students, workers, and thinkers
                in health, education, and innovation ensuring no idea dies in notebooks.
              </p>

              <p className="text-l leading-relaxed text-secondary opacity-100 mt-10">
                Our platform validates grassroots innovation with ethical oversight, AI-powered
                guidance tailored to African contexts, and universal access through USSD, web, and
                WhatsApp channels.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
