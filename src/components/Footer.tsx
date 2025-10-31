import { useState } from 'react';
import { Link } from 'react-scroll';
import { MessageCircle, Twitter, Linkedin, Mail } from 'lucide-react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { supabase } from '../lib/supabase';

export default function Footer() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, handleSubmit, reset } = useForm<{ email: string }>();

  const onSubscribe = async (data: { email: string }) => {
    setIsSubmitting(true);
    try {
      const { error } = await supabase
        .from('subscribers')
        .insert([data]);

      if (error) {
        if (error.code === '23505') {
          toast.error('This email is already subscribed!');
        } else {
          throw error;
        }
      } else {
        toast.success('Successfully subscribed! Welcome to AfriFoundry.', {
          duration: 4000,
          style: {
            background: '#FFFFFF',
            color: '#0A2540',
            border: '1px solid #FF6B35',
          },
        });
        reset();
      }
    } catch (error) {
      toast.error('Something went wrong. Please try again.');
      console.error('Subscribe error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const navLinks = [
    { name: 'Home', to: 'home' },
    { name: 'About', to: 'about' },
    { name: 'Join Us', to: 'join' },
    { name: 'Team', to: 'team' },
  ];

  const offerings = [
    'Validation First',
    'Ethics Before Testing',
    'AI-Powered Analysis',
    'Mentor Network',
    'Problem Bank',

  ];

  return (
    <footer id="footer" className="bg-white border-t border-neutral pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-semibold text-primary mb-4">AfriFoundry</h3>
            <p className="text-secondary opacity-80 text-sm leading-relaxed">
              Empowering Africa's grassroots innovators to transform ideas into community-ready solutions.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-secondary mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    smooth
                    duration={500}
                    className="text-secondary opacity-70 hover:text-primary hover:opacity-100 transition-all cursor-pointer text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-secondary mb-4">What We Offer</h4>
            <ul className="space-y-2">
              {offerings.map((offering) => (
                <li key={offering} className="text-secondary opacity-70 text-sm">
                  {offering}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-secondary mb-4">Stay Connected</h4>
            <div className="flex gap-3 mb-6">
              <a
                href="https://www.whatsapp.com/channel/0029VbB1Yu07T8beQCLSJZ0I"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-neutral rounded-full hover:bg-primary hover:text-white transition-all duration-300 hover:-translate-y-1"
                aria-label="WhatsApp"
              >
                <MessageCircle size={20} />
              </a>
              <a
                href="https://twitter.com/afrifoundry"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-neutral rounded-full hover:bg-primary hover:text-white transition-all duration-300 hover:-translate-y-1"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="https://www.linkedin.com/company/afrifoundry/posts/?feedView=all"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-neutral rounded-full hover:bg-primary hover:text-white transition-all duration-300 hover:-translate-y-1"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:afrifoundry@gmail.com"
                className="p-3 bg-neutral rounded-full hover:bg-primary hover:text-white transition-all duration-300 hover:-translate-y-1"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>

            <form onSubmit={handleSubmit(onSubscribe)} className="space-y-3">
              <input
                type="email"
                {...register('email', { required: true })}
                placeholder="youremail@gmail.com"
                className="w-full px-4 py-2 rounded-lg border border-neutral focus:border-primary focus:ring-2 focus:ring-primary focus:ring-opacity-20 outline-none text-sm"
              />
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-4 py-2 bg-primary text-white rounded-lg hover:shadow-warm transition-all duration-300 hover:-translate-y-0.5 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Subscribing...' : 'Subscribe'}
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-neutral pt-8 text-center">
          <p className="text-secondary opacity-70 text-sm">
            © 2025 AfriFoundry. All rights reserved.
          </p>
        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-primary via-orange-400 to-primary"
        style={{ clipPath: 'polygon(0 50%, 10% 0, 20% 50%, 30% 0, 40% 50%, 50% 0, 60% 50%, 70% 0, 80% 50%, 90% 0, 100% 50%, 100% 100%, 0 100%)' }}
      />
    </footer>
  );
}
