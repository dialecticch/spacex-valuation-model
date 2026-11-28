const { sign, hashCode } = require("../../server/tokens");
const { readBody, send } = require("../../server/http");

module.exports = async function request(req, res) {
  if (req.method !== "POST") return send(res, 405, { error: "POST only" });
  let body;
  try { body = await readBody(req); }
  catch (err) { return send(res, 400, { error: "Bad JSON" }); }
  const email = String(body.email || "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return send(res, 400, { error: "Email required" });
  const code = String(Math.floor(100000 + Math.random() * 900000));
  const exp = Date.now() + 15 * 60 * 1000;
  const token = sign({ email, purpose: "code", codeHash: hashCode(code), exp });
  if (process.env.RESEND_API_KEY && process.env.AUTH_FROM_EMAIL) {
    const sent = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        authorization: "Bearer " + process.env.RESEND_API_KEY,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.AUTH_FROM_EMAIL,
        to: email,
        subject: "Your Dialectic SpaceX sign-in code",
        text: "Your code is " + code + ". It expires in 15 minutes.",
      }),
    });
    if (!sent.ok) return send(res, 502, { error: "Email was not sent" });
    return send(res, 200, { delivery: "email", token });
  }
  return send(res, 200, {
    delivery: "preview",
    token,
    code,
    note: "RESEND_API_KEY is not set, so the code is returned to the browser. Do not use this mode for a public production login.",
  });
};
