const { sign, verify, hashCode } = require("../../server/tokens");
const { readBody, send } = require("../../server/http");

module.exports = async function verifyCode(req, res) {
  if (req.method !== "POST") return send(res, 405, { error: "POST only" });
  let body;
  try { body = await readBody(req); }
  catch (err) { return send(res, 400, { error: "Bad JSON" }); }
  const email = String(body.email || "").trim().toLowerCase();
  const pending = verify(body.token);
  if (!pending || pending.purpose !== "code" || pending.email !== email) {
    return send(res, 401, { error: "Request a new code" });
  }
  if (pending.codeHash !== hashCode(body.code || "")) return send(res, 401, { error: "Code does not match" });
  const exp = Date.now() + 30 * 24 * 3600 * 1000;
  const token = sign({ email, purpose: "session", exp });
  return send(res, 200, {
    token,
    exp,
    storage: process.env.UPSTASH_REDIS_REST_URL ? "server" : "browser",
  });
};
