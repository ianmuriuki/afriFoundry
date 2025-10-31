import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Linkedin } from 'lucide-react';

export default function Team() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const team = [
    {
      name: 'Mark Gakuya',
      role: 'Founder & CEO',
      bio: 'Visionary leader from Kenya, scaling African talents.',
      image: '/images/mark.jpg',
      linkedin: 'https://www.linkedin.com/in/markgakuya?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
    },

    {
      name: 'Dennis Karani',
      role: 'Chief Operating Officer',
      bio: 'Builds validation system, manages cohort & partner operations.',
      image: '/images/karani.jpg',
      linkedin: 'https://www.linkedin.com/in/karani-njoroge-d/',
    },

    {
      name: 'Fredrick Ondara',
      role: 'Chief Technical Officer',
      bio: 'Heads Techinical architecture, AI Copilot & platform backend.',
      image: '/images/fred.jpg',
      linkedin: 'https://www.linkedin.com/in/fredrick-ondara-617570339/c',
    },
    
    // TODO ....WANNA ADD MORE MEMBERS TO THE COMPANYS WEBSITE, HERE IS THE PLACE

  ];

  return (
    <section id="team" ref={ref} className="py-32 bg-neutral">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl font-semibold mb-6">Our Founders</h2>
          <p className="text-l text-secondary opacity-80 max-w-3xl mx-auto">
            Meet the passionate leaders driving Africa's innovation revolution
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-12 items-start">
          {team.map((member, index) => {
            const offset = index % 2 === 0 ? 'md:mt-0' : 'md:mt-16';
            return (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`${offset} bg-white rounded-3xl shadow-soft overflow-hidden hover:shadow-warm transition-all duration-300 hover:-translate-y-2`}
              >
                <div className="relative">
                  <div
                    className="absolute inset-0 bg-gradient-to-b from-transparent to-white"
                    style={{ clipPath: 'polygon(0 60%, 100% 80%, 100% 100%, 0 100%)' }}
                  />
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-80 object-cover"
                  />
                </div>

                <div className="p-6 -mt-12 relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-semibold text-secondary">{member.name}</h3>
                      <p className="text-primary font-medium">{member.role}</p>
                    </div>
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-gradient-to-br from-neutral to-white rounded-full shadow-soft hover:shadow-warm transition-all duration-300 hover:-translate-y-1 group"
                      aria-label={`Visit ${member.name}'s LinkedIn profile`}
                    >
                      <Linkedin className="text-primary group-hover:scale-110 transition-transform" size={20} />
                    </a>
                  </div>
                  <p className="text-secondary opacity-80 leading-relaxed">{member.bio}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
