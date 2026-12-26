'use client';
import { useActionState } from 'react';
import { login } from './actions';
export default function Login() {
  const [state, action, pending] = useActionState(login, {});
  return <form action={action} className="box pad login">
    <label>Email<input name="email" type="email" required autoComplete="username" /></label>
    <label>Password<input name="password" type="password" required autoComplete="current-password" /></label>
    {state.error && <p className="error" role="alert">{state.error}</p>}
    <button className="btn" disabled={pending}>{pending ? 'Signing in…' : 'Sign in'}</button>
  </form>;
}
