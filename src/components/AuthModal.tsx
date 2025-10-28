
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Eye, EyeOff } from 'lucide-react';
import { useForm, FieldError, UseFormRegisterReturn } from 'react-hook-form'; // Import UseFormRegisterReturn and FieldError
import toast from 'react-hot-toast';
import { supabase } from '../lib/supabase.ts'; 

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface LoginFormData {
  email: string;
  password: string;
}

// Updated SignupFormData to include username and selectedRole
interface SignupFormData extends LoginFormData {
  confirmPassword: string;
  username: string;
  selectedRole: 'innovator' | 'mentor'; 
}

// Interface for the InputField component's props
interface InputFieldProps {
    id: string;
    label: string;
    type: string;
    register: UseFormRegisterReturn; // Type from react-hook-form
    errors: FieldError | undefined; // Type from react-hook-form
    placeholder: string;
    isPassword?: boolean;
    showPassword?: boolean;
    togglePassword?: () => void;
}

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // State for password visibility toggles
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);


  const loginForm = useForm<LoginFormData>();
  const signupForm = useForm<SignupFormData>({
    // Set default value for the role
    defaultValues: { selectedRole: 'innovator' }
  });

  const handleLogin = async (data: LoginFormData) => {
    setIsSubmitting(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      });

      if (error) throw error;

      toast.success('Welcome back!');
      onClose();
    } catch (error: any) {
      const errorMessage = error.message || 'Login failed. Check your credentials.';
      toast.error(errorMessage);
      console.error('Login error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSignup = async (data: SignupFormData) => {
    if (data.password !== data.confirmPassword) {
      toast.error('Passwords do not match!');
      return;
    }

    setIsSubmitting(true);
    try {
      // 1. SIGN UP the user
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
      });

      if (authError) throw authError;

      // 2. UPDATE the profile row (The trigger creates the row; we update the details)
      if (authData.user) {
        const { error: profileError } = await supabase
          .from('profiles')
          .update({ 
            username: data.username,
            role: data.selectedRole,
            full_name: data.username // Using username as full_name for now
          })
          .eq('id', authData.user.id);
          
        if (profileError) {
          // Log error but don't prevent the user from continuing as the auth record is good
          console.error('Profile update error:', profileError);
          toast.error('Account created, but could not save profile details.');
        }
      }

      toast.success('Account created! Please check your email to verify.');
      onClose();
    } catch (error: any) {
      const errorMessage = error.message || 'Signup failed. Please try again.';
      toast.error(errorMessage);
      console.error('Signup error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // InputField component, now typed with InputFieldProps
  const InputField: React.FC<InputFieldProps> = ({ 
    id, 
    label, 
    type, 
    register, 
    errors, 
    placeholder, 
    isPassword = false, 
    showPassword, 
    togglePassword 
  }) => (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-secondary mb-2">
        {label}
      </label>
      <div className="relative">
        <input
          // Conditional type for password visibility
          type={isPassword && showPassword ? 'text' : type}
          id={id}
          {...register}
          className="w-full px-4 py-3 rounded-xl border border-neutral focus:border-primary focus:ring-2 focus:ring-primary focus:ring-opacity-20 outline-none transition-all pr-12"
          placeholder={placeholder}
        />
        {isPassword && (
          <button
            type="button"
            onClick={togglePassword}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary hover:text-primary transition-colors p-1"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        )}
      </div>
      {errors && (
        <p className="text-primary text-sm mt-1">{errors.message}</p>
      )}
    </div>
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black bg-opacity-40 z-50 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 relative">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 text-secondary hover:text-primary transition-colors"
                aria-label="Close modal"
              >
                <X size={24} />
              </button>

              <div className="mb-8">
                <h2 className="text-3xl font-semibold mb-2 text-primary">
                  {isLogin ? 'Welcome Back' : 'Join AfriFoundry'}
                </h2>
                <p className="text-secondary opacity-80">
                  {isLogin ? 'Sign in to continue your journey' : 'Create an account to shape the future of Africa'}
                </p>
              </div>

              {isLogin ? (
                <form onSubmit={loginForm.handleSubmit(handleLogin)} className="space-y-5">
                  <InputField
                    id="login-email"
                    label="Email"
                    type="email"
                    register={loginForm.register('email', { required: 'Email is required' })}
                    errors={loginForm.formState.errors.email}
                    placeholder="your.email@example.com"
                  />
                  
                  <InputField
                    id="login-password"
                    label="Password"
                    type="password"
                    register={loginForm.register('password', { required: 'Password is required' })}
                    errors={loginForm.formState.errors.password}
                    placeholder="Enter your password"
                    isPassword={true}
                    showPassword={showLoginPassword}
                    togglePassword={() => setShowLoginPassword(!showLoginPassword)}
                  />

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 bg-primary text-white rounded-full font-medium hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Signing in...' : 'Sign In'}
                  </button>
                </form>
              ) : (
                <form onSubmit={signupForm.handleSubmit(handleSignup)} className="space-y-5">
                  <InputField
                    id="signup-username"
                    label="Username"
                    type="text"
                    register={signupForm.register('username', { 
                        required: 'Username is required',
                        pattern: {
                            value: /^[a-zA-Z0-9_]{3,16}$/,
                            message: '3-16 characters, letters, numbers, or _'
                        }
                    })}
                    errors={signupForm.formState.errors.username}
                    placeholder="unique_innovator_name"
                  />

                  <div>
                    <label htmlFor="signup-role" className="block text-sm font-medium text-secondary mb-2">
                      I want to join as a
                    </label>
                    <select
                      id="signup-role"
                      {...signupForm.register('selectedRole')}
                      className="w-full px-4 py-3 rounded-xl border border-neutral bg-white focus:border-primary focus:ring-2 focus:ring-primary focus:ring-opacity-20 outline-none transition-all"
                    >
                      <option value="innovator">Innovator (Submit ideas)</option>
                      <option value="mentor">Mentor (Provide guidance)</option>
                    </select>
                  </div>
                  
                  <InputField
                    id="signup-email"
                    label="Email"
                    type="email"
                    register={signupForm.register('email', { required: 'Email is required' })}
                    errors={signupForm.formState.errors.email}
                    placeholder="your.email@example.com"
                  />

                  <InputField
                    id="signup-password"
                    label="Password"
                    type="password"
                    register={signupForm.register('password', {
                      required: 'Password is required',
                      minLength: { value: 6, message: 'Password must be at least 6 characters' },
                    })}
                    errors={signupForm.formState.errors.password}
                    placeholder="Create a password"
                    isPassword={true}
                    showPassword={showSignupPassword}
                    togglePassword={() => setShowSignupPassword(!showSignupPassword)}
                  />

                  <InputField
                    id="confirm-password"
                    label="Confirm Password"
                    type="password"
                    register={signupForm.register('confirmPassword', { required: 'Please confirm your password' })}
                    errors={signupForm.formState.errors.confirmPassword}
                    placeholder="Confirm your password"
                    isPassword={true}
                    showPassword={showConfirmPassword}
                    togglePassword={() => setShowConfirmPassword(!showConfirmPassword)}
                  />

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 bg-primary text-white rounded-full font-medium hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Creating account...' : 'Create Account'}
                  </button>
                </form>
              )}

              <div className="mt-6 text-center">
                <button
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-secondary hover:text-primary transition-colors text-sm font-medium"
                >
                  {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
