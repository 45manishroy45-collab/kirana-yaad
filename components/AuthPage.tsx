import React, { useState } from 'react';
import { User } from '../types';
import * as authService from '../services/authService';

interface AuthPageProps {
  onLogin: (user: User) => void;
  onSignUp: (user: User) => void;
}

const AuthForm: React.FC<{
  isLogin: boolean;
  onSubmit: (email: string, pass: string) => Promise<User>;
  onAuthSuccess: (user: User) => void;
}> = ({ isLogin, onSubmit, onAuthSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);
    try {
      const user = await onSubmit(email, password);
      onAuthSuccess(user);
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <div className="p-3 bg-red-100 text-red-700 rounded-md text-sm">{error}</div>}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm"
          placeholder="you@example.com"
        />
      </div>
      <div>
        <label htmlFor="password"className="block text-sm font-medium text-gray-700">Password</label>
        <input
          type="password"
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={6}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm"
          placeholder="••••••••"
        />
      </div>
      <button
        type="submit"
        disabled={isLoading}
        className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-green-300 disabled:cursor-wait"
      >
        {isLoading ? 'Processing...' : (isLogin ? 'Sign In' : 'Create Account')}
      </button>
    </form>
  );
}

const AuthPage: React.FC<AuthPageProps> = ({ onLogin, onSignUp }) => {
  const [isLoginView, setIsLoginView] = useState(true);

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50 p-4">
       <div className="flex items-center gap-3 mb-6">
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#2ea44f] to-[#ff8a00] flex items-center justify-center text-white font-bold text-lg shadow-lg">KY</div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Welcome to Kirana Yaad</h1>
            <p className="text-sm text-gray-500">Your smart grocery list assistant.</p>
          </div>
        </div>

      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6 sm:p-8">
        <div className="mb-6">
          <h2 className="text-center text-2xl font-bold text-gray-900">
            {isLoginView ? 'Sign in to your account' : 'Create a new account'}
          </h2>
        </div>
        
        {isLoginView ? (
          <AuthForm isLogin={true} onSubmit={authService.login} onAuthSuccess={onLogin} />
        ) : (
          <AuthForm isLogin={false} onSubmit={authService.register} onAuthSuccess={onSignUp} />
        )}
        
        <p className="mt-6 text-center text-sm text-gray-600">
          {isLoginView ? "Don't have an account?" : 'Already have an account?'}
          <button onClick={() => setIsLoginView(!isLoginView)} className="font-medium text-green-600 hover:text-green-500 ml-1">
            {isLoginView ? 'Sign Up' : 'Sign In'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default AuthPage;
