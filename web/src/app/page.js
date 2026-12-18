export default function Home() {
  return (
    <main className="min-h-screen bg-[#080b14] text-white">
      <nav className="flex items-center justify-between border-b border-white/10 px-5 py-5">
        <h1 className="text-2xl font-black tracking-tight text-fuchsia-400">
          VIRAL<span className="text-white">HUB</span>
        </h1>
        <div className="flex gap-3">
          <button className="rounded-full border border-white/20 px-4 py-2 text-sm">Log in</button>
          <button className="rounded-full bg-fuchsia-600 px-4 py-2 text-sm font-bold">Join now</button>
        </div>
      </nav>

      <section className="mx-auto max-w-6xl px-5 py-20 text-center">
        <p className="mb-5 font-semibold tracking-widest text-fuchsia-400">
          CREATE · WATCH · SHARE
        </p>
        <h2 className="mx-auto max-w-3xl text-4xl font-black leading-tight md:text-6xl">
          Your videos. Your creativity. Your community.
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-gray-400">
          Discover exciting videos, share your creativity and use AI tools to create amazing content.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <button className="rounded-full bg-fuchsia-600 px-7 py-4 font-bold">Explore videos</button>
          <button className="rounded-full border border-white/20 px-7 py-4 font-bold">Create with AI</button>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20">
        <h3 className="mb-6 text-2xl font-bold">Explore what you love</h3>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            ["🎬", "Entertainment"],
            ["🎵", "Music"],
            ["😂", "Comedy"],
            ["⚽", "Sports"],
          ].map(([emoji, name]) => (
            <div key={name} className="rounded-2xl border border-white/10 bg-white/5 p-7 text-center">
              <div className="text-4xl">{emoji}</div>
              <p className="mt-3 font-bold">{name}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24">
        <div className="rounded-3xl border border-fuchsia-500/20 bg-gradient-to-br from-fuchsia-950 to-[#111827] p-8 md:p-12">
          <p className="font-bold text-fuchsia-400">AI CREATOR STUDIO</p>
          <h3 className="mt-4 text-3xl font-black">Turn your ideas into videos.</h3>
          <p className="mt-4 max-w-xl text-gray-300">
            Create clips, generate captions and develop video content with AI-powered tools.
          </p>
          <button className="mt-7 rounded-full bg-white px-6 py-3 font-bold text-black">
            Discover AI tools
          </button>
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-8 text-center text-sm text-gray-500">
        © 2026 ViralHub. Create something amazing.
      </footer>
    </main>
  );
}
