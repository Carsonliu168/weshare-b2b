interface Props {
  paragraphs: string[];
  photos: { src: string; caption?: string }[];
  note?: string; // 每張照片下的來源說明；不填就只顯示圖說
  captionClass: string;
  noteClass?: string;
  dateline?: string; // 內文開頭的地點，例：台中訊
}

// 內文與照片：第一張放最前面，之後每兩段放一張；照片多、段落不夠時平均分散，避免全擠在文末
export default function ArticleBody({ paragraphs, photos, note, captionClass, noteClass = '', dateline }: Props) {
  const step = Math.min(2, paragraphs.length / Math.max(photos.length - 1, 1));
  const slot = (i: number) => Math.round(i * step);
  const photosAt = (n: number) =>
    photos
      .filter((_, i) => slot(i) === n)
      .map((p) => (
        <figure key={p.src} className="py-1">
          <img src={p.src} alt={p.caption ?? ''} className="w-full rounded-xl" />
          {(p.caption || note) && (
            <figcaption className={`mt-2 text-xs md:text-sm leading-relaxed ${noteClass}`}>
              {p.caption && <span className={`block ${captionClass}`}>{p.caption}</span>}
              {note}
            </figcaption>
          )}
        </figure>
      ));
  return (
    <>
      {photosAt(0)}
      {paragraphs.map((text, i) => (
        <div key={i} className="space-y-4">
          <p>
            {i === 0 && dateline && <strong>（{dateline}）</strong>}
            {text}
          </p>
          {photosAt(i + 1)}
        </div>
      ))}
    </>
  );
}
