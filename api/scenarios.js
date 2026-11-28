const { verify } = require("../server/tokens");
const { readBody, send } = require("../server/http");

function sessionFrom(req) {
  const header = req.headers.authorization || req.headers.Authorization || "";
  const token = String(header).replace(/^Bearer\s+/i, "");
  const payload = verify(token);
  if (!payload || payload.purpose !== "session") return null;
  return payload;
}

async function redis(command) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  const res = await fetch(url, {
    method: "POST",
    headers: { authorization: "Bearer " + token, "content-type": "application/json" },
    body: JSON.stringify(command),
  });
  if (!res.ok) return null;
  return res.json();
}

module.exports = async function scenarios(req, res) {
  const who = sessionFrom(req);
  if (!who) return send(res, 401, { error: "Sign in required" });
  const key = "situation:" + who.email;
  if (req.method === "GET") {
    const stored = await redis(["GET", key]);
    const rows = stored && stored.result ? JSON.parse(stored.result) : [];
    return send(res, 200, { storage: stored ? "server" : "browser", scenarios: rows });
  }
  if (req.method !== "POST") return send(res, 405, { error: "GET or POST" });
  let body;
  try { body = await readBody(req); }
  catch (err) { return send(res, 400, { error: "Bad JSON" }); }
  if (!process.env.UPSTASH_REDIS_REST_URL) {
    return send(res, 200, { storage: "browser", saved: false });
  }
  const stored = await redis(["GET", key]);
  const rows = stored && stored.result ? JSON.parse(stored.result) : [];
  rows.push({
    id: body.id,
    name: body.name,
    savedAt: body.savedAt,
    fairValue: body.fairValue,
    company: body.company || "spacex",
    snapshot: body.snapshot,
  });
  await redis(["SET", key, JSON.stringify(rows)]);
  return send(res, 200, { storage: "server", saved: true });
};
