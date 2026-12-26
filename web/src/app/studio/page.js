"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

const categories = ["Entertainment", "Education", "Technology", "Music", "Sports", "Culture", "Gaming"];

export default function CreatorStudioPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Entertainment");
  const [visibility, setVisibility] = useState("Public");
  const [selectedFile, setSelectedFile] = useState(null);
  const [thumbnailName, setThumbnailName] = useState("");
  const [notice, setNotice] = useState("");

  const titleCount = title.length;
  const descriptionCount = description.length;
  const fileSize = useMemo(() => {
    if (!selectedFile) return "";
    return selectedFile.size >= 1024 * 1024
      ? `${(selectedFile.size / (1024 * 1024)).toFixed(1)} MB`
      : `${Math.max(1, Math.round(selectedFile.size / 1024))} KB`;
  }, [selectedFile]);

  function chooseVideo(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("video/")) {
      setNotice("Please choose a video file.");
      setSelectedFile(null);
      return;
    }
    setSelectedFile(file);
    setNotice("Video selected for this local preview. It has not been uploaded.");
  }

  function handlePublish(event) {
    event.preventDefault();
    if (!selectedFile) {
      setNotice("Choose a video file before continuing.");
      return;
    }
    if (!title.trim()) {
      setNotice("Add a title before continuing.");
      return;
    }
    setNotice("Your draft is ready for preview. Publishing will be enabled when TIVVO's upload service is connected.");
  }

  return (
    <main className="min-h-screen bg-[#080a12] text-white">
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#080a12]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link href="/" aria-label="TIVVO home" className="shrink-0 text-2xl font-black tracking-[-0.09em]">
            <span className="text-white">TIV</span><span className="text-fuchsia-400">VO</span>
          </Link>
          <nav aria-label="Main navigation" className="hidden items-center gap-7 text-sm font-medium sm:flex">
            <Link href="/" className="text-slate-400 transition hover:text-white">Home</Link>
            <Link href="/explore" className="text-slate-400 transition hover:text-white">Explore</Link>
            <Link href="/studio" aria-current="page" className="text-white">Creator Studio</Link>
          </nav>
          <Link href="/explore" className="rounded-full border border-white/15 px-4 py-2.5 text-xs font-semibold text-slate-300 transition hover:border-fuchsia-300/40 hover:text-white">Explore videos</Link>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-white/[0.07]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_0%,rgba(168,85,247,0.2),transparent_55%)]" />
        <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-12 sm:px-8 sm:pb-14 sm:pt-16">
          <p className="text-xs font-bold tracking-[0.22em] text-fuchsia-300">TIVVO FOR CREATORS</p>
          <div className="mt-4 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <h1 className="text-4xl font-black tracking-[-0.055em] sm:text-6xl">Creator <span className="bg-gradient-to-r from-fuchsia-300 to-cyan-200 bg-clip-text text-transparent">Studio.</span></h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">Prepare your next story, add the details and get your video ready for the TIVVO community.</p>
            </div>
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-amber-300/20 bg-amber-300/[0.08] px-3 py-2 text-[10px] font-bold tracking-wider text-amber-200">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-300" /> STUDIO PREVIEW
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-9 sm:px-8 sm:py-12 lg:grid-cols-[minmax(0,1fr)_340px]">
        <form onSubmit={handlePublish} className="space-y-7">
          <section className="rounded-3xl border border-white/[0.09] bg-[#10131e] p-5 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold tracking-[0.18em] text-fuchsia-300">01 / VIDEO FILE</p>
                <h2 className="mt-2 text-xl font-bold">Choose your video</h2>
                <p className="mt-1 text-xs leading-5 text-slate-500">Select a video from your device to preview the creator workflow.</p>
              </div>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-fuchsia-400/10 text-xl text-fuchsia-200">▧</span>
            </div>

            <label htmlFor="studio-video" className="mt-6 flex min-h-[210px] cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-fuchsia-300/30 bg-gradient-to-br from-fuchsia-400/[0.07] to-cyan-400/[0.03] px-5 py-8 text-center transition hover:border-fuchsia-300/60 hover:bg-fuchsia-400/[0.1]">
              <span className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/[0.05] text-2xl text-fuchsia-200">↑</span>
              <span className="mt-4 text-sm font-bold">{selectedFile ? "Choose a different video" : "Select a video from your device"}</span>
              <span className="mt-2 text-xs text-slate-500">Video file selection · Local preview only</span>
              <span className="mt-4 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-slate-900">Browse files</span>
              <input id="studio-video" type="file" accept="video/*" onChange={chooseVideo} className="sr-only" />
            </label>

            {selectedFile && (
              <div className="mt-4 flex flex-col gap-3 rounded-xl border border-emerald-300/15 bg-emerald-300/[0.05] p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-emerald-100">{selectedFile.name}</p>
                  <p className="mt-1 text-[11px] text-slate-400">{fileSize} · Selected on this device</p>
                </div>
                <button type="button" onClick={() => { setSelectedFile(null); setNotice(""); }} className="w-fit text-xs font-semibold text-slate-400 hover:text-white">Remove file</button>
              </div>
            )}
          </section>

          <section className="rounded-3xl border border-white/[0.09] bg-[#10131e] p-5 sm:p-7">
            <p className="text-xs font-bold tracking-[0.18em] text-fuchsia-300">02 / VIDEO DETAILS</p>
            <h2 className="mt-2 text-xl font-bold">Give your video a story</h2>
            <div className="mt-6 space-y-5">
              <div>
                <div className="mb-2 flex items-center justify-between gap-3"><label htmlFor="video-title" className="text-xs font-semibold text-slate-300">Video title</label><span className="text-[10px] text-slate-500">{titleCount}/100</span></div>
                <input id="video-title" value={title} onChange={(event) => setTitle(event.target.value.slice(0, 100))} maxLength={100} placeholder="Give your video a clear, memorable title" className="w-full rounded-xl border border-white/10 bg-[#090c14] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-fuchsia-400/60" />
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between gap-3"><label htmlFor="video-description" className="text-xs font-semibold text-slate-300">Description</label><span className="text-[10px] text-slate-500">{descriptionCount}/2,000</span></div>
                <textarea id="video-description" value={description} onChange={(event) => setDescription(event.target.value.slice(0, 2000))} maxLength={2000} rows={5} placeholder="Tell viewers what your video is about..." className="w-full resize-y rounded-xl border border-white/10 bg-[#090c14] px-4 py-3.5 text-sm leading-6 text-white outline-none transition placeholder:text-slate-600 focus:border-fuchsia-400/60" />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div><label htmlFor="video-category" className="mb-2 block text-xs font-semibold text-slate-300">Category</label><select id="video-category" value={category} onChange={(event) => setCategory(event.target.value)} className="w-full rounded-xl border border-white/10 bg-[#090c14] px-4 py-3.5 text-sm text-white outline-none focus:border-fuchsia-400/60">{categories.map((item) => <option key={item}>{item}</option>)}</select></div>
                <div><label htmlFor="video-visibility" className="mb-2 block text-xs font-semibold text-slate-300">Visibility</label><select id="video-visibility" value={visibility} onChange={(event) => setVisibility(event.target.value)} className="w-full rounded-xl border border-white/10 bg-[#090c14] px-4 py-3.5 text-sm text-white outline-none focus:border-fuchsia-400/60"><option>Public</option><option>Unlisted</option><option>Private</option></select></div>
              </div>
            </div>
          </section>

          <section className="rounded-3xl border border-white/[0.09] bg-[#10131e] p-5 sm:p-7">
            <p className="text-xs font-bold tracking-[0.18em] text-fuchsia-300">03 / THUMBNAIL</p>
            <h2 className="mt-2 text-xl font-bold">Choose a cover image</h2>
            <p className="mt-1 text-xs leading-5 text-slate-500">A clear thumbnail helps people understand what your video is about.</p>
            <label htmlFor="studio-thumbnail" className="mt-5 flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#090c14] p-4 transition hover:border-fuchsia-300/40">
              <div className="min-w-0"><p className="truncate text-xs font-semibold text-slate-200">{thumbnailName || "Select a thumbnail image"}</p><p className="mt-1 text-[10px] text-slate-500">Image selection for preview only</p></div>
              <span className="shrink-0 rounded-full border border-white/15 px-4 py-2 text-[10px] font-bold text-slate-300">Browse</span>
              <input id="studio-thumbnail" type="file" accept="image/*" onChange={(event) => setThumbnailName(event.target.files?.[0]?.name || "")} className="sr-only" />
            </label>
          </section>

          {notice && <p role="status" className="rounded-xl border border-fuchsia-300/20 bg-fuchsia-300/[0.06] px-4 py-3 text-xs leading-5 text-fuchsia-100">{notice}</p>}

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Link href="/" className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3.5 text-xs font-bold text-slate-300 transition hover:bg-white/[0.05]">Save for later</Link>
            <button type="submit" className="rounded-full bg-fuchsia-500 px-7 py-3.5 text-xs font-bold text-white shadow-lg shadow-fuchsia-950/30 transition hover:bg-fuchsia-400">Review video details ↗</button>
          </div>
        </form>

        <aside className="space-y-5">
          <section className="rounded-3xl border border-white/[0.09] bg-[#10131e] p-5">
            <p className="text-xs font-bold tracking-[0.18em] text-cyan-200">YOUR WORKSPACE</p>
            <h2 className="mt-2 text-lg font-bold">Creator checklist</h2>
            <ul className="mt-5 space-y-4 text-xs text-slate-400">
              <li className="flex gap-3"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-fuchsia-400/10 text-fuchsia-200">1</span><span><strong className="block text-slate-200">Choose a video</strong><span className="mt-1 block leading-5">Select the file you want to prepare.</span></span></li>
              <li className="flex gap-3"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-fuchsia-400/10 text-fuchsia-200">2</span><span><strong className="block text-slate-200">Add details</strong><span className="mt-1 block leading-5">Write a title and description viewers can understand.</span></span></li>
              <li className="flex gap-3"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-fuchsia-400/10 text-fuchsia-200">3</span><span><strong className="block text-slate-200">Review your choices</strong><span className="mt-1 block leading-5">Check category, visibility and thumbnail.</span></span></li>
            </ul>
          </section>
          <section className="rounded-3xl border border-amber-300/15 bg-amber-300/[0.045] p-5">
            <span className="text-lg text-amber-200">ⓘ</span>
            <h3 className="mt-3 text-sm font-bold text-amber-100">Preview mode</h3>
            <p className="mt-2 text-xs leading-6 text-slate-400">This page currently selects files in your browser and checks the details you enter. It does not upload, save or publish videos yet. Your selections are not sent to TIVVO.</p>
          </section>
          <section className="rounded-3xl border border-white/[0.09] bg-gradient-to-br from-violet-500/10 to-cyan-500/[0.04] p-5">
            <p className="text-xs font-bold tracking-[0.16em] text-fuchsia-200">CREATOR TIP</p>
            <p className="mt-3 text-sm font-semibold leading-6">A good title tells people what they will get from watching.</p>
            <p className="mt-2 text-xs leading-5 text-slate-500">Keep it clear, accurate and true to your video.</p>
          </section>
        </aside>
      </div>

      <footer className="border-t border-white/[0.07] bg-[#070910]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-7 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <Link href="/" className="font-black tracking-[-0.07em] text-white">TIV<span className="text-fuchsia-400">VO</span></Link>
          <p>Creator Studio preview · Upload and publishing services are not connected yet.</p>
          <Link href="/explore" className="text-slate-300 hover:text-white">Explore TIVVO →</Link>
        </div>
      </footer>
    </main>
  );
}
