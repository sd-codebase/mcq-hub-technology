// quizzydock.com/get: the one link put in posts. A phone goes straight to its own store; a computer is offered both.
import { NextRequest } from "next/server";

const PLAY = "https://play.google.com/store/apps/details?id=com.krishna.jsleet.quizzydock";
const APPLE = "https://apps.apple.com/in/app/quizzydock/id6758689291";

export const dynamic = "force-dynamic";

const card = (url: string, small: string, big: string) =>
  `<a href="${url}"><small>${small}</small><b>${big}</b></a>`;

export async function GET(request: NextRequest) {
  const agent = request.headers.get("user-agent") ?? "";
  const own = /android/i.test(agent) ? PLAY : /iphone|ipad|ipod/i.test(agent) ? APPLE : null;
  const headers = { "Cache-Control": "no-store", Vary: "User-Agent" };
  if (own) return new Response(null, { status: 302, headers: { ...headers, Location: own } });

  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Get the QuizzyDock app</title><meta property="og:title" content="Get the QuizzyDock app"><meta property="og:description" content="Coding MCQ, output and interview questions.">
<style>body{margin:0;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:24px;box-sizing:border-box;font-family:system-ui,sans-serif;color:#fff;text-align:center;background:linear-gradient(135deg,#0f0a2e,#1a1340,#2d1b52)}
img{width:128px;height:128px;border-radius:28px}h1{margin:0;font-size:26px}p{margin:0;color:#a5b4fc}
a{display:block;width:260px;padding:12px;border-radius:14px;background:#000;border:1px solid #555;color:#fff;text-decoration:none}small{display:block;font-size:12px}b{font-size:20px}</style></head>
<body><img src="/icon.png" alt="QuizzyDock"><h1>Get the QuizzyDock app</h1><p>Coding MCQ, output and interview questions.</p>${card(PLAY, "GET IT ON", "Google Play")}${card(APPLE, "Download on the", "App Store")}</body></html>`;
  return new Response(html, { headers: { ...headers, "Content-Type": "text/html; charset=utf-8" } });
}
