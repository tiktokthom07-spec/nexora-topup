NEXORA TOPUP - Netlify package

Files:
- public/index.html: storefront
- netlify/functions/order.mjs: Telegram order function
- netlify.toml: Netlify build configuration

IMPORTANT:
1. Keep TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in Netlify environment variables only. Never put them in index.html.
2. Deploy this project using a Git-connected Netlify site or Netlify CLI so the Netlify Function is built. A static drag-and-drop upload may not deploy the function.
3. Add your real ACLEDA QR image at public/payment-qr.png before deployment.
4. Orders sent to Telegram do not verify payment automatically. Ask customers to send payment proof separately.
5. Prices are examples; confirm your supplier prices before accepting customer payments.
