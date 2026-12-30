import type { VideoKind } from "@/lib/videos";

const styles: Record<VideoKind, string> = {
  "Real system": "bg-green-50 text-green-800",
  "Our own website": "bg-green-50 text-green-800",
  "Illustrative example": "bg-amber-50 text-amber-800",
  "Brand overview": "bg-slate-100 text-slate-700",
  "Working demo": "bg-sky-50 text-sky-800",
};

export default function VideoKindBadge({ kind }: { kind: VideoKind }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${styles[kind]}`}>
      {kind}
    </span>
  );
}
