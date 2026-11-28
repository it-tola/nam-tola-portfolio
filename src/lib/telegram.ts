export type ContactMessage = { name: string; email: string; message: string };

const esc = (s: string) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]!);

/** Sends to Telegram. Runs in mock mode (console log) unless TELEGRAM_MOCK=false and credentials are set. */
export async function sendToTelegram(m: ContactMessage) {
  const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chatId, TELEGRAM_MOCK } = process.env;
  const text = `<b>New portfolio message</b>\nName: ${esc(m.name)}\nEmail: ${esc(m.email)}\n\n${esc(m.message)}`;
  if (TELEGRAM_MOCK !== "false" || !token || !chatId) {
    console.log("[telegram:mock]\n" + text);
    return { mock: true };
  }
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text, parse_mode: "HTML" }),
  });
  if (!res.ok) throw new Error(`Telegram responded ${res.status}`);
  return { mock: false };
}
