/**
 * Vercel Serverless Function: /api/saga
 * Meneruskan request GET dan POST ke Google Apps Script (Code.gs)
 * menggunakan Environment Variables di sisi server.
 */

export default async function handler(req, res) {
  const scriptUrl = process.env.GOOGLE_APPS_SCRIPT_URL;
  const apiSecret = process.env.SAGA_API_SECRET || "";
  const ledgerTab = process.env.GOOGLE_SHEET_LEDGER_TAB || "SagaLedger";

  if (!scriptUrl) {
    return res.status(500).json({
      ok: false,
      error: "GOOGLE_APPS_SCRIPT_URL belum diatur di Environment Variables Vercel."
    });
  }

  try {
    if (req.method === "GET") {
      const url = new URL(scriptUrl);
      const query = req.query || {};

      Object.entries(query).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.set(key, String(value));
        }
      });

      url.searchParams.set("tab", ledgerTab);
      if (apiSecret) {
        url.searchParams.set("apiSecret", apiSecret);
      }

      const upstream = await fetch(url.toString(), {
        method: "GET",
        redirect: "follow"
      });

      const text = await upstream.text();
      const parsed = safeJsonParse(text);

      return res.status(upstream.ok ? 200 : upstream.status).json(
        parsed || { ok: false, error: "Respons GET dari Google Apps Script tidak valid." }
      );
    }

    if (req.method === "POST") {
      let body = req.body;
      if (typeof body === "string") {
        body = safeJsonParse(body) || {};
      }
      if (!body || typeof body !== "object") {
        body = {};
      }

      const payload = {
        ...body,
        tab: body.tab || ledgerTab,
        apiSecret
      };

      const upstream = await fetch(scriptUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload),
        redirect: "follow"
      });

      const text = await upstream.text();
      const parsed = safeJsonParse(text);

      return res.status(upstream.ok ? 200 : upstream.status).json(
        parsed || { ok: false, error: "Respons POST dari Google Apps Script tidak valid." }
      );
    }

    res.setHeader("Allow", ["GET", "POST"]);
    return res.status(405).json({
      ok: false,
      error: `Metode ${req.method} tidak diizinkan.`
    });
  } catch (err) {
    return res.status(502).json({
      ok: false,
      error: err?.message || "Gagal menghubungi Google Apps Script."
    });
  }
}

function safeJsonParse(raw) {
  if (!raw || typeof raw !== "string") return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
