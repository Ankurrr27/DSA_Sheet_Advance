import ProfileEditor from "@/components/profile-editor";

export default function EditProfilePage() {
  return <main className="profile-edit-page !min-h-screen !bg-[#101112] !px-6 !py-14 text-slate-100"><div className="profile-edit-shell !mx-auto !max-w-5xl">
    <header className="mb-8 border-b border-slate-800 pb-7">
      <span className="text-[11px] font-bold tracking-[0.2em] text-slate-400">STRIVER A2Z CURRICULUM</span>
      <h1 className="!mt-3 !text-4xl !font-extrabold tracking-tight text-white">Edit profile</h1>
      <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400">Keep your identity and profile image up to date across your DSA workspace.</p>
    </header>
    <ProfileEditor />
  </div></main>;
}
