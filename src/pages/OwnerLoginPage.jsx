import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { KeyRound, Lock, ShieldCheck } from 'lucide-react';
import { OWNER_DEMO_CREDENTIALS } from '../data/siteData';
import { useBooking } from '../context/BookingContext';
import { BrandCrest } from '../components/BrandCrest';

export function OwnerLoginPage() {
  const { isOwnerAuthenticated, loginOwner } = useBooking();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (isOwnerAuthenticated) {
    return <Navigate to="/owner" replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (loginOwner(username, password)) {
      navigate('/owner', { replace: true });
    } else {
      setError('Invalid demo credentials. Use the credentials shown below.');
    }
  };

  const fillDemo = () => {
    setUsername(OWNER_DEMO_CREDENTIALS.username);
    setPassword(OWNER_DEMO_CREDENTIALS.password);
    setError('');
  };

  return (
    <div className="mx-auto flex min-h-[75vh] max-w-md items-center px-4 py-14 sm:px-6">
      <div className="w-full rounded-3xl border border-[#C79A4B]/40 bg-white p-8 shadow-lg">
        <div className="flex flex-col items-center text-center">
          <BrandCrest size="lg" />
          <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#F4EAE2] px-3 py-1 text-[11px] font-semibold tracking-wider text-[#5B1526] uppercase">
            <ShieldCheck className="h-3.5 w-3.5 text-[#C79A4B]" />
            Demo Owner Portal
          </span>
          <h1 className="mt-3 font-serif-display text-3xl font-semibold text-[#1F1719]">
            Owner Login
          </h1>
          <p className="mt-1 text-xs text-[#5E4D52]">
            Client-side demo login to view appointments &amp; booking statuses.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="owner-username"
              className="block text-xs font-semibold tracking-wider text-[#5E4D52] uppercase"
            >
              Username
            </label>
            <input
              id="owner-username"
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="triveni"
              className="mt-1.5 w-full rounded-xl border border-[#C79A4B]/40 bg-[#FBF6F1] px-4 py-2.5 text-sm text-[#1F1719] focus:border-[#5B1526] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="owner-password"
              className="block text-xs font-semibold tracking-wider text-[#5E4D52] uppercase"
            >
              Password
            </label>
            <input
              id="owner-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="mt-1.5 w-full rounded-xl border border-[#C79A4B]/40 bg-[#FBF6F1] px-4 py-2.5 text-sm text-[#1F1719] focus:border-[#5B1526] focus:outline-none"
            />
          </div>

          {error && (
            <p className="rounded-xl bg-red-50 px-3.5 py-2 text-xs font-medium text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#5B1526] px-6 py-3 text-xs font-semibold tracking-wider text-[#FBF6F1] uppercase transition hover:bg-[#3E0C18]"
          >
            <Lock className="h-3.5 w-3.5 text-[#DFBD7C]" />
            Sign In to Demo Dashboard
          </button>
        </form>

        {/* Demo Credential Helper */}
        <div className="mt-6 rounded-2xl border border-[#C79A4B]/30 bg-[#FBF6F1] p-4 text-xs text-[#5E4D52]">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-semibold text-[#5B1526]">
              <KeyRound className="h-3.5 w-3.5 text-[#C79A4B]" />
              Demo Credentials
            </span>
            <button
              type="button"
              onClick={fillDemo}
              className="font-semibold text-[#5B1526] underline decoration-[#C79A4B] underline-offset-4"
            >
              Auto-fill
            </button>
          </div>
          <p className="mt-2">
            Username: <code className="font-semibold text-[#1F1719]">{OWNER_DEMO_CREDENTIALS.username}</code>
            <br />
            Password: <code className="font-semibold text-[#1F1719]">{OWNER_DEMO_CREDENTIALS.password}</code>
          </p>
        </div>
      </div>
    </div>
  );
}
