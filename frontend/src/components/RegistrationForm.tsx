"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { createRegistration, Registration, CreateRegistrationInput } from "@/lib/api";
import { BarcodeDisplay } from "./BarcodeDisplay";

export function RegistrationForm() {
  const [result, setResult] = useState<Registration | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateRegistrationInput>();

  async function onSubmit(data: CreateRegistrationInput) {
    setServerError(null);
    try {
      const reg = await createRegistration(data);
      setResult(reg);
      reset();
    } catch (e) {
      setServerError(e instanceof Error ? e.message : "Unexpected error");
    }
  }

  if (result) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <p className="text-green-600 font-medium text-lg">Registration successful!</p>
        </div>
        <BarcodeDisplay registration={result} />
        <div className="text-center">
          <button
            onClick={() => setResult(null)}
            className="text-sm text-indigo-600 hover:underline"
          >
            Register another person
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white border border-gray-200 rounded-xl p-6 space-y-5 shadow-sm">
      <h2 className="text-xl font-semibold text-gray-900">New Registration</h2>

      {serverError && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm">
          {serverError}
        </div>
      )}

      <Field label="Full Name" required error={errors.name?.message}>
        <input
          {...register("name", { required: "Name is required" })}
          className={input(!!errors.name)}
          placeholder="Jane Smith"
        />
      </Field>

      <Field label="Email" required error={errors.email?.message}>
        <input
          {...register("email", {
            required: "Email is required",
            pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Invalid email" },
          })}
          type="email"
          className={input(!!errors.email)}
          placeholder="jane@example.com"
        />
      </Field>

      <Field label="Phone" error={errors.phone?.message}>
        <input
          {...register("phone")}
          className={input(false)}
          placeholder="+1 555 000 0000"
        />
      </Field>

      <Field label="Organization" error={errors.organization?.message}>
        <input
          {...register("organization")}
          className={input(false)}
          placeholder="Acme Corp"
        />
      </Field>

      <Field label="Notes" error={undefined}>
        <textarea
          {...register("notes")}
          rows={3}
          className={input(false) + " resize-none"}
          placeholder="Any additional notes..."
        />
      </Field>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-medium py-2.5 rounded-lg transition-colors"
      >
        {isSubmitting ? "Registering…" : "Register"}
      </button>
    </form>
  );
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

function input(hasError: boolean) {
  return `w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
    hasError ? "border-red-400 bg-red-50" : "border-gray-300 bg-white"
  }`;
}
