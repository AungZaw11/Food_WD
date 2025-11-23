import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { getUserByEmail, updateUser, setCurrentUser } from '../utils/storage';
import { verifyPassword, isUserLockedOut, getRemainingLockoutTime } from '../utils/auth';
import { useAuth } from '../context/AuthContext';
export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [lockoutMessage, setLockoutMessage] = useState('');
  const navigate = useNavigate();
  const {
    login
  } = useAuth();
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (lockoutMessage) {
      interval = setInterval(() => {
        const user = getUserByEmail(email);
        if (user && user.lockoutTime) {
          const remaining = getRemainingLockoutTime(user.lockoutTime);
          if (remaining > 0) {
            setLockoutMessage(`Account locked. Try again in ${remaining} seconds.`);
          } else {
            setLockoutMessage('');
            setError('');
          }
        }
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [lockoutMessage, email]);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLockoutMessage('');
    if (!email || !password) {
      setError('Please enter both email and password');
      return;
    }
    const user = getUserByEmail(email);
    if (!user) {
      setError('Invalid email or password');
      return;
    }
    // Check if user is locked out
    if (isUserLockedOut(user.lockoutTime)) {
      const remaining = getRemainingLockoutTime(user.lockoutTime);
      setLockoutMessage(`Account locked. Try again in ${remaining} seconds.`);
      return;
    }
    // Verify password
    if (!verifyPassword(password, user.passwordHash)) {
      const newAttempts = user.loginAttempts + 1;
      if (newAttempts >= 3) {
        // Lock the account
        updateUser(user.id, {
          loginAttempts: newAttempts,
          lockoutTime: Date.now()
        });
        setLockoutMessage('Too many failed attempts. Account locked for 3 minutes.');
      } else {
        updateUser(user.id, {
          loginAttempts: newAttempts
        });
        setError(`Invalid email or password. ${3 - newAttempts} attempts remaining.`);
      }
      return;
    }
    // Successful login - reset attempts
    updateUser(user.id, {
      loginAttempts: 0,
      lockoutTime: null
    });
    setCurrentUser(user.id);
    login(user);
    navigate('/');
  };
  return <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-gradient-to-br from-orange-50 to-green-50 py-12 px-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome Back
          </h1>
          <p className="text-gray-600">Login to your FoodFusion account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {error}
            </div>}

          {lockoutMessage && <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg text-yellow-800 text-sm">
              {lockoutMessage}
            </div>}

          <Input label="Email" type="email" value={email} onChange={setEmail} placeholder="your@email.com" required />

          <Input label="Password" type="password" value={password} onChange={setPassword} placeholder="Enter your password" required />

          <Button type="submit" fullWidth disabled={!!lockoutMessage}>
            Login
          </Button>

          <p className="text-center text-sm text-gray-600">
            Don't have an account?{' '}
            <Link to="/register" className="text-orange-600 hover:text-orange-700 font-medium">
              Sign up
            </Link>
          </p>
        </form>
      </div>
    </div>;
}