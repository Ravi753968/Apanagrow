export default function LoginPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="text-3xl font-semibold">Welcome back</h1>
      <p className="mt-2 text-slate-600">Log in to manage your orders.</p>
      <form className="mt-8 space-y-4" action="/api/auth/login" method="post">
        <input
          name="email"
          type="email"
          placeholder="Email"
          required
          className="w-full rounded-xl border border-slate-200 px-4 py-3"
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          required
          className="w-full rounded-xl border border-slate-200 px-4 py-3"
        />
        <button className="w-full rounded-full bg-brand-700 px-4 py-3 text-sm font-semibold text-white">
          Login
        </button>
      </form>
    </div>
  );
}
