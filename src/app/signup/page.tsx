import AuthForm from "@/components/AuthForm";

export default function SignupPage() {
  return (
    <main className="mx-auto w-full max-w-md p-6">
      <h1 className="mb-6 text-2xl font-semibold">Create account</h1>
      <AuthForm mode="signup" />
    </main>
  );
}
