"use client";

import { useActionState } from "react";
import { login } from "../actions";

export default function LoginPage() {
  const [state, action, pending] = useActionState(login, null);
  return (
    <div className="mx-auto max-w-sm py-12 md:py-24">
      <h1 className="display-m">Sign in</h1>
      <p className="mt-2 text-muted">Lead dashboard — team access only.</p>
      <form action={action} className="mt-8 space-y-5">
        <div>
          <label htmlFor="email" className="mb-2 block text-[0.92rem] font-medium">Email</label>
          <input id="email" name="email" type="email" autoComplete="username" required className="field" />
        </div>
        <div>
          <label htmlFor="password" className="mb-2 block text-[0.92rem] font-medium">Password</label>
          <input id="password" name="password" type="password" autoComplete="current-password" required className="field" />
        </div>
        {state?.error && <p role="alert" className="text-[0.9rem] text-danger">{state.error}</p>}
        <button type="submit" disabled={pending} className="btn w-full">{pending ? "Signing in…" : "Sign in"}</button>
      </form>
    </div>
  );
}
