"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { loadProfile } from "./profile-storage";

const sampleVideos = [
  { title: "A new idea worth exploring", category: "Education", mark: "✳", tone: "from-cyan-400/30 to-blue-950" },
  { title: "Behind the creative process", category: "Culture", mark: "◈", tone: "from-amber-400/30 to-orange-950" },
  { title: "Building something new", category: "Technology", mark: "⌘", tone: "from-violet-400/30 to-indigo-950" },
];

export default function ProfilePage() {
  const [profile, setProfile] = useState({
    displayName: "TIVVO Creator",
    username: "tivvo_creator",
    bio: "Sharing ideas, stories and discoveries. Welcome to my corner of TIVVO.",
    avatar: null,
    banner: null,
  });
  const [avatarUrl, setAvatarUrl] = useState("");
  const [bannerUrl, setBannerUrl] = useState("");

  useEffect(() => {
    let active = true;
    let nextAvatarUrl = "";
    let nextBannerUrl = "";
    loadProfile().then((savedProfile) => {
      if (!active) return;
      setProfile(savedProfile);
      if (savedProfile.avatar) {
        nextAvatarUrl = URL.createObjectURL(savedProfile.avatar);
        setAvatarUrl(nextAvatarUrl);
      }
      if (savedProfile.banner) {
        nextBannerUrl = URL.createObjectURL(savedProfile.banner);
        setBannerUrl(nextBannerUrl);
      }
    }).catch(() => {});
    return () => {
      active = false;
      if (nextAvatarUrl) URL.revokeObjectURL(nextAvatarUrl);
      if (nextBannerUrl) URL.revokeObjectURL(nextBannerUrl);
    };
  }, []);

  return (
    <main className="min-h-screen bg-[#080a12] text-white">
      <header className="border-b border-white/[0.08] bg-[#080a12]/90">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link href="/" className="text-2xl font-black tracking-[-0.09em]">TIV<span className="text-fuchsia-400">VO</span></Link>
          <div className="flex gap-4 text-xs font-semibold text-slate-400">
            <Link href="/explore" className="hover:text-white">Explore</Link>
            <Link href="/studio" className="hover:text-white">Creator Studio</Link>
          </div>
        </nav>
      </header>
      <section className="border-b border-white/[0.07]">
        <div className="mx-auto max-w-7xl px-5 pt-6 sm:px-8">
          <div className="relative flex aspect-[16/5] max-h-72 items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-violet-950 via-fuchsia-950 to-cyan-950">
            {bannerUrl ? <img src={bannerUrl} alt="Creator cover banner" className="h-full w-full object-cover" /> : <span className="text-xs text-white/50">Your creator cover banner</span>}
          </div>
          <div className="flex flex-col gap-5 pb-8 sm:flex-row sm:items-end">
            <div className="-mt-12 ml-5 grid h-24 w-24 shrink-0 place-items-center overflow-hidden rounded-full border-4 border-[#080a12] bg-gradient-to-br from-fuchsia-400 to-violet-700 text-3xl font-black">
              {avatarUrl ? <img src={avatarUrl} alt="Creator profile picture" className="h-full w-full object-cover" /> : profile.displayName.slice(0, 1).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold tracking-[0.2em] text-fuchsia-300">CREATOR PROFILE PREVIEW</p>
              <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">{profile.displayName}</h1>
              <p className="mt-1 text-sm text-slate-400">@{profile.username}</p>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300">{profile.bio}</p>
            </div>
            <Link href="/profile/edit" className="inline-flex w-fit rounded-full border border-white/15 px-5 py-3 text-xs font-bold transition hover:border-fuchsia-300/50 hover:bg-white/5">Edit profile ↗</Link>
          </div>
          <div className="flex gap-8 border-t border-white/10 py-6 text-xs text-slate-400">
            <span><strong className="text-lg text-white">3</strong><br />Sample videos</span>
            <span><strong className="text-lg text-white">0</strong><br />Followers</span>
            <span><strong className="text-lg text-white">0</strong><br />Following</span>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="flex items-end justify-between gap-4">
          <div><p className="text-xs font-bold tracking-[0.2em] text-fuchsia-300">CREATOR SPACE</p><h2 className="mt-2 text-2xl font-bold">Videos</h2></div>
          <Link href="/studio" className="rounded-full bg-fuchsia-500 px-4 py-2.5 text-xs font-bold hover:bg-fuchsia-400">Create video +</Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sampleVideos.map((video) => (
            <article key={video.title} className="overflow-hidden rounded-2xl border border-white/10 bg-[#10131e]">
              <div className={"flex aspect-video items-center justify-center bg-gradient-to-br " + video.tone}><span className="text-6xl text-white/50">{video.mark}</span></div>
              <div className="p-4"><p className="text-[10px] font-bold tracking-wider text-fuchsia-200">{video.category.toUpperCase()}</p><h3 className="mt-2 text-sm font-bold">{video.title}</h3></div>
            </article>
          ))}
        </div>
        <p className="mt-6 text-xs leading-5 text-slate-500">This is sample profile content for the design preview. Profile details and images are saved only in this browser on this device. Real accounts, follower counts and uploaded videos will be connected later.</p>
      </section>
    </main>
  );
}
