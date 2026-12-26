// 應用領域標籤：讓企業一眼看出這項成果跟哪個產業有關
export default function FieldTag({ name }: { name: string }) {
  return (
    <p className="mt-1.5">
      <span className="inline-block rounded border border-white/25 px-2 py-0.5 text-xs text-white/85">應用領域：{name}</span>
    </p>
  );
}
