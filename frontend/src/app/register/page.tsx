import { RegistrationForm } from "@/components/RegistrationForm";

export const metadata = { title: "Register | RegSystem" };

export default function RegisterPage() {
  return (
    <div className="max-w-lg mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Register a Person</h1>
      <RegistrationForm />
    </div>
  );
}
