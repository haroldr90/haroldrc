import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface PasswordProtectedProps {
  children: React.ReactNode;
  projectId: string;
  correctPassword: string;
}

export function PasswordProtected({ children, projectId, correctPassword }: PasswordProtectedProps) {
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState('');
  const [isShaking, setIsShaking] = useState(false);

  // Check if user is already authenticated for this project
  useEffect(() => {
    const authKey = `project_auth_${projectId}`;
    const storedAuth = sessionStorage.getItem(authKey);
    if (storedAuth === correctPassword) {
      setIsAuthenticated(true);
    }
  }, [projectId, correctPassword]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password === correctPassword) {
      const authKey = `project_auth_${projectId}`;
      sessionStorage.setItem(authKey, password);
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Incorrect password');
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);
      setPassword('');
    }
  };

  if (isAuthenticated) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-md w-full"
      >
        <div className="text-center mb-12">
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="mx-auto mb-6 text-[#2B2A2C]"
            >
              <path
                d="M19 11H5C3.89543 11 3 11.8954 3 13V20C3 21.1046 3.89543 22 5 22H19C20.1046 22 21 21.1046 21 20V13C21 11.8954 20.1046 11 19 11Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M7 11V7C7 5.67392 7.52678 4.40215 8.46447 3.46447C9.40215 2.52678 10.6739 2 12 2C13.3261 2 14.5979 2.52678 15.5355 3.46447C16.4732 4.40215 17 5.67392 17 7V11"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>
          
          <h1 className="text-3xl font-light tracking-tight mb-3" style={{ color: '#2B2A2C' }}>
            Password Protected
          </h1>
          <p className="text-sm text-black/60 tracking-wide">
            This project is password protected. Please enter the password to view.
          </p>
        </div>

        <AnimatePresence mode="wait">
          <motion.form
            key={isShaking ? 'shaking' : 'static'}
            animate={isShaking ? {
              x: [0, -10, 10, -10, 10, 0],
              transition: { duration: 0.5 }
            } : {}}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div>
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError('');
                }}
                placeholder="Enter password"
                className="w-full px-6 py-4 bg-white border border-black/10 rounded-lg focus:outline-none focus:border-[#435670] transition-colors duration-300 text-base"
                style={{ color: '#2B2A2C' }}
                autoFocus
              />
              <AnimatePresence>
                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-red-500 text-sm mt-2"
                  >
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <button
              type="submit"
              className="w-full px-6 py-4 bg-[#2B2A2C] text-white rounded-lg hover:bg-[#435670] transition-colors duration-300 text-sm font-medium tracking-wide uppercase"
            >
              Enter
            </button>
          </motion.form>
        </AnimatePresence>

        <div className="mt-8 text-center">
          <a
            href="/"
            className="text-sm text-black/50 hover:text-[#435670] transition-colors duration-300 tracking-wide"
          >
            ← Back to Portfolio
          </a>
        </div>
      </motion.div>
    </div>
  );
}
