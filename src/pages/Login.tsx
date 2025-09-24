import { useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router';
import { useAuth } from '../utlities/AuthContext';

const Login = () => {
  const [err, setErr] = useState<string>('');
  const [msg, setMsg] = useState<string>('');

  const emailRef = useRef<HTMLInputElement>(null);
  const pwdRef = useRef<HTMLInputElement>(null);

  const { login } = useAuth();

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setErr('');
    setMsg('');
    try {
      await login(emailRef.current?.value, pwdRef.current?.value);
      setMsg('Logged in successfully!');
    } catch (err) {
      setErr(err as string);
    }
  };

  return (
    <div className="bg-[#1A1A1A] min-h-screen flex justify-center items-center text-[#F5F5F5]">
      <form
        onSubmit={handleLogin}
        className="flex flex-col gap-6 p-8 bg-[#2C2C2C] rounded-2xl shadow-lg w-full max-w-md"
      >
        <h2 className="text-3xl font-bold text-[#EF4444] text-center">Login</h2>

        <input
          type="email"
          placeholder="Email"
          ref={emailRef}
          className="p-3 rounded-lg bg-[#1A1A1A] text-[#F5F5F5] border border-gray-600 focus:border-[#EF4444] outline-none"
          required
        />
        <input
          type="password"
          placeholder="Password"
          ref={pwdRef}
          className="p-3 rounded-lg bg-[#1A1A1A] text-[#F5F5F5] border border-gray-600 focus:border-[#EF4444] outline-none"
          required
        />

        <input
          type="submit"
          value="Login"
          className="p-3 bg-[#EF4444] hover:bg-[#B91C1C] text-white rounded-lg font-semibold shadow-sm hover:shadow-md transition duration-200 cursor-pointer"
        />

        {err && (
          <p className="bg-red-700 text-white p-2 rounded text-center">{err}</p>
        )}
        {msg && (
          <p className="bg-green-700 text-white p-2 rounded text-center">
            {msg} Go to{' '}
            <Link className="text-[#EF4444] hover:underline" to="/">
              Shop
            </Link>
          </p>
        )}

        <p className="text-center text-gray-400">
          Don't have an account?{' '}
          <Link className="text-[#EF4444] hover:underline" to="/register">
            Register now
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
