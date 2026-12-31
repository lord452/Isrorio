const MAX_WISH_LENGTH = 900;
const allowedNames = new Set(["Амина", "Мухаммад", "Умар", "Сумая", "Фахридин", "Шугрона"]);
const requestsByIp = new Map();
const RATE_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 10;

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!botToken || !chatId) {
    return res.status(503).json({ error: "Telegram delivery is not configured" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: "Invalid request body" });
    }
  }
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const wish = typeof body?.wish === "string" ? body.wish.trim() : "";
  if (!allowedNames.has(name) || !wish || wish.length > MAX_WISH_LENGTH) {
    return res.status(400).json({ error: "Name or wish is invalid" });
  }

  const forwardedFor = req.headers["x-forwarded-for"];
  const ip = (typeof forwardedFor === "string" ? forwardedFor.split(",")[0] : req.socket?.remoteAddress) || "unknown";
  const now = Date.now();
  const recentRequests = (requestsByIp.get(ip) || []).filter((timestamp) => now - timestamp < RATE_WINDOW_MS);
  if (recentRequests.length >= MAX_REQUESTS_PER_WINDOW) {
    return res.status(429).json({ error: "Too many requests" });
  }

  try {
    const telegramResponse = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: `Новогоднее желание от ${name}:\n\n${wish}`
      })
    });
    if (!telegramResponse.ok) {
      console.error("Telegram rejected a wish delivery:", telegramResponse.status);
      return res.status(502).json({ error: "Telegram delivery failed" });
    }
    recentRequests.push(now);
    requestsByIp.set(ip, recentRequests);
    if (requestsByIp.size > 5000) {
      for (const [key, timestamps] of requestsByIp) {
        if (timestamps.every((timestamp) => now - timestamp >= RATE_WINDOW_MS)) requestsByIp.delete(key);
      }
    }
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error("Telegram wish delivery failed:", error.message);
    return res.status(502).json({ error: "Telegram delivery failed" });
  }
};
