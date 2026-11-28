/**
 * Sign-in for saved scenarios.
 * Without RESEND_API_KEY the one-time code is shown on screen (preview).
 * Scenarios always stay in this browser. If Upstash is configured they also sync.
 */
(function (root) {
  const AUTH = "situation.auth.v1";
  const BOOK = "situation.scenarios.v1";

  function current() {
    try {
      const raw = localStorage.getItem(AUTH);
      if (!raw) return null;
      const session = JSON.parse(raw);
      if (!session.email || (session.exp && Date.now() > session.exp)) return null;
      return session;
    } catch (err) {
      return null;
    }
  }

  function setSession(session) {
    localStorage.setItem(AUTH, JSON.stringify(session));
  }

  function book() {
    try { return JSON.parse(localStorage.getItem(BOOK) || "[]"); }
    catch (err) { return []; }
  }

  function writeBook(rows) {
    localStorage.setItem(BOOK, JSON.stringify(rows));
  }

  async function requestCode(email) {
    try {
      const res = await fetch("/api/auth/request", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) return res.json();
    } catch (err) { /* static preview has no API */ }
    const code = String(Math.floor(100000 + Math.random() * 900000));
    sessionStorage.setItem("situation.code", JSON.stringify({ email, code, exp: Date.now() + 15 * 60 * 1000 }));
    return { delivery: "preview", code, local: true };
  }

  async function verifyCode(email, code, pending) {
    if (!pending || !pending.local) {
      try {
        const res = await fetch("/api/auth/verify", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ email, code, token: pending && pending.token }),
        });
        if (res.ok) {
          const data = await res.json();
          setSession({ email, token: data.token, exp: data.exp, storage: data.storage || "browser" });
          return { ok: true };
        }
      } catch (err) { /* fall through to the local code */ }
    }
    let local = null;
    try { local = JSON.parse(sessionStorage.getItem("situation.code") || "null"); }
    catch (err) { local = null; }
    if (!local || local.email !== email || local.code !== String(code) || Date.now() > local.exp) {
      return { ok: false, message: "That code does not match." };
    }
    setSession({ email, exp: Date.now() + 30 * 24 * 3600 * 1000, storage: "browser" });
    sessionStorage.removeItem("situation.code");
    return { ok: true };
  }

  function scenariosFor(email) {
    return book().filter((row) => row.email === email && row.company === "spacex");
  }

  async function save(name) {
    const who = current();
    if (!who) return { ok: false, message: "Sign in before saving." };
    const payload = root.SituationRoom.snapshotForSave();
    const row = {
      id: "s-" + Date.now().toString(36),
      email: who.email,
      name: name || "Scenario",
      savedAt: new Date().toISOString(),
      fairValue: payload.fairValue,
      company: "spacex",
      snapshot: payload.snapshot,
    };
    const rows = book();
    rows.push(row);
    writeBook(rows);
    if (who.token) {
      try {
        await fetch("/api/scenarios", {
          method: "POST",
          headers: { "content-type": "application/json", authorization: "Bearer " + who.token },
          body: JSON.stringify(row),
        });
      } catch (err) { /* browser copy already stored */ }
    }
    return { ok: true, row };
  }

  function load(id) {
    const row = book().find((item) => item.id === id);
    if (!row) return;
    root.SituationRoom.loadSnapshot(row.snapshot);
  }

  function mount(parent) {
    const dialog = document.createElement("dialog");
    dialog.id = "auth-dialog";
    dialog.innerHTML = "<h2>Save a scenario</h2><p class='note' id='auth-note'></p><form id='auth-form'><label>Email<input type='email' name='email' required autocomplete='email'></label><label>Code<input type='text' name='code' inputmode='numeric' autocomplete='one-time-code'></label><div class='row-actions'><button type='submit' class='primary'>Continue</button><button type='button' id='auth-close'>Close</button></div></form><form id='save-form' hidden><label>Name<input type='text' name='name' value='My scenario'></label><div class='row-actions'><button type='submit' class='primary'>Save</button><button type='button' id='sign-out'>Sign out</button></div></form><ul class='saved' id='saved'></ul>";
    parent.appendChild(dialog);
    const note = dialog.querySelector("#auth-note");
    const form = dialog.querySelector("#auth-form");
    const saveForm = dialog.querySelector("#save-form");
    let pending = null;

    function renderSaved() {
      const list = dialog.querySelector("#saved");
      list.innerHTML = "";
      const who = current();
      if (!who) return;
      scenariosFor(who.email).slice().reverse().forEach((row) => {
        const li = document.createElement("li");
        const label = document.createElement("span");
        label.textContent = row.name + " · $" + row.fairValue.toFixed(2);
        const button = document.createElement("button");
        button.type = "button";
        button.className = "text-btn";
        button.textContent = "Open";
        button.addEventListener("click", () => {
          load(row.id);
          dialog.close();
        });
        li.append(label, button);
        list.appendChild(li);
      });
    }

    function showAccount() {
      const who = current();
      form.hidden = !!who;
      saveForm.hidden = !who;
      const sign = document.getElementById("signin");
      if (sign) sign.textContent = who ? who.email : "Sign in";
      note.textContent = who
        ? "Signed in as " + who.email + ". Scenarios stay in this browser" + (who.storage === "server" ? " and sync when storage is configured." : ". Set UPSTASH_REDIS_REST_URL to keep them on another device.")
        : "Enter your email. If email delivery is not configured, the code appears here.";
      renderSaved();
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const email = form.email.value.trim().toLowerCase();
      const code = form.code.value.trim();
      if (!code) {
        pending = await requestCode(email);
        note.textContent = pending.delivery === "email"
          ? "Code sent to " + email + "."
          : "Preview sign-in, no email provider. Your code is " + pending.code + ".";
        return;
      }
      const result = await verifyCode(email, code, pending);
      if (!result.ok) {
        note.textContent = result.message;
        return;
      }
      form.code.value = "";
      showAccount();
    });
    saveForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const result = await save(saveForm.name.value.trim());
      note.textContent = result.ok ? "Saved." : result.message;
      renderSaved();
    });
    dialog.querySelector("#sign-out").addEventListener("click", () => {
      localStorage.removeItem(AUTH);
      showAccount();
    });
    dialog.querySelector("#auth-close").addEventListener("click", () => dialog.close());

    root.SituationAuth.open = () => {
      showAccount();
      dialog.showModal();
    };
    showAccount();
  }

  root.SituationAuth = { current, mount, open() {} };
})(typeof globalThis !== "undefined" ? globalThis : this);
