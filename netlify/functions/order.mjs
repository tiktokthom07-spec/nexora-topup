
const catalog = {
  "Free Fire": {
    "100 Diamonds": 1,
    "310 Diamonds": 3,
    "520 Diamonds": 5,
    "1060 Diamonds": 10,
    "2180 Diamonds": 20,
    "5600 Diamonds": 50
  },
  "Mobile Legends": {
    "86 Diamonds": 1,
    "172 Diamonds": 2,
    "257 Diamonds": 3,
    "706 Diamonds": 8,
    "1412 Diamonds": 15,
    "Twilight Pass": 10
  },
  "PUBG Mobile": {
    "60 UC": 1,
    "325 UC": 5,
    "660 UC": 10,
    "1800 UC": 25,
    "3850 UC": 50,
    "8100 UC": 100
  },
  "Honor of Kings": {
    "80 Tokens": 1,
    "240 Tokens": 3,
    "400 Tokens": 5,
    "800 Tokens": 10,
    "2000 Tokens": 25,
    "4000 Tokens": 50
  }
};

export default async (req) => {
  if (req.method !== "POST") {
    return new Response(
      JSON.stringify({ error: "Method not allowed" }),
      { status: 405 }
    );
  }

  try {
    const body = await req.json();
    const { game, package: pkg, price, uid, server = "", contact } = body;

    if (
      !catalog[game] ||
      catalog[game][pkg] !== Number(price) ||
      !String(uid || "").trim() ||
      !String(contact || "").trim()
    ) {
      return new Response(
        JSON.stringify({ error: "ព័ត៌មាន Order មិនត្រឹមត្រូវ" }),
        { status: 400 }
      );
    }

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!token || !chatId) {
      return new Response(
        JSON.stringify({ error: "Telegram credentials មិនទាន់កំណត់" }),
        { status: 500 }
      );
    }

    const message = [
      "🛒 NEW NEXORA TOPUP ORDER",
      `🎮 Game: ${game}`,
      `📦 Package: ${pkg}`,
      `💵 Price: $${Number(price).toFixed(2)}`,
      `🆔 UID: ${String(uid).trim()}`,
      `🌐 Server: ${String(server).trim() || "N/A"}`,
      `☎️ Contact: ${String(contact).trim()}`
    ].join("\n");

    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: message
        })
      }
    );

    const result = await response.json();

    if (!response.ok || !result.ok) {
      return new Response(
        JSON.stringify({ error: "Telegram មិនអាចទទួល Order បាន" }),
        { status: 502 }
      );
    }

    return new Response(
      JSON.stringify({ ok: true }),
      { status: 200 }
    );

  } catch (error) {
    return new Response(
      JSON.stringify({ error: "Invalid request" }),
      { status: 400 }
    );
  }
};
