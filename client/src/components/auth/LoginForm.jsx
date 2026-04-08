import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { emailRules, passwordRules } from '../../utils/validators';

/**
 * Layer: React Client — Auth Components (Build Step 7)
 * Satisfies: Section 11 Form Rules, A07 (rate-limit feedback from server)
 */

const LoginForm = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ mode: 'onBlur' });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      const user = await login(data.email, data.password);
      toast.success(`Welcome back, ${user.email}!`);
      navigate('/dashboard');
    } catch (err) {
      const message =
        err.response?.data?.message || 'Login failed. Please try again.';
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      className="login-form"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label="Login form"
    >
      <div className="form-group">
        <label htmlFor="email" className="form-label">Email address</label>
        <input
          id="email"
          type="email"
          className={`form-input ${errors.email ? 'form-input--error' : ''}`}
          placeholder="you@example.com"
          autoComplete="email"
          {...register('email', emailRules)}
          aria-describedby={errors.email ? 'email-error' : undefined}
          aria-invalid={!!errors.email}
        />
        {errors.email && (
          <span id="email-error" className="form-error" role="alert">
            {errors.email.message}
          </span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="password" className="form-label">Password</label>
        <input
          id="password"
          type="password"
          className={`form-input ${errors.password ? 'form-input--error' : ''}`}
          placeholder="••••••••"
          autoComplete="current-password"
          {...register('password', passwordRules)}
          aria-describedby={errors.password ? 'password-error' : undefined}
          aria-invalid={!!errors.password}
        />
        {errors.password && (
          <span id="password-error" className="form-error" role="alert">
            {errors.password.message}
          </span>
        )}
      </div>

      <button
        id="login-submit-btn"
        type="submit"
        className="btn btn--primary btn--full"
        disabled={isSubmitting}
        aria-busy={isSubmitting}
      >
        {isSubmitting ? 'Signing in…' : 'Sign In'}
      </button>
    </form>
  );
};

export default LoginForm;
