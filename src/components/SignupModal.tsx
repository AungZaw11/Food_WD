import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Modal } from './Modal';
import { Input } from './Input';
import { Button } from './Button';
import { getUserByEmail, saveUser, setCurrentUser } from '../utils/storage';
import { hashPassword } from '../utils/auth';
import { useAuth } from '../context/AuthContext';
interface SignupModalProps {
  isOpen: boolean;
  onClose: () => void;
}
export function SignupModal({
  isOpen,
  onClose
}: SignupModalProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const {
    login
  } = useAuth();
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!firstName || !lastName || !email || !password) {
      setError('All fields are required');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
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
    onClose();
    navigate('/');
  };
  return <Modal isOpen={isOpen} onClose={onClose} title="Join FoodFusion">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
            {error}
          </div>}

        <Input label="First Name" value={firstName} onChange={setFirstName} required />

        <Input label="Last Name" value={lastName} onChange={setLastName} required />

        <Input label="Email" type="email" value={email} onChange={setEmail} required />

        <Input label="Password" type="password" value={password} onChange={setPassword} required />

        <Button type="submit" fullWidth>
          Create Account
        </Button>

        <p className="text-sm text-center text-gray-600">
          Already have an account?{' '}
          <button type="button" onClick={() => {
          onClose();
          navigate('/login');
        }} className="text-orange-600 hover:text-orange-700 font-medium">
            Login
          </button>
        </p>
      </form>
    </Modal>;
}