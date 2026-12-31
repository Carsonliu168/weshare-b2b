interface Props {
  text: string;
  onClose: () => void;
}

// 沒有英文版時的說明卡片，停 2 秒後自己淡出。放在 relative 的容器裡，靠右顯示
export default function EditionNotice({ text, onClose }: Props) {
  return (
    <div role="status" onAnimationEnd={onClose} className="animate-notice absolute right-0 top-2 rounded border border-[#E0E0E0] bg-white px-5 py-4 text-left shadow-lg">
      <p className="font-bold text-[#1A1A1A]">國際版 International Edition</p>
      <p className="mt-1 text-sm text-[#5F6368]">{text}</p>
    </div>
  );
}
