// Shared login script for Truff Snacks.
// Create a Google Sheet as the main Owner, then Extensions > Apps Script, and paste this.
// Project Settings > Script properties: OWNER_EMAIL, CLIENT_ID, CLIENT_SECRET.
// Deploy > New deployment > Web app. Execute as: Me. Access: Anyone.

const API_VERSION = 1;
const DAY = 24 * 60 * 60 * 1000;
const TABS = {
  users: ["email", "name", "role", "active", "google_sub", "password_reset_at",
    "version", "updated_at", "updated_by", "password", "pin", "codes", "pin_off_at"],
  devices: ["device_id", "key_hash", "email", "platform", "shop", "created_at",
    "last_seen", "revoked"],
  activity: ["id", "at", "device_id", "entry"],
  pin_fails: ["id", "at", "device_id", "email"],
  used_codes: ["email", "code_id", "at", "device_id"],
};
const SECRET = /^v1:[A-Za-z0-9+\/=:_-]{8,8000}$/;
const EMAIL = /^[a-z0-9][a-z0-9._%+-]*@[a-z0-9.-]+\.[a-z]{2,}$/;
const ID = /^[A-Za-z0-9_-]{8,64}$/;

const prop = (k) => PropertiesService.getScriptProperties().getProperty(k) || "";
const setProp = (k, v) => PropertiesService.getScriptProperties().setProperty(k, v);
const owner = () => prop("OWNER_EMAIL").trim().toLowerCase();
const fail = (code) => { const e = new Error(code); e.code = code; throw e; };
const need = (ok, code) => { if (!ok) fail(code || "bad_request"); };

function sheet(name) {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let s = book.getSheetByName(name);
  if (!s) {
    s = book.insertSheet(name);
    put(s, 1, [TABS[name]]);
  }
  return s;
}
// Plain text format stops Sheets turning names or numbers into dates or formulas.
function put(s, row, values) {
  s.getRange(row, 1, values.length, values[0].length)
    .setNumberFormat("@").setValues(values);
}
function rows(name) {
  const data = sheet(name).getDataRange().getValues();
  return data.slice(1).map((r) =>
    Object.fromEntries(TABS[name].map((k, i) => [k, String(r[i] === undefined ? "" : r[i])])));
}
const cells = (name, o) => TABS[name].map((k) => String(o[k] === undefined ? "" : o[k]));
// One write for the whole tab, so a change is never half saved.
function save(name, list) {
  if (list.length) put(sheet(name), 2, list.map((o) => cells(name, o)));
}
function append(name, list) {
  if (list.length) put(sheet(name), sheet(name).getLastRow() + 1, list.map((o) => cells(name, o)));
}

function hash(text) {
  return Utilities.base64Encode(
    Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, text));
}
const random = () => Utilities.getUuid() + Utilities.getUuid();
function teamKey() {
  if (!prop("TEAM_KEY")) {
    setProp("TEAM_KEY", hash(random()));
    setProp("KEY_VERSION", "1");
  }
  return { teamKey: prop("TEAM_KEY"), keyVersion: Number(prop("KEY_VERSION")) };
}

function verify(idToken) {
  need(typeof idToken === "string" && idToken, "sign_in");
  let info;
  try {
    info = JSON.parse(UrlFetchApp.fetch(
      "https://oauth2.googleapis.com/tokeninfo?id_token=" + encodeURIComponent(idToken),
    ).getContentText());
  } catch (err) {
    fail("sign_in");
  }
  need(info.aud === prop("CLIENT_ID") && String(info.email_verified) === "true" &&
    Number(info.exp) * 1000 > Date.now(), "sign_in");
  return { email: String(info.email).toLowerCase(), sub: String(info.sub) };
}

// The main Owner is always an active Owner, whatever the Sheet says.
function users() {
  const list = rows("users");
  let main = list.find((u) => u.email === owner());
  if (!main) {
    main = { email: owner(), name: "Owner", version: "1", updated_at: Date.now() };
    list.push(main);
  }
  main.role = "owner";
  main.active = "true";
  return list;
}
function signedIn(req, list) {
  const who = verify(req.idToken);
  const u = list.find((x) => x.email === who.email);
  need(u && u.active === "true", "not_allowed");
  need(!u.google_sub || u.google_sub === who.sub, "not_allowed");
  u.google_sub = who.sub;
  return u;
}
function ownerOnly(req, list) {
  const u = signedIn(req, list);
  need(u.role === "owner", "not_allowed");
  return u;
}
function device(req) {
  const list = rows("devices");
  const d = list.find((x) => x.device_id === req.deviceId);
  need(d && typeof req.deviceKey === "string" && d.key_hash === hash(req.deviceKey), "not_enrolled");
  need(d.revoked !== "true", "revoked");
  d.last_seen = Date.now();
  save("devices", list);
  return d;
}
function roster(list) {
  return Object.assign({
    mainOwner: owner(),
    serverTime: Date.now(),
    users: list.map((u) => ({
      email: u.email, name: u.name, role: u.role, active: u.active === "true",
      googleSub: u.google_sub, passwordResetAt: Number(u.password_reset_at || 0),
      version: Number(u.version || 1), password: u.password, pin: u.pin,
      codes: u.codes, pinOffAt: Number(u.pin_off_at || 0),
    })),
    usedCodes: rows("used_codes").map((c) => ({ email: c.email, codeId: c.code_id })),
  }, teamKey());
}
const touch = (u, by) => {
  u.version = Number(u.version || 0) + 1;
  u.updated_at = Date.now();
  u.updated_by = by;
};

