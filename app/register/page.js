"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  FaUser,
  FaEnvelope,
  FaLock,
} from "react-icons/fa";

export default function RegisterPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Registration Successful");
        router.push("/login");
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 flex items-center justify-center p-6">

      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-10">

        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">
            Create Account
          </h1>

          <p className="text-gray-500">
            Join the AI Team Task Manager
          </p>
        </div>

        <form onSubmit={handleRegister}>

          <div className="mb-5">
            <label className="block mb-2 font-medium">
              Full Name
            </label>

            <div className="flex items-center border border-gray-300 rounded-2xl px-4">
              <FaUser className="text-gray-400" />

              <input
                type="text"
                placeholder="Enter your name"
                className="w-full p-4 outline-none rounded-2xl"
                value={formData.name}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    name: e.target.value,
                  })
                }
                required
              />
            </div>
          </div>

          <div className="mb-5">
            <label className="block mb-2 font-medium">
              Email
            </label>

            <div className="flex items-center border border-gray-300 rounded-2xl px-4">
              <FaEnvelope className="text-gray-400" />

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full p-4 outline-none rounded-2xl"
                value={formData.email}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    email: e.target.value,
                  })
                }
                required
              />
            </div>
          </div>

          <div className="mb-5">
            <label className="block mb-2 font-medium">
              Password
            </label>

            <div className="flex items-center border border-gray-300 rounded-2xl px-4">
              <FaLock className="text-gray-400" />

              <input
                type="password"
                placeholder="Create password"
                className="w-full p-4 outline-none rounded-2xl"
                value={formData.password}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    password: e.target.value,
                  })
                }
                required
              />
            </div>
          </div>

          <div className="mb-6">
            <label className="block mb-2 font-medium">
              Role
            </label>

            <select
              className="w-full border border-gray-300 p-4 rounded-2xl outline-none"
              value={formData.role}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  role: e.target.value,
                })
              }
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-black hover:bg-gray-800 text-white py-4 rounded-2xl text-lg font-semibold transition duration-300 shadow-lg"
          >
            Register
          </button>

        </form>

        <p className="text-center text-gray-500 mt-6">
          Already have an account?{" "}
          <a href="/login" className="text-black font-semibold">
            Login
          </a>
        </p>

      </div>
    </div>
  );
}