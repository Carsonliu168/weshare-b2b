// 網站詢價表單的送出方式：送到 Google Apps Script（寄 Gmail＋存 Google 試算表）
// 部署好的網頁應用程式網址（結尾是 /exec）貼在這裡
export const INQUIRY_ENDPOINT = 'https://script.google.com/macros/s/AKfycbxmKaZxH63QXMsoQu_DD2SxaWEDYIE-3YuGL99FDRbO7k300N6ll6UxCyhuMIg0Los/exec';

// 只有 Apps Script 明確回覆 { ok: true }（已寄信、已存表）才算成功，其餘一律當失敗。
// Content-Type 用 text/plain，瀏覽器才不會先送預檢請求（Apps Script 不支援）。
export async function submitInquiry(source: 'zh' | 'en', data: Record<string, string>): Promise<boolean> {
  try {
    const res = await fetch(INQUIRY_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ source, data }),
    });
    if (!res.ok) return false;
    const json = await res.json();
    return json?.ok === true;
  } catch (err) {
    console.error('Inquiry submission failed:', err);
    return false;
  }
}
