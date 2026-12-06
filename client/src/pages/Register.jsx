import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await register(name, email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create account');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-[#141414] px-4 py-20">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1600&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-black/65" />

      <div className="relative z-10 w-full max-w-md rounded-lg bg-black/80 p-8 shadow-2xl backdrop-blur-md sm:p-10">
        <h1 className="mb-2 text-3xl font-bold text-white">Create Account</h1>
        <p className="mb-6 text-sm text-zinc-400">
          Start streaming unlimited movies on Netlify.
        </p>

        {error && (
          <div className="mb-4 rounded bg-[#E50914]/20 border border-[#E50914] px-4 py-2.5 text-sm text-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              className="w-full rounded bg-zinc-800 px-4 py-3.5 text-sm text-white placeholder-zinc-400 focus:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-[#E50914]"
            />
          </div>

          <div>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="w-full rounded bg-zinc-800 px-4 py-3.5 text-sm text-white placeholder-zinc-400 focus:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-[#E50914]"
            />
          </div>

          <div>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password (min 6 characters)"
              className="w-full rounded bg-zinc-800 px-4 py-3.5 text-sm text-white placeholder-zinc-400 focus:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-[#E50914]"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded bg-[#E50914] py-3.5 text-sm font-bold text-white transition hover:bg-[#F40612] disabled:opacity-60"
          >
            {submitting ? 'Creating account...' : 'Sign Up'}
          </button>
        </form>

        <p className="mt-6 text-sm text-zinc-400">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-semibold text-white hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
