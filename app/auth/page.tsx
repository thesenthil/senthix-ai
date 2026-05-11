"use client";

import { useState } from "react";

import axios from "axios";

import { useRouter } from "next/navigation";

export default function AuthPage() {

  const router = useRouter();

  const [isLogin, setIsLogin] =
    useState(true);

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const handleAuth =
    async () => {

      try {

        setLoading(true);

        const endpoint =
          isLogin
            ? "login"
            : "signup";

        const payload: any = {

          email,

          password,
        };

        // SIGNUP NAME
        if (!isLogin) {

          payload.name = name;
        }

        // API REQUEST
        const response =
          await axios.post(

            `http://localhost:5000/api/auth/${endpoint}`,

            payload
          );

        // SAVE AUTH TOKEN IN COOKIE
        document.cookie =

          `senthix_token=${response.data.token}; path=/`;

        // OPTIONAL USER CACHE
        sessionStorage.setItem(

          "senthix_user",

          JSON.stringify(
            response.data.user
          )
        );

        // SUCCESS MESSAGE
        alert(
          isLogin
            ? "✅ Login successful"
            : "✅ Account created"
        );

        // REDIRECT TO IDE
        router.push("/");

      } catch (error: any) {

        console.log(error);

        alert(

          error?.response?.data
            ?.message ||

          "❌ Authentication failed"
        );

      } finally {

        setLoading(false);
      }
    };

  return (

    <main className="min-h-screen bg-black flex items-center justify-center p-6">

      <div className="w-full max-w-md bg-[#111] border border-zinc-800 rounded-3xl p-8 shadow-2xl">

        {/* HEADER */}
        <div className="mb-8 text-center">

          <h1 className="text-5xl font-bold text-blue-500 mb-4">

            Senthix AI

          </h1>

          <p className="text-zinc-400 text-lg">

            AI Powered Developer Workspace

          </p>

        </div>

        {/* FORM */}
        <div className="space-y-5">

          {/* NAME */}
          {!isLogin && (

            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) =>
                setName(
                  e.target.value
                )
              }
              className="
                w-full
                bg-zinc-900
                border
                border-zinc-700
                rounded-xl
                px-4
                py-4
                text-white
                outline-none
                focus:border-blue-500
              "
            />
          )}

          {/* EMAIL */}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(
                e.target.value
              )
            }
            className="
              w-full
              bg-zinc-900
              border
              border-zinc-700
              rounded-xl
              px-4
              py-4
              text-white
              outline-none
              focus:border-blue-500
            "
          />

          {/* PASSWORD */}
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            className="
              w-full
              bg-zinc-900
              border
              border-zinc-700
              rounded-xl
              px-4
              py-4
              text-white
              outline-none
              focus:border-blue-500
            "
          />

          {/* SUBMIT */}
          <button
            onClick={handleAuth}
            disabled={loading}
            className="
              w-full
              bg-blue-600
              hover:bg-blue-700
              disabled:bg-zinc-700
              py-4
              rounded-xl
              font-bold
              text-lg
              transition
            "
          >

            {loading
              ? "Please wait..."
              : isLogin
              ? "Login"
              : "Create Account"}

          </button>

        </div>

        {/* TOGGLE */}
        <div className="mt-8 text-center">

          <button
            onClick={() =>
              setIsLogin(
                !isLogin
              )
            }
            className="
              text-blue-400
              hover:text-blue-300
              transition
            "
          >

            {isLogin
              ? "Create new account"
              : "Already have an account?"}

          </button>

        </div>

      </div>

    </main>
  );
}