type AuthFormProps = {
  mode: "login" | "signup";
};

export default function AuthForm({ mode }: AuthFormProps) {
  const isSignup = mode === "signup";

  return (
    <form
      action={`/api/auth/${mode}`}
      method="post"
      className="flex flex-col gap-4"
    >
      {isSignup && (
        <label className="flex flex-col gap-1">
          Name
          <input
            name="name"
            autoComplete="name"
            required
            className="rounded border border-zinc-300 px-3 py-2"
          />
        </label>
      )}
      <label className="flex flex-col gap-1">
        Email
        <input
          type="email"
          name="email"
          autoComplete="email"
          required
          className="rounded border border-zinc-300 px-3 py-2"
        />
      </label>
      <label className="flex flex-col gap-1">
        Password
        <input
          type="password"
          name="password"
          autoComplete={isSignup ? "new-password" : "current-password"}
          required
          className="rounded border border-zinc-300 px-3 py-2"
        />
      </label>
      <button
        type="submit"
        className="rounded bg-zinc-900 px-4 py-2 text-white hover:bg-zinc-700"
      >
        {isSignup ? "Sign up" : "Log in"}
      </button>
    </form>
  );
}
