export default function ProfileHero({ profile, isOwner }) {
  return (
    <section className="rounded-[2rem] bg-slate-950 px-8 py-8 text-white shadow-card">
      <div className="flex flex-col gap-6 md:flex-row md:items-center">
        <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-[1.5rem] bg-white/10 text-3xl font-bold uppercase">
          {profile.avatarUrl ? (
            <img
              src={profile.avatarUrl}
              alt={profile.displayName}
              className="h-full w-full object-cover"
            />
          ) : (
            profile.displayName?.slice(0, 1) || profile.username?.slice(0, 1)
          )}
        </div>

        <div className="flex-1">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-200">
            {isOwner ? "My Profile" : "Author Profile"}
          </p>
          <h1 className="mt-3 text-4xl font-bold">{profile.displayName}</h1>
          <p className="mt-2 text-slate-300">@{profile.username}</p>
          {profile.email ? <p className="mt-2 text-slate-300">{profile.email}</p> : null}
          <p className="mt-4 max-w-3xl text-slate-200">
            {profile.bio || "This user has not added a bio yet."}
          </p>
        </div>
      </div>
    </section>
  );
}
