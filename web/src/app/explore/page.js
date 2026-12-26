"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

const categories = ["All", "Entertainment", "Education", "Technology", "Music", "Sports", "Culture", "Gaming"];

const videos = [
  { id: 1, category: "Education", title: "Small ideas that can change how you learn", creator: "The Curious Mind", views: "12.4K views", duration: "08:24", mark: "✳", tone: "from-cyan-400/35 via-blue-700/30 to-slate-950", description: "A fresh way to look at everyday learning." },
  { id: 2, category: "Music", title: "Inside the sound: how a melody comes together", creator: "Sound Notes", views: "8.2K views", duration: "05:16", mark: "♫", tone: "from-fuchsia-500/40 via-rose-800/30 to-slate-950", description: "Explore the creative process behind a song." },
  { id: 3, category: "Technology", title: "The technology shaping tomorrow", creator: "Next Wave", views: "21K views", duration: "11:03", mark: "⌘", tone: "from-blue-400/35 via-indigo-800/35 to-slate-950", description: "Big ideas explained in a simple way." },
  { id: 4, category: "Entertainment", title: "Stories that bring people together", creator: "Frame by Frame", views: "16.7K views", duration: "06:42", mark: "▶", tone: "from-violet-500/40 via-purple-900/35 to-slate-950", description: "A short story with a memorable perspective." },
  { id: 5, category: "Sports", title: "The teamwork behind every great moment", creator: "Beyond the Game", views: "9.8K views", duration: "07:35", mark: "◎", tone: "from-emerald-400/35 via-teal-900/35 to-slate-950", description: "What makes a team work well together?" },
  { id: 6, category: "Culture", title: "Traditions, creativity and changing times", creator: "Open Lens", views: "6.1K views", duration: "09:12", mark: "◈", tone: "from-amber-400/35 via-orange-900/35 to-slate-950", description: "Discover the stories behind our shared culture." },
  { id: 7, category: "Gaming", title: "How game worlds are designed", creator: "Pixel Journal", views: "18.3K views", duration: "10:08", mark: "⌁", tone: "from-violet-400/35 via-indigo-900/35 to-slate-950", description: "A look at the ideas behind interactive worlds." },
  { id: 8, category: "Education", title: "A better way to stay curious", creator: "The Curious Mind", views: "4.7K views", duration: "04:51", mark: "✦", tone: "from-sky-400/35 via-cyan-900/35 to-slate-950", description: "Simple habits for exploring new subjects." },
];

