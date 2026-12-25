const categories = [
  { name: "Entertainment", detail: "Stories worth sharing", mark: "▶", tone: "from-fuchsia-500/30 to-violet-950/80" },
  { name: "Education", detail: "Learn something new", mark: "✳", tone: "from-cyan-400/25 to-slate-900" },
  { name: "Technology", detail: "Ideas shaping tomorrow", mark: "⌘", tone: "from-blue-500/30 to-indigo-950/80" },
  { name: "Music", detail: "Find your next sound", mark: "♫", tone: "from-pink-500/30 to-rose-950/80" },
  { name: "Sports", detail: "Feel every moment", mark: "◎", tone: "from-emerald-400/25 to-teal-950/80" },
  { name: "Culture", detail: "See the world differently", mark: "◈", tone: "from-amber-400/25 to-orange-950/80" },
  { name: "Gaming", detail: "Play, watch, connect", mark: "⌁", tone: "from-violet-500/30 to-purple-950/80" },
];

const highlights = [
  { label: "DISCOVER", title: "A feed full of fresh perspectives.", description: "Find videos and creators across the things you love.", style: "from-violet-500/30 via-fuchsia-500/10 to-slate-950", symbol: "✦" },
  { label: "CREATE", title: "Make something that feels like you.", description: "Bring your ideas together and share your point of view.", style: "from-cyan-400/25 via-blue-500/10 to-slate-950", symbol: "✳" },
  { label: "CONNECT", title: "Find your people and your next idea.", description: "Join conversations around the videos that move you.", style: "from-emerald-400/25 via-teal-500/10 to-slate-950", symbol: "◎" },
];

function ArrowIcon() {
  return <span aria-hidden="true" className="ml-2 inline-block transition-transform group-hover:translate-x-1">↗</span>;
}