const ACTIONS = {
  token(req) {
    need(typeof req.deviceCode === "string" && req.deviceCode);
    const res = UrlFetchApp.fetch("https://oauth2.googleapis.com/token", {
      method: "post",
      muteHttpExceptions: true,
      payload: {
        client_id: prop("CLIENT_ID"),
        client_secret: prop("CLIENT_SECRET"),
        device_code: req.deviceCode,
        grant_type: "urn:ietf:params:oauth:grant-type:device_code",
      },
    });
    const t = JSON.parse(res.getContentText());
    // Only the identity goes back. Access and refresh tokens are dropped.
    return t.id_token ? { id_token: t.id_token } : { pending: t.error || "failed" };
  },

  enroll(req) {
    const list = users();
    const u = signedIn(req, list);
    need(req.platform === "windows" || req.platform === "android");
    const deviceId = Utilities.getUuid();
    const deviceKey = random();
    save("users", list);
    append("devices", [{
      device_id: deviceId, key_hash: hash(deviceKey), email: u.email, platform: req.platform,
      shop: "false", created_at: Date.now(), last_seen: Date.now(), revoked: "false",
    }]);
    return Object.assign({ deviceId, deviceKey }, roster(list));
  },

  pull(req) {
    device(req);
    return roster(users());
  },

  setSecret(req) {
    const list = users();
    const u = signedIn(req, list);
    need(["password", "pin", "codes"].indexOf(req.field) >= 0);
    need(req.field === "password" || u.role === "owner", "not_allowed");
    need(req.keyVersion === teamKey().keyVersion, "old_key");
    need(SECRET.test(req.value));
    u[req.field] = req.value;
    if (req.field === "pin") u.pin_off_at = "";
    touch(u, u.email);
    save("users", list);
    return { version: u.version };
  },

  upsertUser(req) {
    const list = users();
    const me = ownerOnly(req, list);
    const n = req.user || {};
    const email = String(n.email || "").trim().toLowerCase();
    const name = String(n.name || "").trim();
    need(EMAIL.test(email), "bad_email");
    need(name && name.length <= 60 && !/^[=+\-@]/.test(name), "bad_name");
    need(n.role === "owner" || n.role === "staff");
    need(typeof n.active === "boolean");
    let u = list.find((x) => x.email === email);
    need(Number(req.version || 0) === (u ? Number(u.version || 1) : 0), "stale");
    const losing = !n.active || n.role !== "owner";
    need(!(losing && (email === owner() || email === me.email)), "protected");
    // Only the main Owner may rename or reset the main Owner.
    need(email !== owner() || me.email === owner(), "protected");
    if (!u) {
      u = { email };
      list.push(u);
    } else if (u.role !== n.role) {
      // Owners need longer passwords; staff hold no PIN or codes.
      if (n.role === "owner") u.password = "";
      else { u.pin = ""; u.codes = ""; }
      u.password_reset_at = n.role === "owner" ? Date.now() : u.password_reset_at;
    }
    if (n.resetPassword) {
      u.password = "";
      u.password_reset_at = Date.now();
    }
    u.name = name;
    u.role = n.role;
    u.active = String(n.active);
    touch(u, me.email);
    save("users", list);
    if (!n.active) {
      const devices = rows("devices");
      devices.forEach((d) => { if (d.email === email && d.shop !== "true") d.revoked = "true"; });
      save("devices", devices);
    }
    return roster(list);
  },

  listDevices(req) {
    ownerOnly(req, users());
    return { devices: rows("devices").map((d) => ({
      deviceId: d.device_id, email: d.email, platform: d.platform, shop: d.shop === "true",
      revoked: d.revoked === "true", lastSeen: Number(d.last_seen || 0),
    })) };
  },
  revokeDevice: (req) => changeDevice(req, (d) => { d.revoked = "true"; }),
  setShopDevice: (req) => changeDevice(req, (d) => { d.shop = String(req.shop === true); }),

  // The Owner's device makes the new key and re-encrypts every hash with it.
  rotateKey(req) {
    const list = users();
    ownerOnly(req, list);
    need(req.keyVersion === teamKey().keyVersion, "old_key");
    need(/^[A-Za-z0-9+\/=]{43,64}$/.test(req.newKey) && req.newKey !== prop("TEAM_KEY"));
    list.forEach((u) => {
      const next = (req.secrets || {})[u.email] || {};
      // A secret saved after the Owner's device read the list must not be undone.
      if (u.password || u.pin || u.codes)
        need(Number((req.versions || {})[u.email]) === Number(u.version || 1), "stale");
      ["password", "pin", "codes"].forEach((f) => {
        if (!u[f]) return;
        need(SECRET.test(next[f]), "missing_secret");
        u[f] = next[f];
      });
    });
    save("users", list);
    setProp("TEAM_KEY", req.newKey);
    setProp("KEY_VERSION", String(req.keyVersion + 1));
    return { keyVersion: req.keyVersion + 1 };
  },

  // The app checks the code against its hash; this makes sure it works only once.
  useCode(req) {
    const d = device(req);
    const u = users().find((x) => x.email === req.email);
    need(u && u.active === "true" && u.role === "owner", "not_allowed");
    need(ID.test(req.codeId));
    need(!rows("used_codes").some((c) => c.email === u.email && c.code_id === req.codeId), "used");
    append("used_codes", [{ email: u.email, code_id: req.codeId, at: Date.now(), device_id: d.device_id }]);
    return {};
  },

  report(req) {
    const d = device(req);
    const fresh = (tab, items) => {
      const seen = new Set(rows(tab).map((r) => r.id));
      return (items || []).slice(0, 200).filter((i) => {
        if (!i || !ID.test(i.id) || seen.has(i.id)) return false;
        seen.add(i.id);
        return true;
      });
    };
    append("activity", fresh("activity", req.activity).map((a) => ({
      id: a.id, at: Date.now(), device_id: d.device_id,
      entry: JSON.stringify({ entry: String(a.entry).slice(0, 500), deviceTime: Number(a.at) || 0 }),
    })));
    append("pin_fails", fresh("pin_fails", req.pinFails).map((f) => ({
      id: f.id, at: Date.now(), device_id: d.device_id, email: String(f.email).toLowerCase(),
    })));
    const list = users();
    const fails = rows("pin_fails");
    let changed = false;
    list.forEach((u) => {
      const recent = fails.filter((f) => f.email === u.email &&
        Number(f.at) > Date.now() - DAY && Number(f.at) > Number(u.updated_at || 0));
      if (u.pin && recent.length >= 10) {
        u.pin = "";
        u.pin_off_at = Date.now();
        touch(u, "script");
        changed = true;
      }
    });
    if (changed) save("users", list);
    return {};
  },

  recovery(req) {
    const me = ownerOnly(req, users());
    need(/^[A-Z2-9]{4}(-[A-Z2-9]{4}){4}$/.test(req.code));
    const text = "Truff Snacks Owner recovery code: " + req.code +
      "\nOwner: " + me.email + "\nCreated: " + new Date();
    DriveApp.createFile("Truff-Snacks-recovery-code.txt", text);
    MailApp.sendEmail(me.email, "Truff Snacks recovery code", text);
    return {};
  },
};

function changeDevice(req, change) {
  ownerOnly(req, users());
  const list = rows("devices");
  const d = list.find((x) => x.device_id === req.deviceId);
  need(d, "not_found");
  change(d);
  save("devices", list);
  return {};
}

function doPost(e) {
  let out;
  const lock = LockService.getScriptLock();
  let locked = false;
  try {
    const req = JSON.parse(e.postData.contents);
    // The current app sends no action for a recovery code.
    const action = req.action || "recovery";
    need(owner() && prop("CLIENT_ID"), "not_set_up");
    need(Object.prototype.hasOwnProperty.call(ACTIONS, action));
    if (action !== "token") {
      lock.waitLock(20000);
      locked = true;
    }
    out = Object.assign({ ok: true }, ACTIONS[action](req));
  } catch (err) {
    out = { ok: false, error: err.code || "failed" };
  } finally {
    if (locked) lock.releaseLock();
  }
  out.apiVersion = API_VERSION;
  return ContentService.createTextOutput(JSON.stringify(out))
    .setMimeType(ContentService.MimeType.JSON);
}