export default function ExplorePage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredVideos = useMemo(() => {
    const term = search.trim().toLowerCase();
    return videos.filter((video) => {
      const matchesCategory = activeCategory === "All" || video.category === activeCategory;
      const matchesSearch = !term || [video.title, video.creator, video.category, video.description].some((value) => value.toLowerCase().includes(term));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  return (
    <main className="min-h-screen bg-[#080a12] text-white">
      <header className="sticky top-0 z-20 border-b border-white/[0.08] bg-[#080a12]/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8" aria-label="Main navigation">
          <Link href="/" className="shrink-0 text-2xl font-black tracking-[-0.09em]"><span className="text-white">TIV</span><span className="text-fuchsia-400">VO</span><span className="ml-2 inline-block h-2 w-2 rounded-full bg-fuchsia-400" /></Link>
          <div className="hidden items-center gap-7 text-sm font-medium sm:flex">
            <Link href="/" className="text-slate-400 transition hover:text-white">Home</Link>
            <Link href="/explore" className="text-white">Explore</Link>
            <Link href="/#create" className="text-slate-400 transition hover:text-white">Create</Link>
            <Link href="/#community" className="text-slate-400 transition hover:text-white">Community</Link>
          </div>
          <Link href="/#profile" className="rounded-full bg-fuchsia-500 px-4 py-2.5 text-xs font-bold transition hover:bg-fuchsia-400 sm:text-sm">Join TIVVO ↗</Link>
        </nav>
      </header>

      <section className="relative overflow-hidden border-b border-white/[0.07]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(168,85,247,0.18),transparent_65%)]" />
        <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-12 sm:px-8 sm:pb-14 sm:pt-16">
          <p className="text-xs font-bold tracking-[0.22em] text-fuchsia-300">THE WORLD IS YOURS TO EXPLORE</p>
          <h1 className="mt-4 text-4xl font-black tracking-[-0.05em] sm:text-6xl">Find your next <span className="bg-gradient-to-r from-fuchsia-300 to-cyan-200 bg-clip-text text-transparent">discovery.</span></h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">Explore ideas, stories and creators across the topics you love. Your next favourite could be one search away.</p>

          <div className="mt-8 max-w-2xl">
            <label htmlFor="explore-search" className="sr-only">Search videos, topics or creators</label>
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#111522] px-4 py-3.5 shadow-xl shadow-black/20 focus-within:border-fuchsia-400/50">
              <span className="text-lg text-slate-400" aria-hidden="true">⌕</span>
              <input id="explore-search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search videos, topics or creators..." className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500" />
              {search && <button type="button" onClick={() => setSearch("")} className="text-xs text-slate-400 hover:text-white">Clear</button>}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-9 sm:px-8 sm:py-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div><p className="text-xs font-bold tracking-[0.2em] text-fuchsia-300">BROWSE BY INTEREST</p><h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">Explore categories</h2></div>
          <p className="text-xs text-slate-500">Choose a topic to shape your discovery feed.</p>
        </div>
        <div className="mt-6 flex gap-2 overflow-x-auto pb-2" aria-label="Filter by category">
          {categories.map((category) => (
            <button key={category} type="button" onClick={() => setActiveCategory(category)} aria-pressed={activeCategory === category} className={`shrink-0 rounded-full border px-4 py-2.5 text-xs font-semibold transition ${activeCategory === category ? "border-fuchsia-400 bg-fuchsia-500 text-white" : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white"}`}>{category}</button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <div className="mb-6 flex items-center justify-between">
          <div><h2 className="text-xl font-bold">Discover videos</h2><p className="mt-1 text-xs text-slate-500">{filteredVideos.length} sample {filteredVideos.length === 1 ? "video" : "videos"} to explore</p></div>
          <span className="rounded-full border border-white/10 px-3 py-1.5 text-[10px] font-semibold tracking-wider text-slate-400">PREVIEW CONTENT</span>
        </div>

        {filteredVideos.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredVideos.map((video) => (
              <article key={video.id} className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-[#10131e] transition duration-300 hover:-translate-y-1 hover:border-white/20">
                <div className={`relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-gradient-to-br ${video.tone}`}>
                  <div className="absolute -right-8 -top-10 h-44 w-44 rounded-full border-[24px] border-white/[0.06]" />
                  <div className="absolute bottom-5 left-5 text-6xl font-black text-white/20">{video.mark}</div>
                  <span className="relative grid h-12 w-12 place-items-center rounded-full border border-white/25 bg-black/20 text-lg backdrop-blur transition group-hover:scale-110">▶</span>
                  <span className="absolute bottom-3 right-3 rounded-md bg-black/60 px-2 py-1 text-[10px] font-semibold">{video.duration}</span>
                  <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/25 px-2.5 py-1 text-[9px] font-bold tracking-wide">{video.category.toUpperCase()}</span>
                </div>
                <div className="p-4">
                  <h3 className="line-clamp-2 min-h-12 text-sm font-bold leading-6 text-white">{video.title}</h3>
                  <p className="mt-2 text-xs leading-5 text-slate-400">{video.description}</p>
                  <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-3">
                    <span className="truncate pr-2 text-[11px] font-semibold text-slate-300">{video.creator}</span>
                    <span className="shrink-0 text-[10px] text-slate-500">{video.views}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-5 py-14 text-center">
            <span className="text-3xl text-slate-500">⌕</span>
            <h3 className="mt-3 text-lg font-bold">No matches found</h3>
            <p className="mt-2 text-sm text-slate-500">Try another search or choose a different category.</p>
            <button type="button" onClick={() => { setSearch(""); setActiveCategory("All"); }} className="mt-5 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-slate-900 transition hover:bg-fuchsia-100">Clear filters</button>
          </div>
        )}
      </section>

      <footer className="border-t border-white/[0.07] bg-[#070910]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-7 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <Link href="/" className="font-black tracking-[-0.07em] text-white">TIV<span className="text-fuchsia-400">VO</span></Link>
          <p>Sample discovery content for the TIVVO preview. Real creator videos will be connected in a later milestone.</p>
          <Link href="/" className="text-slate-300 hover:text-white">Back to home ↑</Link>
        </div>
      </footer>
    </main>
  );
}
