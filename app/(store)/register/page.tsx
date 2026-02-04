export default function RegisterPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="text-3xl font-semibold">Create account</h1>
      <p className="mt-2 text-slate-600">Join ApnaGrow to start your garden journey.</p>
      <form className="mt-8 space-y-4" action="/api/auth/register" method="post">
        <input
          name="name"
          type="text"
          placeholder="Full name"
          required
          className="w-full rounded-xl border border-slate-200 px-4 py-3"
        />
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
          Sign up
        </button>
      </form>
    </div>
  );
}
