"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { loadProfile, saveProfile } from "../profile-storage";

const DEFAULT_BIO = "Sharing ideas, stories and discoveries. Welcome to my corner of TIVVO.";

export default function EditProfilePage() {
  const [displayName, setDisplayName] = useState("TIVVO Creator");
  const [username, setUsername] = useState("tivvo_creator");
  const [bio, setBio] = useState(DEFAULT_BIO);
  const [avatar, setAvatar] = useState(null);
  const [banner, setBanner] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState("");
  const [bannerPreview, setBannerPreview] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    let avatarUrl = "";
    let bannerUrl = "";

    loadProfile().then((profile) => {
      if (!active) return;
      setDisplayName(profile.displayName || "TIVVO Creator");
      setUsername(profile.username || "tivvo_creator");
      setBio(profile.bio || "");
      if (profile.avatar) {
        avatarUrl = URL.createObjectURL(profile.avatar);
        setAvatarPreview(avatarUrl);
      }
      if (profile.banner) {
        bannerUrl = URL.createObjectURL(profile.banner);
        setBannerPreview(bannerUrl);
      }
    }).catch((error) => {
      if (active) setNotice(error.message);
    }).finally(() => {
      if (active) setLoading(false);
    });

    return () => {
      active = false;
      if (avatarUrl) URL.revokeObjectURL(avatarUrl);
      if (bannerUrl) URL.revokeObjectURL(bannerUrl);
    };
  }, []);

  useEffect(() => {
    if (!avatar) return;
    const url = URL.createObjectURL(avatar);
    setAvatarPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [avatar]);

  useEffect(() => {
    if (!banner) return;
    const url = URL.createObjectURL(banner);
    setBannerPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [banner]);

  function chooseImage(event, kind) {
    const file = event.target.files?.[0];
    if (!file) return;
    const maxSize = kind === "avatar" ? 5 : 8;
    if (!file.type.startsWith("image/")) {
      setNotice("Please choose an image file.");
      event.target.value = "";
      return;
    }
    if (file.size > maxSize * 1024 * 1024) {
      setNotice(`Please choose an image smaller than ${maxSize} MB.`);
      event.target.value = "";
      return;
    }
    setNotice("");
    if (kind === "avatar") setAvatar(file);
    else setBanner(file);
  }

  async function handleSave(event) {
    event.preventDefault();
    setNotice("");
    try {
      const existing = await loadProfile();
      await saveProfile({
        displayName: displayName.trim(),
        username: username.trim(),
        bio: bio.trim(),
        avatar: avatar || existing.avatar || null,
        banner: banner || existing.banner || null,
      });
      setAvatar(null);
      setBanner(null);
      setNotice("Your profile details and images are saved in this browser on this device.");
    } catch (error) {
      setNotice(error.message || "Could not save your profile. Please try again.");
    }
  }

  return (
    <main className="min-h-screen bg-[#080a12] px-5 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-5xl">
        <header className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-black tracking-[-0.09em]">TIV<span className="text-fuchsia-400">VO</span></Link>
          <Link href="/profile" className="text-xs font-semibold text-slate-400 hover:text-white">Back to profile</Link>
        </header>

        <section className="mt-12">
          <p className="text-xs font-bold tracking-[0.22em] text-fuchsia-300">YOUR CREATOR IDENTITY</p>
          <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Edit profile</h1>
          <p className="mt-3 text-sm leading-6 text-slate-400">Add your profile picture and cover banner, then preview your creator page.</p>
        </section>

        <div className="mt-8 grid gap-7 lg:grid-cols-[1fr_300px]">
          <form onSubmit={handleSave} className="space-y-6 rounded-3xl border border-white/10 bg-[#10131e] p-6 sm:p-8">
            <div>
              <label htmlFor="profile-avatar" className="mb-2 block text-xs font-semibold text-slate-300">Profile picture</label>
              <div className="flex items-center gap-4">
                <div className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-full border border-white/15 bg-gradient-to-br from-fuchsia-400 to-violet-700 text-2xl font-black">
                  {avatarPreview ? <img src={avatarPreview} alt="Profile picture preview" className="h-full w-full object-cover" /> : displayName.slice(0, 1).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <input id="profile-avatar" type="file" accept="image/*" onChange={(event) => chooseImage(event, "avatar")} className="block w-full text-xs text-slate-300 file:mr-3 file:rounded-full file:border-0 file:bg-fuchsia-500 file:px-4 file:py-2 file:text-xs file:font-bold file:text-white" />
                  <p className="mt-2 text-[10px] text-slate-500">JPG, PNG or other browser-supported image. Maximum 5 MB.</p>
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="profile-banner" className="mb-2 block text-xs font-semibold text-slate-300">Profile banner / cover image</label>
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#090c14]">
                <div className="flex aspect-[16/5] items-center justify-center bg-gradient-to-r from-violet-900 via-fuchsia-900 to-cyan-900">
                  {bannerPreview ? <img src={bannerPreview} alt="Profile banner preview" className="h-full w-full object-cover" /> : <span className="text-xs text-white/60">Your cover image preview</span>}
                </div>
                <div className="p-3">
                  <input id="profile-banner" type="file" accept="image/*" onChange={(event) => chooseImage(event, "banner")} className="block w-full text-xs text-slate-300 file:mr-3 file:rounded-full file:border-0 file:bg-fuchsia-500 file:px-4 file:py-2 file:text-xs file:font-bold file:text-white" />
                  <p className="mt-2 text-[10px] text-slate-500">A wide image works best. Maximum 8 MB.</p>
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="profile-name" className="mb-2 block text-xs font-semibold text-slate-300">Display name</label>
              <input id="profile-name" value={displayName} onChange={(event) => setDisplayName(event.target.value.slice(0, 50))} maxLength={50} required className="w-full rounded-xl border border-white/10 bg-[#090c14] px-4 py-3.5 text-sm outline-none focus:border-fuchsia-400/60" />
            </div>

            <div>
              <label htmlFor="profile-username" className="mb-2 block text-xs font-semibold text-slate-300">Username</label>
              <input id="profile-username" value={username} onChange={(event) => setUsername(event.target.value.replace(/[^A-Za-z0-9_]/g, "").slice(0, 24))} required className="w-full rounded-xl border border-white/10 bg-[#090c14] px-4 py-3.5 text-sm outline-none focus:border-fuchsia-400/60" />
              <p className="mt-1.5 text-[10px] text-slate-500">Letters, numbers and underscores only.</p>
            </div>

            <div>
              <div className="mb-2 flex justify-between">
                <label htmlFor="profile-bio" className="text-xs font-semibold text-slate-300">Bio</label>
                <span className="text-[10px] text-slate-500">{bio.length}/160</span>
              </div>
              <textarea id="profile-bio" value={bio} onChange={(event) => setBio(event.target.value.slice(0, 160))} rows={4} maxLength={160} className="w-full resize-y rounded-xl border border-white/10 bg-[#090c14] px-4 py-3.5 text-sm leading-6 outline-none focus:border-fuchsia-400/60" />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button disabled={loading} className="rounded-full bg-fuchsia-500 px-6 py-3.5 text-xs font-bold hover:bg-fuchsia-400 disabled:opacity-50">Save profile</button>
              <Link href="/profile" className="rounded-full border border-white/15 px-6 py-3.5 text-center text-xs font-bold text-slate-300 hover:bg-white/5">Cancel</Link>
            </div>
            {notice && <p role="status" className="rounded-xl border border-white/10 bg-white/[0.04] p-3 text-xs leading-5 text-slate-200">{notice}</p>}
            <p className="text-[10px] leading-5 text-slate-500">Preview-stage storage: these images and details stay in this browser on this device. They are not uploaded to TIVVO servers or shared across devices yet.</p>
          </form>

          <aside className="h-fit rounded-3xl border border-white/10 bg-[#10131e] p-5">
            <p className="text-xs font-bold tracking-wider text-cyan-200">LIVE PREVIEW</p>
            <div className="mt-4 overflow-hidden rounded-xl border border-white/10">
              <div className="flex aspect-[16/6] items-center justify-center bg-gradient-to-r from-violet-900 via-fuchsia-900 to-cyan-900">
                {bannerPreview ? <img src={bannerPreview} alt="Banner preview" className="h-full w-full object-cover" /> : <span className="text-[10px] text-white/60">Cover banner</span>}
              </div>
              <div className="px-4 pb-4">
                <div className="-mt-8 grid h-16 w-16 place-items-center overflow-hidden rounded-full border-4 border-[#10131e] bg-gradient-to-br from-fuchsia-400 to-violet-700 text-xl font-black">
                  {avatarPreview ? <img src={avatarPreview} alt="Avatar preview" className="h-full w-full object-cover" /> : displayName.slice(0, 1).toUpperCase()}
                </div>
                <h2 className="mt-3 text-lg font-bold">{displayName || "Your display name"}</h2>
                <p className="mt-1 text-xs text-slate-400">@{username || "username"}</p>
                <p className="mt-4 text-xs leading-6 text-slate-300">{bio || "Your bio will appear here."}</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
