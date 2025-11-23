import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { getUserByEmail, saveUser, setCurrentUser } from '../utils/storage';
import { hashPassword } from '../utils/auth';
import { useAuth } from '../context/AuthContext';
export function RegisterPage() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const {
    login
  } = useAuth();
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!firstName || !lastName || !email || !password || !confirmPassword) {
      setError('All fields are required');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    const existingUser = getUserByEmail(email);
    if (existingUser) {
      setError('Email already registered');
      return;
    }
    const newUser = {
      id: Date.now().toString(),
      firstName,
      lastName,
      email,
      passwordHash: hashPassword(password),
      loginAttempts: 0,
      lockoutTime: null
    };
    saveUser(newUser);
    setCurrentUser(newUser.id);
    login(newUser);
    navigate('/');
  };
  return <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-gradient-to-br from-orange-50 to-green-50 py-12 px-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Join FoodFusion
          </h1>
          <p className="text-gray-600">Create your account to get started</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {error}
            </div>}

          <div className="grid grid-cols-2 gap-4">
            <Input label="First Name" value={firstName} onChange={setFirstName} required />
            <Input label="Last Name" value={lastName} onChange={setLastName} required />
          </div>

          <Input label="Email" type="email" value={email} onChange={setEmail} placeholder="your@email.com" required />

          <Input label="Password" type="password" value={password} onChange={setPassword} placeholder="At least 6 characters" required />

          <Input label="Confirm Password" type="password" value={confirmPassword} onChange={setConfirmPassword} placeholder="Re-enter your password" required />

          <Button type="submit" fullWidth>
            Create Account
          </Button>

          <p className="text-center text-sm text-gray-600">
            Already have an account?{' '}
            <Link to="/login" className="text-orange-600 hover:text-orange-700 font-medium">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>;
}