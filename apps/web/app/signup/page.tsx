"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Leaf,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

import {useSignup} from "../../hooks/api/auth/index"

type SignupFormData = {
  name: string;
  email: string;
  password: string;
};

export default function SignupPage() {
  const {createUserWithEmailPasswordAsync, isPending} = useSignup()
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, disabled={isPending} },
  } = useForm<SignupFormData>();

  const onSubmit = async (
    data: SignupFormData
  ) => {
    console.log(data);

    try {
      const { id } = await createUserWithEmailPasswordAsync({
        fullName: data.name,
        email: data.email,
        password: data.password
      });
      console.log("User created with ID:", id);
    } catch (error) {
      console.error("Error creating user:", error);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050816] text-white">
      {/* ================= BACKGROUND ================= */}
      <div className="absolute inset-0">
        {/* Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:72px_72px]" />

        {/* Glow */}
        <div className="absolute left-[-10%] top-[-10%] h-[420px] w-[420px] rounded-full bg-emerald-500/10 blur-[80px]" />

        <div className="absolute bottom-[-10%] right-[-10%] h-[380px] w-[380px] rounded-full bg-lime-400/10 blur-[80px]" />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40" />
      </div>

      {/* Floating Cards */}
      <div className="absolute left-16 top-20 hidden items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 backdrop-blur-lg lg:flex">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-300">
          <Sparkles className="h-5 w-5" />
        </div>

        <div>
          <h4 className="text-sm font-medium">
            Smooth Form Experience
          </h4>

          <p className="text-sm text-gray-400">
            Modern & elegant interactions
          </p>
        </div>
      </div>

      <div className="absolute bottom-20 right-20 hidden items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 backdrop-blur-lg lg:flex">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-lime-500/10 text-lime-300">
          <Leaf className="h-5 w-5" />
        </div>

        <div>
          <h4 className="text-sm font-medium">
            Nature Inspired Design
          </h4>

          <p className="text-sm text-gray-400">
            Calm dark modern aesthetic
          </p>
        </div>
      </div>

      {/* ================= MAIN ================= */}
      <section className="relative z-10 flex min-h-screen items-center justify-center px-6 py-10">
        <div className="grid w-full max-w-7xl overflow-hidden rounded-[36px] border border-white/10 bg-white/[0.03] backdrop-blur-xl lg:grid-cols-2">
          {/* ================= LEFT SIDE ================= */}
          <div className="hidden border-r border-white/10 p-14 lg:flex lg:flex-col lg:justify-between">
            <div>
              {/* Logo */}
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-300 to-lime-300">
                  <Leaf className="h-7 w-7 text-black" />
                </div>

                <div>
                  <h1 className="text-2xl font-semibold">
                    FormFlow
                  </h1>

                  <p className="mt-1 text-sm text-gray-400">
                    Modern Form Builder
                  </p>
                </div>
              </div>

              {/* Hero */}
              <div className="mt-24">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-300">
                  <Sparkles className="h-4 w-4" />
                  Crafted for modern experiences
                </div>

                <h2 className="max-w-xl text-7xl font-black leading-[0.95]">
                  Forms
                  <br />

                  <span className="bg-gradient-to-r from-emerald-300 to-lime-300 bg-clip-text text-transparent">
                    Designed
                  </span>

                  <br />
                  Naturally.
                </h2>

                <p className="mt-8 max-w-lg text-lg leading-relaxed text-gray-400">
                  Create immersive conversational
                  forms with a calm dark aesthetic,
                  elegant interactions, and a smooth
                  modern experience inspired by nature.
                </p>
              </div>
            </div>
          </div>

          {/* ================= RIGHT SIDE ================= */}
          <div className="flex items-center justify-center p-6 sm:p-10 lg:p-14">
            <div className="w-full max-w-md">
              {/* Heading */}
              <div className="mb-10">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-300">
                  <Leaf className="h-4 w-4" />
                  Start your journey
                </div>

                <h2 className="text-5xl font-black">
                  Create
                  <span className="bg-gradient-to-r from-emerald-300 to-lime-300 bg-clip-text text-transparent">
                    {" "}
                    Account
                  </span>
                </h2>

                <p className="mt-4 text-lg leading-relaxed text-gray-400">
                  Build beautiful interactive forms
                  with a calm and premium experience.
                </p>
              </div>

              {/* FORM */}
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-5"
              >
                {/* Name */}
                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Full Name
                  </label>

                  <input
                    type="text"
                    placeholder="Akhtar Raza"
                    className="h-16 w-full rounded-2xl border border-white/10 bg-black/30 px-5 text-lg text-white outline-none transition-all duration-300 placeholder:text-gray-500 focus:border-emerald-500/40 focus:bg-black/40"
                    {...register("name", {
                      required:
                        "Full name is required",
                    })}
                  />

                  {errors.name && (
                    <p className="mt-2 text-sm text-red-400">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Email Address
                  </label>

                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="h-16 w-full rounded-2xl border border-white/10 bg-black/30 px-5 text-lg text-white outline-none transition-all duration-300 placeholder:text-gray-500 focus:border-emerald-500/40 focus:bg-black/40"
                    {...register("email", {
                      required:
                        "Email is required",
                    })}
                  />

                  {errors.email && (
                    <p className="mt-2 text-sm text-red-400">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Password */}
                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Password
                  </label>

                  <div className="relative">
                    <input
                      type={
                        showPassword
                          ? "text"
                          : "password"
                      }
                      placeholder="Create secure password"
                      className="h-16 w-full rounded-2xl border border-white/10 bg-black/30 px-5 pr-14 text-lg text-white outline-none transition-all duration-300 placeholder:text-gray-500 focus:border-emerald-500/40 focus:bg-black/40"
                      {...register("password", {
                        required:
                          "Password is required",
                        minLength: {
                          value: 6,
                          message:
                            "Minimum 6 characters",
                        },
                      })}
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword(
                          !showPassword
                        )
                      }
                      className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500 transition hover:text-white"
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>

                  {errors.password && (
                    <p className="mt-2 text-sm text-red-400">
                      {
                        errors.password
                          .message
                      }
                    </p>
                  )}
                </div>

                {/* Features */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    Unlimited Forms
                  </div>

                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    Modern Experience
                  </div>

                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    Smooth UI
                  </div>

                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    Custom Themes
                  </div>
                </div>

                {/* Button */}
                <button
                  type="submit"
                  disabled={isPending}
                  className="group mt-4 flex h-16 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-300 to-lime-300 text-lg font-semibold text-black transition-all duration-300 hover:scale-[1.01] hover:shadow-lg hover:shadow-emerald-500/10 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isPending
                    ? "Creating..."
                    : "Create Account"}

                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </button>
              </form>

              {/* Divider */}
              <div className="my-8 flex items-center gap-4">
                <div className="h-px flex-1 bg-white/10" />

                <span className="text-sm text-gray-500">
                  OR
                </span>

                <div className="h-px flex-1 bg-white/10" />
              </div>

              {/* Google */}
              <button className="flex h-16 w-full items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-base font-medium transition-all hover:bg-white/[0.05] hover:border-white/20">
                Continue with Google
              </button>

              {/* Footer */}
              <p className="mt-8 text-center text-sm text-gray-500">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="font-medium text-emerald-400 transition hover:text-emerald-300"
                >
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}