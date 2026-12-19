"use client";

import { useActionState, useState } from "react";
import { loginAction, type LoginState } from "../actions";

export function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(loginAction, {});
  const [show, setShow] = useState(false);
  return (
    <form action={action} className="flex flex-col gap-4">
      <div>
        <label htmlFor="password" className="label">Password</label>
        <div className="relative">
          <input
            id="password"
            name="password"
            type={show ? "text" : "password"}
            className="input pr-20"
            autoComplete="current-password"
            required
            autoFocus
            aria-invalid={Boolean(state.error)}
            aria-describedby={state.error ? "login-error" : undefined}
          />
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg px-2.5 py-1.5 text-sm font-semibold text-accent-text hover:bg-accent-soft"
          >
            {show ? "Hide" : "Show"}
          </button>
        </div>
      </div>
      {state.error && (
        <p id="login-error" role="alert" className="rounded-xl bg-red-50 p-3 text-sm font-medium text-red-800">
          {state.error}
        </p>
      )}
      <button type="submit" className="btn btn-brand w-full" disabled={pending}>
        {pending ? "Checking…" : "Log in"}
      </button>
    </form>
  );
}
