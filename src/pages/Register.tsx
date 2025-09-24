import { useRef, useState, type FormEvent } from "react";
import { Link } from "react-router";
import { addUser } from "../services/userServices";
import type { Usertype as User } from "../types/userTypes";

const Register = () => {
  const emailRef = useRef<HTMLInputElement>(null);
  const pwdRef = useRef<HTMLInputElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const bdateRef = useRef<HTMLInputElement>(null);
  const confRef = useRef<HTMLInputElement>(null);

  const [err, setErr] = useState<string>("");
  const [msg, setMsg] = useState<string>("");

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault();
    try {
      if (
        !nameRef.current?.value ||
        !emailRef.current?.value ||
        !pwdRef.current?.value ||
        !confRef.current?.value
      ) {
        setErr("Missing required fields");
        return;
      }

      if (pwdRef.current?.value !== confRef.current?.value) {
        setErr("Passwords do not match");
        return;
      }

      const user: User = {
        name: nameRef.current?.value,
        email: emailRef.current?.value,
        password: pwdRef.current?.value,
        birthDate: bdateRef.current?.value
          ? new Date(bdateRef.current?.value)
          : undefined,
      };

      await addUser(user);
      setMsg("Registered successfully!");
      setErr("");
    } catch (err) {
      console.error(err);
      setErr("Error registering user");
    }
  };

  return (
    <div className="bg-[#1A1A1A] min-h-screen flex justify-center items-center text-[#F5F5F5]">
      <form
        onSubmit={handleRegister}
        className="flex flex-col gap-6 p-8 bg-[#2C2C2C] rounded-2xl shadow-lg w-full max-w-md"
      >
        <h2 className="text-3xl font-bold text-[#EF4444] text-center">
          Register
        </h2>

        <input
          type="text"
          placeholder="Name"
          ref={nameRef}
          className="p-3 rounded-lg bg-[#1A1A1A] border border-gray-600 focus:border-[#EF4444] outline-none text-[#F5F5F5]"
        />
        <input
          type="email"
          placeholder="Email"
          ref={emailRef}
          className="p-3 rounded-lg bg-[#1A1A1A] border border-gray-600 focus:border-[#EF4444] outline-none text-[#F5F5F5]"
        />
        <input
          type="password"
          placeholder="Password"
          ref={pwdRef}
          className="p-3 rounded-lg bg-[#1A1A1A] border border-gray-600 focus:border-[#EF4444] outline-none text-[#F5F5F5]"
        />
        <input
          type="password"
          placeholder="Confirm Password"
          ref={confRef}
          className="p-3 rounded-lg bg-[#1A1A1A] border border-gray-600 focus:border-[#EF4444] outline-none text-[#F5F5F5]"
        />
        <input
          type="date"
          placeholder="Birth Date"
          ref={bdateRef}
          className="p-3 rounded-lg bg-[#1A1A1A] border border-gray-600 focus:border-[#EF4444] outline-none text-[#F5F5F5]"
        />

        <button
          type="submit"
          className="p-3 bg-[#EF4444] hover:bg-[#B91C1C] rounded-lg text-white font-semibold shadow-md transition duration-200"
        >
          Register
        </button>

        {err && (
          <p className="bg-red-600 p-2 rounded text-white text-center">{err}</p>
        )}
        {msg && (
          <p className="bg-green-600 p-2 rounded text-white text-center">
            {msg} Go to{" "}
            <Link className="text-[#FFD700] hover:underline" to="/login">
              login
            </Link>
          </p>
        )}

        <p className="text-center text-[#F5F5F5]">
          Already have an account?{" "}
          <Link className="text-[#FFD700] underline" to="/login">
            Login now
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
