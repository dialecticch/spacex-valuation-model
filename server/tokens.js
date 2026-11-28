const crypto = require("crypto");

function secret() {
  return process.env.AUTH_SECRET || "preview-not-for-production";
}

function sign(payload, key) {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto.createHmac("sha256", key || secret()).update(body).digest("base64url");
  return body + "." + sig;
}

function verify(token, key) {
  if (!token || token.indexOf(".") < 0) return null;
  const parts = token.split(".");
  const body = parts[0];
  const sig = parts[1];
  const expect = crypto.createHmac("sha256", key || secret()).update(body).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expect);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
  if (payload.exp && Date.now() > payload.exp) return null;
  return payload;
}

function hashCode(code) {
  return crypto.createHash("sha256").update(String(code)).digest("hex");
}

module.exports = { sign, verify, secret, hashCode };
