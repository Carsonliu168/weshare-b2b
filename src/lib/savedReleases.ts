// 讀者收藏的新聞稿，只存在自己的瀏覽器裡
const KEY = 'weshare-saved-releases';

export function readSaved(): string[] {
  try {
    const ids: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(ids) ? ids.filter((id) => typeof id === 'string') : [];
  } catch {
    return []; // 無痕模式等情況讀不到，當作沒有收藏
  }
}

// 回傳收藏後的狀態；存不進去時回傳 null
export function toggleSaved(id: string): boolean | null {
  const ids = readSaved();
  const saved = !ids.includes(id);
  try {
    localStorage.setItem(KEY, JSON.stringify(saved ? [id, ...ids] : ids.filter((x) => x !== id)));
    return saved;
  } catch {
    return null;
  }
}
