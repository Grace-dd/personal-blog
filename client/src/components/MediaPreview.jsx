export default function MediaPreview({ item }) {
  if (item.type === "image") {
    return (
      <img
        src={item.url}
        alt={item.originalName}
        className="h-44 w-full rounded-2xl object-cover"
      />
    );
  }

  if (item.type === "video") {
    return (
      <video
        src={item.url}
        controls
        className="h-44 w-full rounded-2xl bg-slate-950 object-cover"
      />
    );
  }

  if (item.type === "audio") {
    return (
      <div className="flex h-44 flex-col justify-center rounded-2xl bg-slate-950 p-5 text-white">
        <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Audio</p>
        <p className="mt-3 truncate text-lg font-semibold">{item.originalName}</p>
        <audio src={item.url} controls className="mt-5 w-full" />
      </div>
    );
  }

  return null;
}
