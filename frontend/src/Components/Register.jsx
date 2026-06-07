import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import socket from "../socket";
export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  async function userRegister(e) {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:3000/auth/register", form);
      localStorage.setItem("token", res.data.token);
      socket.auth.token = res.data.token;
      socket.disconnect().connect();
      console.log("Backend response:", res.data);
      setForm({ name: "", email: "", password: "" });
      navigate("/chat");
    } catch (error) {
      console.log(error);
    }
  }
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-900 text-gray-100">
      <div className="mb-6 text-center text-4xl font-bold">Register</div>

      <form onSubmit={userRegister} className="flex w-64 flex-col gap-4">
        <label className="flex flex-col text-gray-300">
          Name
          <input
            value={form.name}
            onChange={(e) => {
              setForm({ ...form, name: e.target.value });
            }}
            type="text"
            className="mt-1 rounded border border-gray-600 bg-gray-800 p-2 text-white outline-none focus:border-blue-500"
          />
        </label>

        <label className="flex flex-col text-gray-300">
          Email
          <input
            value={form.email}
            onChange={(e) => {
              setForm({ ...form, email: e.target.value });
            }}
            type="email"
            className="mt-1 rounded border border-gray-600 bg-gray-800 p-2 text-white outline-none focus:border-blue-500"
          />
        </label>

        <label className="flex flex-col text-gray-300">
          Password
          <input
            value={form.password}
            onChange={(e) => {
              setForm({ ...form, password: e.target.value });
            }}
            type="password"
            className="mt-1 rounded border border-gray-600 bg-gray-800 p-2 text-white outline-none focus:border-blue-500"
          />
        </label>

        <button
          type="submit"
          className="mt-2 rounded border border-gray-600 bg-gray-700 p-2 font-bold transition-colors hover:bg-gray-600"
        >
          Register
        </button>
      </form>

      <Link to="/login" className="mt-4 text-gray-400">
        Already signed up? Login
      </Link>
    </div>
  );
}
