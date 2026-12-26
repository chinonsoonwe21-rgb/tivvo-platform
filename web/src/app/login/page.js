"use client";

import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
  const [notice, setNotice] = useState("");
  function handleSubmit(event) {
    event.preventDefault();
    setNotice("Account sign-in is not connected yet. This is a design preview; no details were sent or saved.");
  }
  return (
    <main className="min-h-screen bg-[#080a12] px-5 py-8 text-white sm:px-8">
      <div className="mx-auto flex max-w-6xl items-center justify-between"><Link href="/" className="text-2xl font-black tracking-[-0.09em]">TIV<span className="text-fuchsia-400">VO</span></Link><Link href="/signup" className="text-sm text-slate-300 hover:text-white">Create account <span className="text-fuchsia-300">↗</span></Link></div>
      <div className="mx-auto grid min-h-[82vh] max-w-6xl items-center gap-12 py-12 lg:grid-cols-[1fr_0.85fr]">
        <section><p className="text-xs font-bold tracking-[0.22em] text-fuchsia-300">WELCOME BACK</p><h1 className="mt-4 max-w-xl text-4xl font-black leading-tight tracking-[-0.05em] sm:text-6xl">Your next discovery is waiting.</h1><p className="mt-5 max-w-lg text-sm leading-7 text-slate-400">Sign-in will give creators one place to manage their profile, videos and community activity when accounts are connected.</p><div className="mt-9 flex gap-3 text-xs text-slate-500"><span className="rounded-full border border-white/10 px-3 py-2">Discover</span><span className="rounded-full border border-white/10 px-3 py-2">Create</span><span className="rounded-full border border-white/10 px-3 py-2">Connect</span></div></section>
        <section className="rounded-3xl border border-white/10 bg-[#10131e] p-6 shadow-2xl shadow-black/30 sm:p-9"><h2 className="text-2xl font-bold">Log in to TIVVO</h2><p className="mt-2 text-sm text-slate-400">Continue to your creator space.</p><form onSubmit={handleSubmit} className="mt-7 space-y-5"><div><label htmlFor="login-email" className="mb-2 block text-xs font-semibold text-slate-300">Email address</label><input id="login-email" type="email" autoComplete="email" required placeholder="you@example.com" className="w-full rounded-xl border border-white/10 bg-[#090c14] px-4 py-3.5 text-sm outline-none focus:border-fuchsia-400/60"/></div><div><label htmlFor="login-password" className="mb-2 block text-xs font-semibold text-slate-300">Password</label><input id="login-password" type="password" autoComplete="current-password" required placeholder="Enter your password" className="w-full rounded-xl border border-white/10 bg-[#090c14] px-4 py-3.5 text-sm outline-none focus:border-fuchsia-400/60"/></div><button className="w-full rounded-full bg-fuchsia-500 px-6 py-3.5 text-sm font-bold transition hover:bg-fuchsia-400">Continue</button></form>{notice && <p role="status" className="mt-4 rounded-xl border border-amber-300/20 bg-amber-300/[0.06] p-3 text-xs leading-5 text-amber-100">{notice}</p>}<p className="mt-6 text-center text-xs text-slate-500">New to TIVVO? <Link href="/signup" className="font-semibold text-fuchsia-300 hover:text-fuchsia-200">Create an account</Link></p><p className="mt-7 text-center text-[10px] leading-5 text-slate-600">Preview only · Authentication and secure account storage are not connected.</p></section>
      </div>
    </main>
  );
}