export default function Home() {
  return (
    <main id="home" className="min-h-screen overflow-hidden bg-[#080a12] text-white">
      <div className="pointer-events-none fixed inset-x-0 top-0 -z-0 h-[560px] bg-[radial-gradient(ellipse_at_50%_0%,rgba(133,52,210,0.18),transparent_62%)]" />

      <header className="relative z-10 border-b border-white/[0.08] bg-[#080a12]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-4 sm:px-8">
          <a href="#home" aria-label="TIVVO home" className="shrink-0 text-[1.65rem] font-black tracking-[-0.09em]">
            <span className="text-white">TIV</span><span className="text-fuchsia-400">VO</span>
            <span className="ml-2 inline-block h-2 w-2 rounded-full bg-fuchsia-400 shadow-[0_0_16px_rgba(232,121,249,0.9)]" />
          </a>

          <nav aria-label="Main navigation" className="hidden items-center gap-8 text-sm font-medium text-slate-400 lg:flex">
            <a className="text-white transition hover:text-fuchsia-300" href="#home">Home</a>
            <a className="transition hover:text-white" href="#explore">Explore</a>
            <a className="transition hover:text-white" href="#create">Create</a>
            <a className="transition hover:text-white" href="#community">Community</a>
            <a className="transition hover:text-white" href="#profile">Profile</a>
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <a href="#profile" className="hidden rounded-full px-4 py-2.5 text-sm font-semibold text-slate-300 transition hover:bg-white/5 hover:text-white sm:inline-flex">Log in</a>
            <a href="#community" className="rounded-full bg-fuchsia-500 px-4 py-2.5 text-xs font-bold text-white shadow-[0_8px_30px_rgba(217,70,239,0.22)] transition hover:bg-fuchsia-400 sm:px-5 sm:text-sm">Join TIVVO <ArrowIcon /></a>
          </div>
        </div>
        <nav aria-label="Mobile navigation" className="flex gap-6 overflow-x-auto border-t border-white/[0.06] px-5 py-3 text-xs font-medium text-slate-400 lg:hidden">
          <a className="shrink-0 text-white" href="#home">Home</a>
          <a className="shrink-0" href="#explore">Explore</a>
          <a className="shrink-0" href="#create">Create</a>
          <a className="shrink-0" href="#community">Community</a>
          <a className="shrink-0" href="#profile">Profile</a>
        </nav>
      </header>

      <section className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-20 sm:px-8 sm:pt-28 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:pb-32 lg:pt-28">
        <div className="relative z-10">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-fuchsia-300/20 bg-fuchsia-400/[0.08] px-3.5 py-2 text-[10px] font-bold tracking-[0.2em] text-fuchsia-200 sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-300 shadow-[0_0_10px_rgba(232,121,249,0.9)]" />
            EVERYTHING IN ONE PLATFORM
          </div>
          <h1 className="max-w-3xl text-[2.85rem] font-black leading-[1.04] tracking-[-0.065em] sm:text-6xl lg:text-[4.7rem]">
            Your world.
            <br />
            Your videos.
            <br />
            <span className="bg-gradient-to-r from-fuchsia-300 via-violet-300 to-cyan-200 bg-clip-text text-transparent">Your TIVVO.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
            Discover videos, explore new interests, create original content and connect with a community that shares your curiosity.
          </p>
          <div className="mt-9 flex flex-col gap-3 min-[420px]:flex-row">
            <a href="#explore" className="group inline-flex items-center justify-center rounded-full bg-fuchsia-500 px-7 py-4 text-sm font-bold text-white shadow-[0_12px_38px_rgba(217,70,239,0.25)] transition hover:-translate-y-0.5 hover:bg-fuchsia-400">
              Explore TIVVO <ArrowIcon />
            </a>
            <a href="#create" className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.03] px-7 py-4 text-sm font-bold text-white transition hover:border-white/30 hover:bg-white/[0.07]">
              Discover creation tools
            </a>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-slate-500">
            <span className="inline-flex items-center gap-2"><span className="text-fuchsia-300">✦</span> Discover</span>
            <span className="inline-flex items-center gap-2"><span className="text-cyan-300">✳</span> Create</span>
            <span className="inline-flex items-center gap-2"><span className="text-emerald-300">◎</span> Connect</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[540px] lg:ml-auto">
          <div className="absolute -inset-8 rounded-[3rem] bg-fuchsia-500/10 blur-3xl" />
          <div className="relative rounded-[2rem] border border-white/10 bg-[#111522]/90 p-3 shadow-[0_30px_100px_rgba(0,0,0,0.5)] sm:p-4">
            <div className="flex items-center justify-between px-2 pb-4 pt-1">
              <div>
                <p className="text-xs font-bold tracking-wide text-white">Your discovery feed</p>
                <p className="mt-1 text-[10px] text-slate-500">A little inspiration, every day</p>
              </div>
              <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-2.5 py-1 text-[9px] font-semibold text-emerald-200">PREVIEW</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="relative col-span-2 flex min-h-[190px] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-violet-600/60 via-fuchsia-900/60 to-[#171329] p-5 sm:min-h-[220px]">
                <div className="absolute -right-8 -top-14 h-52 w-52 rounded-full border-[28px] border-white/[0.07]" />
                <div className="absolute right-10 top-8 h-24 w-24 rounded-full bg-fuchsia-300/20 blur-2xl" />
                <span className="relative text-[10px] font-bold tracking-[0.22em] text-fuchsia-100">FEATURED DISCOVERY</span>
                <div className="relative flex items-end justify-between gap-3">
                  <div><p className="text-xl font-black tracking-tight sm:text-2xl">Ideas in motion.</p><p className="mt-1 text-xs text-violet-100/75">Find a new point of view.</p></div>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/20 bg-white/10 text-xl">▶</span>
                </div>
              </div>
              <div className="flex min-h-[132px] flex-col justify-between rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-500/25 to-slate-900 p-4">
                <span className="text-2xl text-cyan-200">✳</span><div><p className="text-sm font-bold">Learn something</p><p className="mt-1 text-[10px] text-slate-400">Education · Ideas</p></div>
              </div>
              <div className="flex min-h-[132px] flex-col justify-between rounded-2xl border border-white/10 bg-gradient-to-br from-rose-500/25 to-slate-900 p-4">
                <span className="text-2xl text-rose-200">♫</span><div><p className="text-sm font-bold">Find your sound</p><p className="mt-1 text-[10px] text-slate-400">Music · Culture</p></div>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.03] px-4 py-3">
              <div className="flex items-center gap-2"><span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-fuchsia-400 to-violet-600 text-[10px] font-black">T</span><span className="text-[10px] font-semibold text-slate-300">Made for discovery</span></div>
              <span className="text-[10px] text-slate-500">TIVVO</span>
            </div>
          </div>
        </div>
      </section>

      <section id="explore" className="scroll-mt-24 border-y border-white/[0.06] bg-white/[0.018] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div><p className="text-xs font-bold tracking-[0.22em] text-fuchsia-300">EXPLORE YOUR INTERESTS</p><h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">There’s a world to discover.</h2></div>
            <p className="max-w-sm text-sm leading-6 text-slate-500">From the things you already love to something completely new.</p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {categories.map((category) => (
              <a key={category.name} href="#community" className={`group relative min-h-[150px] overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-br ${category.tone} p-5 transition duration-300 hover:-translate-y-1 hover:border-white/20 sm:min-h-[175px] sm:p-6`}>
                <span className="absolute -right-5 -top-7 text-[6rem] font-black leading-none text-white/[0.055] transition group-hover:scale-110">{category.mark}</span>
                <div className="relative flex h-full flex-col justify-between">
                  <span className="text-3xl text-white/90">{category.mark}</span>
                  <div><h3 className="text-sm font-bold sm:text-base">{category.name}</h3><p className="mt-1 text-[10px] text-slate-300/65 sm:text-xs">{category.detail}</p></div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="create" className="scroll-mt-24 mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="relative overflow-hidden rounded-[2rem] border border-fuchsia-300/15 bg-[#121322] p-7 sm:p-10 lg:p-14">
          <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full bg-fuchsia-500/15 blur-3xl" />
          <div className="absolute -bottom-36 left-1/3 h-72 w-72 rounded-full bg-violet-500/10 blur-3xl" />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_0.8fr]">
            <div>
              <p className="text-xs font-bold tracking-[0.22em] text-fuchsia-300">TIVVO CREATOR STUDIO</p>
              <h2 className="mt-4 max-w-xl text-3xl font-black leading-tight tracking-tight sm:text-5xl">Your next idea deserves a place to grow.</h2>
              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">A creative space for planning, shaping and sharing your videos. Start with an idea and build something that is yours.</p>
              <a href="#profile" className="mt-8 inline-flex rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#10111a] transition hover:bg-fuchsia-100">Explore the creator space <ArrowIcon /></a>
            </div>
            <div className="relative rounded-2xl border border-white/10 bg-[#090b14]/80 p-5 shadow-2xl sm:p-6">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4"><span className="text-sm font-bold">Creator workspace</span><span className="text-[10px] text-slate-500">STUDIO PREVIEW</span></div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-violet-400/10 p-4"><span className="text-xl text-violet-200">✎</span><p className="mt-4 text-xs font-bold">Plan an idea</p><p className="mt-1 text-[10px] text-slate-500">Shape your concept</p></div>
                <div className="rounded-xl bg-cyan-400/10 p-4"><span className="text-xl text-cyan-200">▧</span><p className="mt-4 text-xs font-bold">Prepare a video</p><p className="mt-1 text-[10px] text-slate-500">Bring your story together</p></div>
                <div className="col-span-2 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4"><div className="flex items-center justify-between"><span className="text-xs font-semibold text-slate-300">Your creative journey</span><span className="text-[10px] text-fuchsia-200">GET STARTED</span></div><div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full w-2/3 rounded-full bg-gradient-to-r from-fuchsia-400 to-violet-400" /></div><p className="mt-2 text-[10px] text-slate-500">A preview of what your studio can become.</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="community" className="scroll-mt-24 mx-auto max-w-7xl px-5 pb-20 sm:px-8 sm:pb-28">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/[0.08] bg-gradient-to-r from-[#171329] via-[#111522] to-[#0d1820] p-7 sm:flex-row sm:items-center sm:p-10">
          <div><p className="text-xs font-bold tracking-[0.22em] text-cyan-200">MORE THAN A VIDEO FEED</p><h2 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">Good things happen when we connect.</h2><p className="mt-3 max-w-xl text-sm leading-6 text-slate-400">Discover creators, share ideas and be part of conversations that inspire you.</p></div>
          <a href="#profile" className="group inline-flex shrink-0 items-center rounded-full border border-white/20 px-6 py-3.5 text-sm font-bold transition hover:border-fuchsia-300/50 hover:bg-white/5">Discover the community <ArrowIcon /></a>
        </div>
      </section>

      <section id="profile" className="scroll-mt-24 border-t border-white/[0.07] bg-[#070910]">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div><a href="#home" className="text-2xl font-black tracking-[-0.09em]"><span className="text-white">TIV</span><span className="text-fuchsia-400">VO</span></a><p className="mt-2 max-w-sm text-xs leading-6 text-slate-500">Everything in one platform. Discover, create and connect.</p></div>
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs text-slate-500"><a className="hover:text-white" href="#home">Home</a><a className="hover:text-white" href="#explore">Explore</a><a className="hover:text-white" href="#create">Create</a><a className="hover:text-white" href="#community">Community</a></div>
          <p className="text-xs text-slate-600">© 2026 TIVVO. All rights reserved.</p>
        </div>
      </section>
    </main>
  );
}
