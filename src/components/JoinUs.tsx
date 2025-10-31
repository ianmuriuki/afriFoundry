import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { supabase } from '../lib/supabase';
import { MessageCircle, Twitter, Linkedin, Smartphone, Globe, MessageSquare } from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  idea: string;
  platform: string;
}

export default function JoinUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      const { error } = await supabase
        .from('submissions')
        .insert([data]);

      if (error) throw error;

      toast.success('Your idea has been submitted! We\'ll be in touch soon.', {
        duration: 5000,
        style: {
          background: '#FFFFFF',
          color: '#0A2540',
          border: '1px solid #FF6B35',
        },
      });
      reset();
    } catch (error) {
      toast.error('Something went wrong. Please try again.', {
        duration: 4000,
      });
      console.error('Submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="join"
      ref={ref}
      className="py-32 bg-white relative overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M100 0 L150 50 L100 100 L50 50 Z' fill='%23FF6B35' opacity='0.1'/%3E%3C/svg%3E")`,
          backgroundSize: '100px 100px',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-semibold mb-6">Join the AfriFoundry</h2>
            <p className="text-l text-secondary opacity-90 mb-8 leading-relaxed">
              Validate your idea today submit via our form for AI analysis and mentor matching.
              Together, we'll transform your vision into community ready solutions.
            </p>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-medium mb-4 text-secondary">Connect With Us</h3>
                <div className="flex gap-7">
                  <a
                    href="https://www.whatsapp.com/channel/0029VbB1Yu07T8beQCLSJZ0I"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 bg-gradient-to-br from-neutral to-white rounded-full shadow-soft hover:shadow-warm transition-all duration-300 hover:-translate-y-1 group"
                  >
                    <MessageCircle className="text-primary group-hover:scale-110 transition-transform" size={28} />
                  </a>
                  <a
                    href="https://twitter.com/afrifoundry"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 bg-gradient-to-br from-neutral to-white rounded-full shadow-soft hover:shadow-warm transition-all duration-300 hover:-translate-y-1 group"
                  >
                    <Twitter className="text-primary group-hover:scale-110 transition-transform" size={28} />
                  </a>
                  <a
                    href="https://www.linkedin.com/company/afrifoundry/posts/?feedView=all"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 bg-gradient-to-br from-neutral to-white rounded-full shadow-soft hover:shadow-warm transition-all duration-300 hover:-translate-y-1 group"
                  >
                    <Linkedin className="text-primary group-hover:scale-110 transition-transform" size={28} />
                  </a>
                </div>
              </div>

              <div className="bg-gradient-to-br from-neutral to-white p-6 rounded-3xl shadow-soft">
                <h4 className="font-semibold text-secondary mb-3">Why Join AfriFoundry?</h4>
                <ul className="space-y-2 text-secondary opacity-80">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Free validation and mentorship support</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Access to real community challenges</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>AI-powered guidance for African contexts</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Direct connections to funders and incubators</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="bg-gradient-to-br from-white to-neutral p-8 rounded-2xl shadow-warm "
              style={{
                clipPath: 'polygon(0 0, 100% 0, 100% 95%, 95% 100%, 0 100%)',
              }}
            >
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-secondary mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    {...register('name', { required: 'Name is required' })}
                    className="w-full px-4 py-3 rounded-xl border border-neutral focus:border-primary focus:ring-2 focus:ring-primary focus:ring-opacity-20 outline-none transition-all duration-300"
                    placeholder="Enter your full name"
                  />
                  {errors.name && (
                    <p className="text-primary text-sm mt-1">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-secondary mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address',
                      },
                    })}
                    className="w-full px-4 py-3 rounded-xl border border-neutral focus:border-primary focus:ring-2 focus:ring-primary focus:ring-opacity-20 outline-none transition-all duration-300"
                    placeholder="youremail@example.com"
                  />
                  {errors.email && (
                    <p className="text-primary text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="idea" className="block text-sm font-medium text-secondary mb-2">
                    Your Idea
                  </label>
                  <textarea
                    id="idea"
                    rows={5}
                    {...register('idea', {
                      required: 'Please describe your idea',
                      minLength: { value: 50, message: 'Please provide at least 50 characters' },
                    })}
                    className="w-full px-4 py-3 rounded-xl border border-neutral focus:border-primary focus:ring-2 focus:ring-primary focus:ring-opacity-20 outline-none transition-all duration-300 resize-none"
                    placeholder="Describe your innovation idea and how it addresses a community challenge..."
                  />
                  {errors.idea && (
                    <p className="text-primary text-sm mt-1">{errors.idea.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="platform" className="block text-sm font-medium text-secondary mb-2">
                    Preferred Platform
                  </label>
                  <div className="relative">
                    <select
                      id="platform"
                      {...register('platform', { required: 'Please select a platform' })}
                      className="w-full px-4 py-3 rounded-xl border border-neutral focus:border-primary focus:ring-2 focus:ring-primary focus:ring-opacity-20 outline-none transition-all duration-300 appearance-none cursor-pointer"
                    >
                      <option value="">Select your preferred platform</option>
                      <option value="Web">Web</option>
                      <option value="USSD">USSD</option>
                      <option value="WhatsApp">WhatsApp</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                  {errors.platform && (
                    <p className="text-primary text-sm mt-1">{errors.platform.message}</p>
                  )}

                  <div className="flex gap-3 mt-3">
                    <div className="flex items-center gap-1 text-xs text-secondary opacity-70">
                      <Globe size={16} />
                      <span>Web</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-secondary opacity-70">
                      <Smartphone size={16} />
                      <span>USSD</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-secondary opacity-70">
                      <MessageSquare size={16} />
                      <span>WhatsApp</span>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-gradient-to-r from-primary to-orange-500 text-white rounded-full font-medium text-lg hover:shadow-warm transition-all duration-300 hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                >
                  {isSubmitting ? 'Submitting...' : 'Validate Now'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
