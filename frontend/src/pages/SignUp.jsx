import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Compass, User, Mail, Lock, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { signUp } from '../services/api';

export default function SignUp() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setErrorMsg('Password must be at least 6 characters long');
      return;
    }

    setLoading(true);

    try {
      const { ok, data } = await signUp(fullName, email, password);

      if (ok && data.success) {
        localStorage.setItem('token', data.data.token);
        localStorage.setItem('user', JSON.stringify(data.data));
        setSuccessMsg(true);
        setTimeout(() => {
          navigate('/');
          window.location.reload();
        }, 1200);
      } else {
        setErrorMsg(data.message || 'Signup failed. Please try again.');
      }
    } catch (err) {
      console.error('Sign Up Error:', err);
      setErrorMsg('Unable to connect to server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-3xl p-8 border border-[#E8DFD5] shadow-lg space-y-6">
        
        {/* Brand header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-full bg-[#C85A32] text-white flex items-center justify-center mx-auto shadow-md">
            <Compass className="w-6 h-6" />
          </div>
          <h1 className="font-serif-heading text-2xl sm:text-3xl font-bold text-[#2C1810]">
            Create an Account
          </h1>
          <p className="text-xs sm:text-sm text-[#7C6C63]">
            Join Cosmo Travel and start exploring India.
          </p>
        </div>

        {successMsg ? (
          <div className="p-6 bg-[#FAF6F0] rounded-2xl border border-[#C85A32]/30 text-center space-y-2 animate-fade-in">
            <CheckCircle2 className="w-8 h-8 text-[#C85A32] mx-auto" />
            <h3 className="font-bold text-[#2C1810] text-base">Account Created Successfully</h3>
            <p className="text-xs text-[#7C6C63]">Redirecting to home page...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {errorMsg && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs font-semibold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Full Name */}
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#7C6C63] flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-[#C85A32]" /> Full Name
              </label>
              <input
                type="text"
                required
                placeholder="Aarav Sharma"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-[#FAF6F0] border border-[#E8DFD5] rounded-xl px-4 py-3 text-sm text-[#2C1810] focus:outline-none focus:border-[#C85A32]"
              />
            </div>

            {/* Email */}
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#7C6C63] flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-[#C85A32]" /> Email
              </label>
              <input
                type="email"
                required
                placeholder="aarav@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#FAF6F0] border border-[#E8DFD5] rounded-xl px-4 py-3 text-sm text-[#2C1810] focus:outline-none focus:border-[#C85A32]"
              />
            </div>

            {/* Password */}
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#7C6C63] flex items-center gap-1">
                <Lock className="w-3.5 h-3.5 text-[#C85A32]" /> Password
              </label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#FAF6F0] border border-[#E8DFD5] rounded-xl px-4 py-3 text-sm text-[#2C1810] focus:outline-none focus:border-[#C85A32]"
              />
            </div>

            {/* Confirm Password */}
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#7C6C63] flex items-center gap-1">
                <Lock className="w-3.5 h-3.5 text-[#C85A32]" /> Confirm Password
              </label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-[#FAF6F0] border border-[#E8DFD5] rounded-xl px-4 py-3 text-sm text-[#2C1810] focus:outline-none focus:border-[#C85A32]"
              />
            </div>

            {/* Create Account Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#C85A32] hover:bg-[#B04B26] text-white font-semibold py-3 px-4 rounded-xl shadow-md transition-all text-sm mt-2 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Creating Account...</span>
                </>
              ) : (
                <span>Create Account</span>
              )}
            </button>
          </form>
        )}

        {/* Footer Link */}
        <div className="text-center text-xs text-[#7C6C63] pt-4 border-t border-[#F2ECE4]">
          Already have an account?{' '}
          <Link to="/signin" className="text-[#C85A32] font-semibold hover:underline">
            Sign In
          </Link>
        </div>

      </div>
    </div>
  );
}
