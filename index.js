var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
(() => {
  "use strict";
  const W = window, D = document;
  const ctx = () => {
    try {
      return W.SillyTavern.getContext();
    } catch (e) {
      return {};
    }
  };
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const nl = (s) => esc(s).replace(/\n/g, "<br>");
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const BASE = (() => {
    try {
      const m = String(new Error().stack || "").match(/(https?:\/\/[^\s()'"]+?\/)index\.js/i);
      if (m && /miniphone/i.test(m[1])) return m[1];
    } catch (e) {
    }
    try {
      const sc = [].slice.call(D.querySelectorAll("script[src]")).map((x) => x.src).filter((x) => /miniphone/i.test(x));
      if (sc.length) return sc[sc.length - 1].replace(/[^/]*$/, "");
    } catch (e) {
    }
    return "/scripts/extensions/third-party/st-miniphone/";
  })();
  const hash = (t) => {
    let h = 2166136261;
    t = String(t);
    for (let i = 0; i < t.length; i++) {
      h ^= t.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  };
  const STK_N = 45;
  const stkStyle = (i) => {
    i = (i % STK_N + STK_N) % STK_N;
    return "background-image:url('".concat(BASE, "assets/stickers.webp');background-size:900% 500%;background-position:").concat(i % 9 / 8 * 100, "% ").concat(Math.floor(i / 9) / 4 * 100, "%");
  };
  const DB = /* @__PURE__ */ (() => {
    let dbp = null;
    const open = () => dbp || (dbp = new Promise((res, rej) => {
      try {
        const r = indexedDB.open("st-miniphone", 1);
        r.onupgradeneeded = () => r.result.createObjectStore("kv");
        r.onsuccess = () => res(r.result);
        r.onerror = () => rej(r.error);
      } catch (e) {
        rej(e);
      }
    }));
    return {
      async get(k) {
        try {
          const db = await open();
          return await new Promise((res, rej) => {
            const q = db.transaction("kv").objectStore("kv").get(k);
            q.onsuccess = () => res(q.result);
            q.onerror = () => rej(q.error);
          });
        } catch (e) {
          try {
            return JSON.parse(localStorage.getItem("stmp:" + k));
          } catch (x) {
            return void 0;
          }
        }
      },
      async set(k, v) {
        try {
          const db = await open();
          await new Promise((res, rej) => {
            const t = db.transaction("kv", "readwrite");
            t.objectStore("kv").put(v, k);
            t.oncomplete = res;
            t.onerror = () => rej(t.error);
          });
        } catch (e) {
          try {
            localStorage.setItem("stmp:" + k, JSON.stringify(v));
          } catch (x) {
          }
        }
      }
    };
  })();
  const DEF = () => ({
    contacts: [],
    msgs: {},
    moments: [],
    me: { persona: "" },
    api: { mode: "st", list: [], active: -1, temp: 0.9, max: 600, ctx: 30 },
    look: { mode: "day", bubble: "blue", wall: "", theme: "def", skin: "def", mb: "", tb: "" },
    bi: true,
    fab: { show: true, x: -1, y: -1 },
    link: { toPhone: true, toMain: "char", auto: true, n: 10, m: 12 },
    iso: "main",
    toSt: false,
    act: { on: false, min: 60 }
  });
  const VERSION = "1.4.4";
  const CHANGELOG = [
    ["1.4.4", "设置首页重做：大标题、更干净的分组卡片。"],
    ["1.4.3", "钱包首页重做：浅色、更精致的余额区、本月收支、叠放卡包、最近账单。"],
    ["1.4.2", "小票改成收银机出票：底部收银机一顿一顿往上吐纸，打完可以撕下或发给好友。"],
    ["1.4.1", "设置重做：首页按 连接 · 剧情 · 外观 · 数据 · 关于 分组，每一项点进去是单独的页面。"],
    ["1.4.0", "新 App：钱包。零钱、黑卡（自己开或者好友送的）、亲情卡（给好友设每月额度，TA 用卡消费会进你的账单）、账单（我的 / TA 的 / 统计，按月、可搜索）、记一笔。点账单会从出票口升起一张结单小票，能发给好友。聊天里的转账红包自动记账。"],
    ["1.3.0", "美化：捡手机的 7 个主题色、11 种气泡样式，星泡的 15 种气泡颜色（对方和我的分开选）。可以全局设，也能在每个聊天里单独设。夜间模式保持纯黑。"],
    ["1.2.0", "私聊：表情包（捡手机那套）、图片、语音、转账、红包、拍一拍、引用回复，角色也会用。角色主动发消息（可开关、可调间隔）。朋友圈：带图片描述，好友之间互相点赞评论，你发的也会有人点赞评论。"],
    ["1.1.0", "正文联动：手机能看到正文最近发生的事；手机聊天（含摘要）注入正文；正文里角色说发了消息，手机会收到。知情范围可选。数据可按角色卡或按聊天分开。备份：导出、导入、存进酒馆。设置里加了更新日志。"],
    ["1.0.2", "新的聊天提示词：输出格式、消息习惯、情境、对话示例。"],
    ["1.0.1", "双语翻译、聊天设置。"]
  ];
  let S = DEF();
  let saveT = 0;
  let curSpace = "main", mainStash = null;
  const dataOf = (o) => ({ contacts: o.contacts, msgs: o.msgs, moments: o.moments });
  function writeNow() {
    if (curSpace === "main") DB.set("state", S);
    else {
      DB.set("space:" + curSpace, dataOf(S));
      DB.set("state", Object.assign({}, S, mainStash || {}));
    }
    if (S.toSt) stBackup(true);
  }
  const save = () => {
    clearTimeout(saveT);
    saveT = setTimeout(() => {
      writeNow();
      try {
        linkMain();
      } catch (e) {
      }
    }, 250);
  };
  const chars = () => (ctx().characters || []).filter((c) => c && c.avatar);
  const charOf = (av) => chars().find((c) => c.avatar === av) || null;
  const cdata = (c) => c && c.data || {};
  const charAvatar = (av) => "/thumbnail?type=avatar&file=" + encodeURIComponent(av);
  async function powerUser() {
    const c = ctx();
    if (c.powerUserSettings) return c.powerUserSettings;
    try {
      const m = await Promise.resolve().then(() => __toESM(require("../../../power-user.js")));
      return m.power_user || {};
    } catch (e) {
      return {};
    }
  }
  async function personas() {
    const pu = await powerUser();
    const names = pu.personas || {}, desc = pu.persona_descriptions || {};
    return Object.keys(names).map((id) => ({ id, name: names[id], desc: desc[id] && desc[id].description || "" }));
  }
  const personaAvatar = (id) => "/thumbnail?type=persona&file=" + encodeURIComponent(id);
  async function myPersona() {
    const list = await personas();
    const p = list.find((x) => x.id === S.me.persona);
    if (p) return p;
    const c = ctx();
    const pu = await powerUser();
    const cur = pu.user_avatar || W.user_avatar || "";
    const q = list.find((x) => x.id === cur);
    if (q) return q;
    return { id: "", name: c.name1 || "我", desc: pu.persona_description || "" };
  }
  async function worldNames() {
    try {
      const m = await Promise.resolve().then(() => __toESM(require("../../../world-info.js")));
      if (Array.isArray(m.world_names)) return m.world_names.slice();
    } catch (e) {
    }
    try {
      const c = ctx();
      const r = await fetch("/api/settings/get", { method: "POST", headers: c.getRequestHeaders ? c.getRequestHeaders() : { "Content-Type": "application/json" }, body: "{}" });
      const j = await r.json();
      return j.world_names || [];
    } catch (e) {
      return [];
    }
  }
  async function loadBook(name) {
    if (!name) return null;
    const c = ctx();
    try {
      if (c.loadWorldInfo) return await c.loadWorldInfo(name);
    } catch (e) {
    }
    try {
      const m = await Promise.resolve().then(() => __toESM(require("../../../world-info.js")));
      return await m.loadWorldInfo(name);
    } catch (e) {
      return null;
    }
  }
  const boundBook = (c) => cdata(c).extensions && cdata(c).extensions.world || c.world || "";
  const LANGS = ["中文", "English", "日本語", "한국어", "Français", "Deutsch", "Español", "Русский", "Italiano", "Português"];
  const LANG_ZH = { "English": "英语", "日本語": "日语", "한국어": "韩语", "Français": "法语", "Deutsch": "德语", "Español": "西班牙语", "Русский": "俄语", "Italiano": "意大利语", "Português": "葡萄牙语" };
  const langName = (l) => LANG_ZH[l] || l;
  function guessLang(c) {
    const t = [c && c.name, cdata(c).description, cdata(c).personality, cdata(c).scenario, c && c.description].join(" ");
    const R = [[/法国|法籍|巴黎|French|Français|francais/i, "Français"], [/日本|日籍|東京|东京|Japanese|日本語/i, "日本語"], [/韩国|韓国|首尔|Korean|한국/i, "한국어"], [/德国|德籍|柏林|German|Deutsch/i, "Deutsch"], [/西班牙|马德里|Spanish|Español/i, "Español"], [/俄罗斯|俄国|莫斯科|Russian|Русск/i, "Русский"], [/意大利|罗马人|米兰|Italian|Italiano/i, "Italiano"], [/葡萄牙|巴西|Portuguese|Português/i, "Português"], [/英国|美国|伦敦|纽约|English|American|British/i, "English"]];
    for (const [re, l] of R) if (re.test(t)) return l;
    return "中文";
  }
  const isZh = (s) => {
    const t = String(s || "").replace(new RegExp("[\\s\\d\\p{P}\\p{S}]", "gu"), "");
    if (!t) return true;
    const z = (t.match(/[\u4e00-\u9fff]/g) || []).length;
    return z / t.length > 0.5;
  };
  const langOf = (av) => {
    const k = contact(av);
    return k && k.lang || "中文";
  };
  const biOn = (av) => S.bi && langOf(av) !== "中文" && !(contact(av) || {}).zhOnly;
  function langRule(av) {
    const l = langOf(av), k = contact(av) || {};
    if (l === "中文" || k.zhOnly) return "";
    if (!S.bi) return "【语言】你的母语是".concat(langName(l), "，消息用").concat(langName(l), "写。");
    return "【语言｜最高优先级】你的母语是".concat(langName(l), "：每条消息用").concat(langName(l), "写，并在同一行末尾加「|||」再写这一条的简体中文翻译（格式：原文|||中文翻译）。每一行都要有翻译。");
  }
  async function fillTr(list) {
    const miss = list.filter((m) => m.r === "c" && !m.tr && !isZh(m.t));
    if (!miss.length) return;
    try {
      const t = await gen("你是翻译。把每一条外语逐条翻成自然的简体中文，条数和顺序不变，每条一行，不要编号，不要解释。", [{ role: "user", content: miss.map((m) => m.t.replace(/\n+/g, " / ")).join("\n") }]);
      const rows = String(t || "").replace(/<think>[\s\S]*?<\/think>/gi, "").split(/\n+/).map((x) => x.trim().replace(/^\d+[.、)]\s*/, "")).filter(Boolean);
      miss.forEach((m, i) => {
        if (rows[i]) m.tr = rows[i];
      });
      save();
    } catch (e) {
    }
  }
  const entryList = (book) => book && book.entries ? Object.values(book.entries).sort((a, b) => (a.order || 0) - (b.order || 0) || a.uid - b.uid) : [];
  const entryName = (e) => e.comment && e.comment.trim() || Array.isArray(e.key) && e.key.filter(Boolean).join("、") || "条目 " + e.uid;
  const contact = (av) => S.contacts.find((x) => x.id === av) || null;
  const nameOf = (av) => {
    const k = contact(av);
    const c = charOf(av);
    return k && k.remark || c && c.name || "已删除的角色";
  };
  function addContact(av) {
    if (contact(av)) return contact(av);
    const c = charOf(av);
    const k = { id: av, remark: "", bg: "", wb: { book: boundBook(c), uids: null }, unread: 0, t: Date.now(), lang: guessLang(c), zhOnly: false };
    S.contacts.unshift(k);
    S.msgs[av] = S.msgs[av] || [];
    save();
    return k;
  }
  async function gen(system, messages) {
    const a = S.api;
    if (a.mode === "custom") {
      const cn = a.list[a.active];
      if (!cn || !cn.url) throw new Error("还没有选好 API 连接，去 设置 里添加");
      const base = cn.url.replace(/\/+$/, "").replace(/\/chat\/completions$/, "");
      const r = await fetch(base + "/chat/completions", { method: "POST", headers: __spreadValues({ "Content-Type": "application/json" }, cn.key ? { Authorization: "Bearer " + cn.key } : {}), body: JSON.stringify({ model: cn.model, temperature: Number(a.temp), max_tokens: Number(a.max), messages: [{ role: "system", content: system }].concat(messages) }) });
      if (!r.ok) throw new Error("API 返回 " + r.status + "：" + (await r.text()).slice(0, 160));
      const j = await r.json();
      return j.choices && j.choices[0] && (j.choices[0].message ? j.choices[0].message.content : j.choices[0].text) || "";
    }
    const c = ctx();
    if (!c.generateRaw) throw new Error("这个版本的酒馆没有 generateRaw，去 设置 里改用自定义 API");
    try {
      const t = await c.generateRaw({ systemPrompt: system, prompt: messages, responseLength: Number(a.max) });
      if (typeof t === "string") return t;
    } catch (e) {
      if (!(e instanceof TypeError)) {
      }
    }
    const flat = messages.map((m) => (m.role === "user" ? "【对方】" : "【你】") + m.content).join("\n") + "\n【你】";
    return await c.generateRaw(flat, "", false, false, system, Number(a.max));
  }
  async function systemFor(av, task) {
    const c = charOf(av) || {};
    const d = cdata(c);
    const me = await myPersona();
    const k = contact(av) || {};
    const parts = [];
    parts.push("你是「".concat(c.name || "", "」，现在正用手机和「").concat(me.name, "」发消息。"));
    if (!task) parts.push("【输出格式｜最高优先级】\n- 只输出要发出去的消息内容，禁止旁白、动作、心理、括号补充、名字前缀、引号。\n- 可以一次发 1～6 条，每条单独一行。\n- 每条尽量短：多数 1～20 字，偶尔可以稍长，但不要写成段落。\n- 不要用完整议论文式回答，不要逐条回应对方说的每一个点。");
    const desc = d.description || c.description, pers = d.personality || c.personality, scen = d.scenario || c.scenario, example = d.mes_example || c.mes_example;
    if (desc) parts.push("【你的人设】\n" + desc);
    if (pers) parts.push("【性格】\n" + pers);
    if (scen) parts.push("【当前背景】\n" + scen);
    if (example) parts.push("【对话示例｜模仿语气和节奏】\n" + String(example).slice(0, 1800));
    if (me.desc) parts.push("【".concat(me.name, " 的人设】\n") + me.desc);
    const wb = k.wb || {};
    if (wb.book) {
      const b = await loadBook(wb.book);
      const es = entryList(b).filter((e) => !e.disable && (wb.uids == null ? e.constant : wb.uids.includes(e.uid)));
      if (es.length) parts.push("【世界书】\n" + es.map((e) => e.content).join("\n\n"));
    }
    const ml = mainLines(av);
    if (ml) parts.push("【正文里最近发生的事｜你记得这些，手机里说的话要和它一致，不要重复描述】\n" + ml);
    if (k.sum) parts.push("【你们之前在手机上聊过（摘要）】\n" + k.sum);
    const lr = langRule(av);
    if (lr) parts.push(lr);
    if (task) parts.push(task);
    else parts.push("【消息习惯】\n- 像真人打字：口语、碎片、有时省略主语。\n- 可以连发好几条短的，而不是一条长的。\n- 允许：语气词（啊、嗯、哈哈、草、卧槽、好吧）、重复字（好好好、嗯嗯）、轻微错别字或标点随意。\n- 不要每句都用完整标点；可以少用句号，多用省略、感叹、问号。\n- 对方说完一件事，你可以只回其中一部分，或者先回情绪再补信息。\n- 有时可以反问、转移话题、突然联想到别的事，而不是一直顺着对方说。\n- 用性格决定语气：冷淡就短，热情就密，毒舌就损。不要为了完整而丢掉性格。");
    if (!task) parts.push("【可以用的消息类型｜每种单独一行，标记放在行首】\n[表情包]表情的意思（比如：[表情包]开心转圈）\n[图片]照片里拍的是什么\n[语音]语音里说的话\n[转账]金额|备注\n[红包]金额|祝福语\n[拍一拍]\n[引用:对方的原话片段]你的回复\n对方给你转账或发红包时，可以用 [收下转账]、[退还转账]、[领取红包]。\n以文字为主，这些偶尔用，要符合人设和当下；不要每次都用，不要写在文字中间。");
    if (!task) parts.push("【情境】\n你现在在用手机聊天，可能正在忙、走路、躺着刷、刚看到消息。\n回复时可以自然带出这种状态（用文字表达，比如「等等我在外面」「刚看到」），但不要写动作描写。");
    const sub = ctx().substituteParams || ((s) => s);
    return sub(parts.join("\n\n").replace(/\{\{char\}\}/gi, c.name || "").replace(/\{\{user\}\}/gi, me.name));
  }
  function historyFor(av) {
    const list = (S.msgs[av] || []).slice(-Number(S.api.ctx || 30));
    const out = [];
    list.forEach((m) => {
      const role = m.r === "u" ? "user" : "assistant";
      const last = out[out.length - 1];
      const c = asText(m);
      if (last && last.role === role) last.content += "\n" + c;
      else out.push({ role, content: c });
    });
    if (!out.length || out[out.length - 1].role !== "user") out.push({ role: "user", content: "（对方没有说话，等你先发）" });
    return out;
  }
  const ST_TXT = { pend: "待收下", ok: "已收下", back: "已退还" };
  function asText(m) {
    const q = m.q ? "[引用:".concat(String(m.q.t).slice(0, 30), "]") : "";
    switch (m.k) {
      case "stk":
        return "[表情包]" + (m.t || "");
      case "img":
        return "[图片]" + (m.t || "一张照片");
      case "voice":
        return "[语音]" + m.t;
      case "tf":
        return "[转账]".concat(m.amt, "|").concat(m.t || "", "（").concat(ST_TXT[m.st || "pend"], "）");
      case "hb":
        return "[红包]".concat(m.amt, "|").concat(m.t || "", "（").concat(m.st === "ok" ? "已领取" : "未领取", "）");
      case "pat":
        return "[拍一拍]";
      case "rcpt":
        return "[小票]" + m.t;
      case "sys":
        return "（" + m.t + "）";
      default:
        return q + m.t;
    }
  }
  const TAG_RE = /^[\[【［]\s*(表情包|表情|图片|照片|语音|转账|红包|拍一拍|收下转账|退还转账|领取红包|引用\s*[:：]([^\]】］]*))\s*[\]】］]\s*[:：]?\s*(.*)$/;
  function tagMsg(line) {
    const m = line.match(TAG_RE);
    if (!m) return null;
    const tag = m[1], rest = (m[3] || "").trim();
    if (tag === "表情包" || tag === "表情") return { k: "stk", t: rest || "表情", n: hash(rest || "x") };
    if (tag === "图片" || tag === "照片") return { k: "img", t: rest || "一张照片" };
    if (tag === "语音") return rest ? { k: "voice", t: rest, dur: Math.max(2, Math.min(59, Math.round(rest.length / 3))) } : null;
    if (tag === "转账" || tag === "红包") {
      const [a, ...n] = rest.split(/[|｜]/);
      const amt = (parseFloat(String(a).replace(/[^\d.]/g, "")) || 52).toFixed(2);
      return { k: tag === "转账" ? "tf" : "hb", amt, t: n.join(" ").trim() || (tag === "红包" ? "恭喜发财，大吉大利" : ""), st: "pend" };
    }
    if (tag === "拍一拍") return { k: "pat" };
    if (tag === "收下转账" || tag === "退还转账" || tag === "领取红包") return { k: "act", a: tag };
    if (tag.startsWith("引用")) return rest ? { k: "", t: rest, q: { t: (m[2] || "").trim() } } : null;
    return null;
  }
  const cleanLine = (s, name) => s.trim().replace(new RegExp("^(【你】|" + (name || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*[:：])"), "").replace(/^["“”]|["“”]$/g, "").trim();
  function splitReply(t, name, bi) {
    const out = [];
    String(t || "").replace(/<think>[\s\S]*?<\/think>/gi, "").split(/\n+/).forEach((raw) => {
      let line = cleanLine(raw, name);
      if (!line) return;
      const tg = tagMsg(line);
      if (tg) {
        out.push(tg);
        return;
      }
      const tm = line.match(/^(?:翻译|中文|译)[:：]\s*(.+)$/);
      const pv = out[out.length - 1];
      if (bi && tm && pv && !pv.tr) {
        pv.tr = tm[1].trim();
        return;
      }
      const i = line.indexOf("|||");
      let o = line, tr = "";
      if (i >= 0) {
        o = line.slice(0, i).trim();
        tr = line.slice(i + 3).trim();
      }
      if (!bi) tr = "";
      if (bi && !tr && isZh(o) && pv && !pv.tr && !isZh(pv.t)) {
        pv.tr = o;
        return;
      }
      if (o) out.push({ t: o, tr });
    });
    return out.slice(0, 8);
  }
  const I = (p, w) => '<svg viewBox="0 0 24 24" width="'.concat(w || 22, '" height="').concat(w || 22, '" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">').concat(p, "</svg>");
  const IC = {
    msg: '<path d="M4 5h16v11H9l-5 4z"/>',
    chars: '<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19c.8-3.2 3-5 5.5-5s4.7 1.8 5.5 5"/><circle cx="17" cy="9" r="2.4"/><path d="M16 14.2c2.3.3 3.9 1.9 4.5 4.8"/>',
    user: '<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.9-3.8 3.6-6 7-6s6.1 2.2 7 6"/>',
    book: '<path d="M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h10"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    more: '<circle cx="6" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="18" cy="12" r="1"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    up: '<path d="M12 19V6M6 11l6-6 6 6"/>',
    chat: '<path d="M4 6h16v10H9l-5 4z"/>',
    add: '<circle cx="10" cy="8" r="3.4"/><path d="M3.5 20c.8-3.6 3.4-5.8 6.5-5.8"/><path d="M17 13v6M14 16h6"/>',
    moments: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',
    me: '<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.9-3.8 3.6-6 7-6s6.1 2.2 7 6"/>',
    heart: '<path d="M12 19s-7-4.4-7-9.2A3.8 3.8 0 0 1 12 7a3.8 3.8 0 0 1 7 2.8C19 14.6 12 19 12 19z"/>',
    refresh: '<path d="M19 8a7.5 7.5 0 1 0 .8 6"/><path d="M19 3.5V8h-4.5"/>',
    pen: '<path d="M5 19l1-4 10-10 3 3-10 10z"/>',
    phone: '<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    chev: '<path d="M9 5l7 7-7 7"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>'
  };
  const THEMES = [["def", "默认"], ["sakura", "樱花粉", "#fff3f6", "#ffe8ee", "#d9587e", "#f6d9e1"], ["ocean", "海盐蓝", "#f1f7fc", "#e3eef8", "#2f7fc1", "#e4eef6"], ["mint", "薄荷绿", "#f0faf5", "#e0f3ea", "#2e9a6a", "#e3f2ea"], ["caramel", "焦糖奶茶", "#faf4ec", "#f2e7d8", "#a8743c", "#f1e7da"], ["lav", "薰衣草", "#f6f3fc", "#ece6f8", "#7a5cc4", "#ece6f6"], ["ink", "墨夜", "#eef0f4", "#e2e5ec", "#3c4f78", "#e3e7ef"]];
  const SKINS = [["def", "默认"], ["pink", "粉色"], ["blue", "蓝色"], ["green", "绿色"], ["purple", "紫色"], ["night", "黑夜"], ["round", "圆角大"], ["square", "方角"], ["line", "描边"], ["grad", "渐变"], ["note", "便签"]];
  const BUBS = [["白色", "#FFFFFF", "#1E1E1E"], ["深灰", "#5A5A5A", "#FFFFFF"], ["黑色", "#1C1C1E", "#FFFFFF"], ["蓝色", "#4A90E2", "#FFFFFF"], ["天蓝", "#D6EBFB", "#1E3A55"], ["深蓝", "#24365C", "#FFFFFF"], ["粉色", "#F5B8CC", "#3A2230"], ["樱花", "#FDE7EE", "#4A2A36"], ["紫色", "#8E5CF0", "#FFFFFF"], ["薰衣草", "#ECE3FB", "#3A2A55"], ["薄荷", "#DDF3E8", "#1F4433"], ["奶黄", "#FFF3CF", "#4A3B12"], ["奶茶", "#EADCCB", "#3E2F22"], ["酒红", "#7A1F35", "#FFFFFF"], ["半透明", "rgba(255,255,255,.62)", "#1E1E1E"]];
  function themeCSS() {
    return THEMES.slice(1).map((t) => '#stmp-root[data-th="'.concat(t[0], '"]:not(.stmp-night){--p-page:').concat(t[2], ";--p-tab:").concat(t[3], ";--p-acc:").concat(t[4], '}#stmp-root[data-th="').concat(t[0], '"]:not(.stmp-night) .stmp-v-chat,#stmp-root[data-th="').concat(t[0], '"]:not(.stmp-night) .stmp-chatbg{background-color:').concat(t[5], "}")).join("");
  }
  function lookChat(el, k) {
    const sk = k && k.skin || S.look.skin || "def";
    SKINS.forEach((x) => el.classList.remove("stmp-sk-" + x[0]));
    if (sk !== "def") el.classList.add("stmp-sk-" + sk);
    const M = BUBS.find((b) => b[0] === (k && k.mb || S.look.mb)), T = BUBS.find((b) => b[0] === (k && k.tb || S.look.tb));
    el.style.removeProperty("--p-me");
    el.style.removeProperty("--p-me-ink");
    el.style.removeProperty("--p-them");
    el.style.removeProperty("--p-them-ink");
    if (M && sk === "def") {
      el.style.setProperty("--p-me", M[1]);
      el.style.setProperty("--p-me-ink", M[2]);
    }
    if (T && sk === "def") {
      el.style.setProperty("--p-them", T[1]);
      el.style.setProperty("--p-them-ink", T[2]);
    }
  }
  const skinPv = (k) => '<span class="stmp-skpv stmp-sk-'.concat(k, '"><span class="stmp-b them"><span>在干嘛呀</span></span><span class="stmp-b me"><span>想你了</span></span></span>');
  function lookUI(o, scope) {
    const thm = scope === "all" ? '<div class="stmp-lab">主题色（日间）</div><div class="stmp-sws">'.concat(THEMES.map((t) => '<button type="button" class="'.concat((S.look.theme || "def") === t[0] ? "on" : "", '" data-lk="theme" data-v="').concat(t[0], '"><i style="background:').concat(t[2] || "#F5F5F4", '"><b style="background:').concat(t[4] || "#1D1D1F", '"></b></i><em>').concat(t[1], "</em></button>")).join(""), "</div>") : "";
    const sk = '<div class="stmp-lab">气泡样式</div><div class="stmp-skg">'.concat((scope === "all" ? [] : [["", "跟随全局"]]).concat(SKINS).map((x) => '<button type="button" class="'.concat((o.skin || (scope === "all" ? "def" : "")) === x[0] ? "on" : "", '" data-lk="skin" data-v="').concat(x[0], '">').concat(skinPv(x[0] || S.look.skin || "def"), "<em>").concat(x[1], "</em></button>")).join(""), "</div>");
    const sw = (key, label) => '<div class="stmp-lab">'.concat(label, '</div><div class="stmp-sws">').concat([["", scope === "all" ? "默认" : "跟随全局"]].concat(BUBS.map((b) => [b[0], b[0], b[1], b[2]])).map((x) => '<button type="button" class="'.concat((o[key] || "") === x[0] ? "on" : "", '" data-lk="').concat(key, '" data-v="').concat(esc(x[0]), '"><i style="background:').concat(x[2] || "var(--p-field)", ";color:").concat(x[3] || "var(--p-sub)", '">Aa</i><em>').concat(x[1], "</em></button>")).join(""), "</div>");
    return '<div class="stmp-group pad">'.concat(thm).concat(sk).concat(sw("tb", "对方气泡颜色")).concat(sw("mb", "我的气泡颜色"), '<div class="stmp-lab" style="margin:10px 0 0">选了气泡样式（默认以外）时，气泡颜色跟着样式走。</div></div>');
  }
  let root = null, stack = [];
  function ensureRoot() {
    if (root && root.isConnected) return root;
    root = D.createElement("div");
    root.id = "stmp-root";
    root.innerHTML = '<div class="stmp-phone"><div class="stmp-status"><span class="stmp-clock"></span></div><div class="stmp-screens"></div><button type="button" class="stmp-home" aria-label="主屏"><i></i></button></div>';
    D.body.appendChild(root);
    root.querySelector(".stmp-home").addEventListener("click", () => {
      if (stack.length > 1) {
        stack = stack.slice(0, 1);
        render();
      } else closePhone();
    });
    root.addEventListener("click", (e) => {
      if (e.target === root) closePhone();
    });
    return root;
  }
  function look() {
    if (!root) return;
    root.classList.toggle("stmp-night", S.look.mode === "night");
    root.dataset.bubble = S.look.bubble || "blue";
    root.dataset.th = S.look.theme || "def";
    if (!D.getElementById("stmp-thcss")) {
      const st = D.createElement("style");
      st.id = "stmp-thcss";
      st.textContent = themeCSS();
      D.head.appendChild(st);
    }
  }
  function clock() {
    if (!root) return;
    const d = /* @__PURE__ */ new Date();
    const t = String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
    const el = root.querySelector(".stmp-clock");
    if (el && el.textContent !== t) el.textContent = t;
  }
  let hist = false;
  function openPhone() {
    ensureRoot();
    look();
    clock();
    root.classList.add("on");
    if (!stack.length) stack = [{ v: "home" }];
    render();
    if (!hist) {
      try {
        history.pushState({ stmp: 1 }, "");
        hist = true;
      } catch (e) {
      }
    }
  }
  function closePhone() {
    if (root) root.classList.remove("on");
    if (hist) {
      hist = false;
      try {
        if (history.state && history.state.stmp) history.back();
      } catch (e) {
      }
    }
  }
  W.addEventListener("popstate", () => {
    if (!hist || !root || !root.classList.contains("on")) return;
    hist = false;
    const sh = root.querySelector(".stmp-sheet");
    if (sh) {
      sh.remove();
    } else if (stack.length > 1) {
      stack.pop();
      render();
    } else {
      root.classList.remove("on");
      return;
    }
    try {
      history.pushState({ stmp: 1 }, "");
      hist = true;
    } catch (e) {
    }
  });
  const push = (v, p) => {
    stack.push(Object.assign({ v }, p || {}));
    render();
  };
  const pop = () => {
    if (stack.length > 1) stack.pop();
    render();
  };
  const top = () => stack[stack.length - 1];
  function toast(t) {
    const n = D.createElement("div");
    n.className = "stmp-toast";
    n.textContent = t;
    (root || D.body).appendChild(n);
    setTimeout(() => n.remove(), 1800);
  }
  function sheet(items) {
    const n = D.createElement("div");
    n.className = "stmp-sheet";
    n.innerHTML = '<div class="stmp-sheet-c">'.concat(items.map((x, i) => '<button type="button" data-i="'.concat(i, '" class="').concat(x.red ? "red" : "", '">').concat(esc(x.t), "</button>")).join(""), '<button type="button" class="cancel" data-i="-1">取消</button></div>');
    root.querySelector(".stmp-phone").appendChild(n);
    n.addEventListener("click", (e) => {
      const b = e.target.closest("[data-i]");
      if (e.target === n || b) {
        n.remove();
        if (b && +b.dataset.i >= 0) items[+b.dataset.i].f();
      }
    });
  }
  function pickImage(cb, max) {
    const inp = D.createElement("input");
    inp.type = "file";
    inp.accept = "image/*";
    inp.onchange = () => {
      const f = inp.files && inp.files[0];
      if (!f) return;
      const rd = new FileReader();
      rd.onload = () => {
        const im = new Image();
        im.onload = () => {
          const k = Math.min(1, (max || 1280) / Math.max(im.width, im.height));
          const cv = D.createElement("canvas");
          cv.width = Math.round(im.width * k);
          cv.height = Math.round(im.height * k);
          cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height);
          cb(cv.toDataURL("image/jpeg", 0.86));
        };
        im.src = rd.result;
      };
      rd.readAsDataURL(f);
    };
    inp.click();
  }
  const hdr = (title, opt) => '<div class="stmp-hd">'.concat(opt && opt.noback ? '<span class="stmp-hb"></span>' : '<button type="button" class="stmp-hb" data-act="back">'.concat(I(IC.back), "</button>"), '<div class="stmp-ht">').concat(title, "</div>").concat(opt && opt.right ? opt.right : '<span class="stmp-hb"></span>', "</div>");
  const fmtTime = (ts) => {
    const d = new Date(ts), n = /* @__PURE__ */ new Date();
    const hm2 = String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
    if (d.toDateString() === n.toDateString()) return hm2;
    const y = new Date(n);
    y.setDate(n.getDate() - 1);
    if (d.toDateString() === y.toDateString()) return "昨天 " + hm2;
    return d.getMonth() + 1 + "月" + d.getDate() + "日 " + hm2;
  };
  async function render() {
    ensureRoot();
    look();
    clock();
    const box = root.querySelector(".stmp-screens");
    const s = top();
    let html = "";
    try {
      html = await (V[s.v] || V.home)(s);
    } catch (e) {
      html = hdr("出错了") + '<div class="stmp-body"><div class="stmp-empty">'.concat(esc(e.message || e), "</div></div>");
    }
    if (top() !== s) return;
    const nav = s !== lastS;
    lastS = s;
    const oldSc = box.querySelector(".stmp-scroll");
    if (!nav && oldSc && s.v !== "chat") s.y = oldSc.scrollTop;
    box.innerHTML = '<div class="stmp-scr stmp-v-'.concat(s.v).concat(nav ? " stmp-anim" : "", '">').concat(html, "</div>");
    const sc = box.querySelector(".stmp-scroll");
    if (sc && s.v === "chat") sc.scrollTop = sc.scrollHeight;
    else if (sc && s.y) sc.scrollTop = s.y;
    if (A[s.v]) A[s.v](box.firstElementChild, s);
  }
  const V = {}, A = {};
  let lastS = null;
  V.home = () => {
    const apps = [["messages", "消息", IC.msg], ["wallet", "钱包", '<rect x="3.5" y="6" width="17" height="12" rx="2.5"/><path d="M3.5 10h17M15 14h2"/>'], ["characters", "角色", IC.chars], ["users", "用户", IC.user], ["worlds", "世界书", IC.book], ["settings", "设置", IC.gear]];
    const unread = S.contacts.reduce((n, k) => n + (k.unread || 0), 0);
    return '<div class="stmp-wall"'.concat(S.look.wall ? " style=\"background-image:url('".concat(S.look.wall, "')\"") : "", '></div><div class="stmp-apps">').concat(apps.map((a) => '<button type="button" class="stmp-app" data-go="'.concat(a[0], '"><span class="stmp-ai">').concat(I(a[2], 26)).concat(a[0] === "messages" && unread ? "<b>".concat(unread, "</b>") : "", '</span><span class="stmp-al">').concat(a[1], "</span></button>")).join(""), "</div>");
  };
  A.home = (el) => el.addEventListener("click", (e) => {
    const b = e.target.closest("[data-go]");
    if (b) {
      if (b.dataset.go === "wallet") myPersona().then((m) => {
        S._meName = m.name;
      });
      push(b.dataset.go, b.dataset.go === "messages" ? { tab: "chats" } : {});
    }
  });
  V.messages = async (s) => {
    const tab = s.tab || "chats";
    let body = "", title = "", right = "";
    if (tab === "chats") {
      title = "消息";
      const list = S.contacts.slice().sort((a, b) => (b.t || 0) - (a.t || 0));
      body = list.length ? list.map((k) => {
        const m = (S.msgs[k.id] || []).slice(-1)[0];
        return '<button type="button" class="stmp-row" data-chat="'.concat(esc(k.id), '"><span class="stmp-av" style="background-image:url(\'').concat(charAvatar(k.id), '\')"></span><span class="stmp-rm"><span class="stmp-rt"><b>').concat(esc(nameOf(k.id)), "</b><em>").concat(m ? fmtTime(m.ts) : "", '</em></span><span class="stmp-rs">').concat(m ? esc(m.k ? { stk: "[表情包]", img: "[图片]", voice: "[语音]", tf: "[转账]", hb: "[红包]", rcpt: "[小票]" }[m.k] || m.t || "" : m.t) : "还没有消息", "</span></span>").concat(k.unread ? '<i class="stmp-dot">'.concat(k.unread, "</i>") : "", "</button>");
      }).join("") : '<div class="stmp-empty">还没有好友。去「添加好友」把角色加进来。</div>';
    } else if (tab === "add") {
      title = "添加好友";
      const q = (s.q || "").toLowerCase();
      const list = chars().filter((c) => !q || String(c.name).toLowerCase().includes(q));
      body = '<div class="stmp-search"><input type="search" placeholder="搜索角色" value="'.concat(esc(s.q || ""), '" data-q="1"></div>') + list.map((c) => '<div class="stmp-row"><span class="stmp-av" style="background-image:url(\''.concat(charAvatar(c.avatar), '\')"></span><span class="stmp-rm"><b>').concat(esc(c.name), '</b><span class="stmp-rs">').concat(esc(String(cdata(c).description || c.description || "").slice(0, 40)), "</span></span>").concat(contact(c.avatar) ? '<span class="stmp-tag">已添加</span>' : '<button type="button" class="stmp-btn" data-addc="'.concat(esc(c.avatar), '">添加</button>'), "</div>")).join("");
    } else if (tab === "moments") {
      title = "朋友圈";
      right = '<button type="button" class="stmp-hb" data-act="mrefresh" aria-label="刷新">'.concat(I(IC.refresh), "</button>");
      const me = await myPersona();
      body = '<button type="button" class="stmp-compose" data-act="mpost">'.concat(I(IC.pen, 18), "<span>说点什么</span></button>") + (S.moments.length ? S.moments.map((p, i) => {
        const isMe = p.who === "@me";
        const nm = isMe ? me.name : nameOf(p.who);
        const av = isMe ? me.id ? personaAvatar(me.id) : "" : charAvatar(p.who);
        return '<div class="stmp-post"><span class="stmp-av" style="background-image:url(\''.concat(av, '\')"></span><div class="stmp-pm"><b>').concat(esc(nm), "</b><p>").concat(nl(p.text), "</p>").concat(p.tr ? '<p class="stmp-tr">'.concat(nl(p.tr), "</p>") : "").concat(p.img ? '<span class="stmp-card img"><small>图片</small>'.concat(nl(p.img), "</span>") : "", '<div class="stmp-pf"><em>').concat(fmtTime(p.ts), '</em><button type="button" class="stmp-like').concat(p.liked ? " on" : "", '" data-like="').concat(i, '">').concat(I(IC.heart, 16), "</button>").concat(isMe ? '<button type="button" class="stmp-mdel" data-mdel="'.concat(i, '">删除</button>') : "", "</div>").concat((p.likes || []).length || p.liked ? '<div class="stmp-lk2">'.concat(I(IC.heart, 13), " ").concat(esc([p.liked ? me.name : ""].concat((p.likes || []).map(nameOf)).filter(Boolean).join("、")), "</div>") : "").concat((p.cm || []).length ? '<div class="stmp-cm">'.concat(p.cm.map((c) => "<div><b>".concat(esc(nameOf(c.who)), "</b>：").concat(esc(c.t), "</div>")).join(""), "</div>") : "", "</div></div>");
      }).join("") : '<div class="stmp-empty">点右上角刷新，看看好友们发了什么。</div>');
    } else {
      title = "我";
      const me = await myPersona();
      body = '<div class="stmp-me"><span class="stmp-av big" style="background-image:url(\''.concat(me.id ? personaAvatar(me.id) : "", "')\"></span><div><b>").concat(esc(me.name), "</b><p>").concat(esc(String(me.desc || "").slice(0, 60)), '</p></div></div>\n        <div class="stmp-group"><button type="button" class="stmp-cell" data-go="users">切换人设<span>').concat(I(IC.chev, 16), '</span></button><button type="button" class="stmp-cell" data-go="settings">设置和美化<span>').concat(I(IC.chev, 16), "</span></button></div>");
    }
    const tabs = [["chats", "聊天", IC.chat], ["add", "添加好友", IC.add], ["moments", "朋友圈", IC.moments], ["me", "我", IC.me]];
    return hdr(title, { right }) + '<div class="stmp-body stmp-scroll">'.concat(body, '</div><div class="stmp-tabs">').concat(tabs.map((t) => '<button type="button" class="'.concat(t[0] === tab ? "on" : "", '" data-tab="').concat(t[0], '">').concat(I(t[2], 22), "<span>").concat(t[1], "</span></button>")).join(""), "</div>");
  };
  A.messages = (el, s) => {
    el.addEventListener("click", async (e) => {
      const t = e.target;
      if (t.closest('[data-act="back"]')) {
        pop();
        return;
      }
      const tb = t.closest("[data-tab]");
      if (tb) {
        s.tab = tb.dataset.tab;
        render();
        return;
      }
      const ch = t.closest("[data-chat]");
      if (ch) {
        push("chat", { id: ch.dataset.chat });
        return;
      }
      const ad = t.closest("[data-addc]");
      if (ad) {
        addContact(ad.dataset.addc);
        toast("已添加");
        render();
        return;
      }
      const go = t.closest("[data-go]");
      if (go) {
        push(go.dataset.go);
        return;
      }
      const lk = t.closest("[data-like]");
      if (lk) {
        const p = S.moments[+lk.dataset.like];
        p.liked = !p.liked;
        save();
        render();
        return;
      }
      const md = t.closest("[data-mdel]");
      if (md) {
        S.moments.splice(+md.dataset.mdel, 1);
        save();
        render();
        return;
      }
      const act = t.closest("[data-act]");
      const a = act && act.dataset.act;
      if (a === "mpost") {
        push("post");
        return;
      }
      if (a === "mrefresh") {
        await refreshMoments();
        return;
      }
    });
    const q = el.querySelector("[data-q]");
    if (q) q.addEventListener("input", () => {
      s.q = q.value;
      clearTimeout(q._t);
      q._t = setTimeout(() => {
        render().then(() => {
          const n = root.querySelector("[data-q]");
          if (n) {
            n.focus();
            n.setSelectionRange(n.value.length, n.value.length);
          }
        });
      }, 250);
    });
  };
  const MOM_TASK = (bi) => "【现在发一条朋友圈｜最高优先级】像真人发的日常：一到三句话，可以带一点心情，符合人设和最近发生的事。只输出朋友圈正文，不要引号、不要旁白。如果配了照片，最后另起一行写「[图片]照片里拍的是什么」。" + (bi ? "正文用你的母语写，正文后另起一行写「|||」加上整条的简体中文翻译。" : "");
  const CM_TASK = (who, txt) => "【现在在朋友圈评论｜最高优先级】".concat(who, " 发了朋友圈：「").concat(txt, "」。你在下面评论一句，口语、短，符合你和 TA 的关系。只输出评论内容，一句话，不要引号。");
  async function comment(k, p, who) {
    const t = strip(await gen(await systemFor(k.id, CM_TASK(who, p.text + (p.img ? "（配图：" + p.img + "）" : ""))), [{ role: "user", content: "评论这条朋友圈。" }])).split("\n")[0].replace(/^["“「]|["”」]$/g, "").trim();
    if (t) p.cm.push({ who: k.id, t: t.slice(0, 120) });
  }
  function interact(p, me) {
    const others = S.contacts.filter((k) => k.id !== p.who).sort(() => Math.random() - 0.5);
    p.likes = p.likes || [];
    others.slice(0, Math.ceil(others.length * (0.4 + Math.random() * 0.4))).forEach((k) => {
      if (!p.likes.includes(k.id)) p.likes.push(k.id);
    });
    return others.slice(0, Math.min(2, others.length));
  }
  async function refreshMoments() {
    if (!S.contacts.length) {
      toast("先添加好友");
      return;
    }
    const pick = S.contacts.slice().sort(() => Math.random() - 0.5).slice(0, Math.min(3, S.contacts.length));
    toast("好友们在发朋友圈…");
    const me = await myPersona();
    for (const k of pick) {
      try {
        const bi = biOn(k.id);
        const raw = strip(await gen(await systemFor(k.id, MOM_TASK(bi)), [{ role: "user", content: "发一条朋友圈。" }]));
        if (!raw) continue;
        let img = "";
        const body = raw.split("\n").filter((l) => {
          const m = l.match(/^[\[【]\s*(图片|照片)\s*[\]】]\s*[:：]?\s*(.*)$/);
          if (m) {
            img = m[2].trim() || "一张照片";
            return false;
          }
          return true;
        }).join("\n").trim();
        let o = body, tr = "";
        const j = body.indexOf("|||");
        if (j >= 0) {
          o = body.slice(0, j).trim();
          tr = body.slice(j + 3).trim();
        }
        if (bi && !tr && !isZh(o)) {
          const m = { r: "c", t: o };
          await fillTr([m]);
          tr = m.tr || "";
        }
        const p = { who: k.id, text: o.slice(0, 300), tr: bi ? tr : "", img, ts: Date.now(), liked: false, cm: [], likes: [] };
        S.moments.unshift(p);
        const cs = interact(p, me);
        if (cs[0] && Math.random() < 0.7) await comment(cs[0], p, nameOf(k.id));
        save();
        if (top().v === "messages") render();
      } catch (e) {
        toast(e.message || "生成失败");
        break;
      }
    }
    save();
    if (top().v === "messages") render();
  }
  V.post = () => hdr("发朋友圈", { right: '<button type="button" class="stmp-hb txt" data-act="send">发表</button>' }) + '<div class="stmp-body"><textarea class="stmp-ta" placeholder="这一刻的想法…" data-post="1"></textarea><div class="stmp-tip">发表后，好友可能会来评论。</div></div>';
  A.post = (el) => el.addEventListener("click", async (e) => {
    const a = e.target.closest("[data-act]");
    if (a && a.dataset.act === "back") {
      pop();
      return;
    }
    if (!a || a.dataset.act !== "send") return;
    const v = el.querySelector("[data-post]").value.trim();
    if (!v) return;
    const p = { who: "@me", text: v, ts: Date.now(), liked: false, cm: [] };
    S.moments.unshift(p);
    save();
    pop();
    const me = await myPersona();
    const cs = interact(p, me);
    save();
    for (const k of cs) {
      try {
        await comment(k, p, me.name);
        save();
        if (top().v === "messages") render();
      } catch (x) {
        break;
      }
    }
  });
  V.chat = (s) => {
    const k = contact(s.id) || addContact(s.id);
    k.unread = 0;
    save();
    fabDot();
    const list = S.msgs[s.id] || [];
    let lastTs = 0, html = "";
    const lastUser = (() => {
      for (let i = list.length - 1; i >= 0; i--) if (list[i].r === "u") return i;
      return -1;
    })();
    list.forEach((m, i) => {
      if (m.ts - lastTs > 5 * 60 * 1e3) html += '<div class="stmp-time">'.concat(fmtTime(m.ts), "</div>");
      lastTs = m.ts;
      const next = list[i + 1];
      const tail = !next || next.r !== m.r || next.ts - m.ts > 5 * 60 * 1e3;
      if (m.k === "pat" || m.k === "sys") html += '<div class="stmp-time" data-m="'.concat(i, '">').concat(esc(m.t), "</div>");
      else html += '<div class="stmp-b '.concat(m.r === "u" ? "me" : "them").concat(tail ? " tail" : "").concat(m.k ? " k-" + m.k : "", '" data-m="').concat(i, '">').concat(bodyOf(m), "</div>");
      if (i === lastUser && m.read) html += '<div class="stmp-read">'.concat(fmtTime(m.readTs || m.ts), " 已读</div>");
    });
    if (s.typing) html += '<div class="stmp-b them tail typing"><span><i></i><i></i><i></i></span></div>';
    return '<div class="stmp-chatbg"'.concat(k.bg ? " style=\"background-image:url('".concat(k.bg, "')\"") : "", '></div>\n      <div class="stmp-chd"><button type="button" class="stmp-cb" data-act="back">').concat(I(IC.back), '</button><button type="button" class="stmp-cwho" data-act="info"><span class="stmp-av" style="background-image:url(\'').concat(charAvatar(s.id), '\')"></span><span class="stmp-cn">').concat(esc(nameOf(s.id))).concat(I(IC.chev, 12), '</span></button><button type="button" class="stmp-cb" data-act="info">').concat(I(IC.more), '</button></div>\n      <div class="stmp-msgs stmp-scroll">').concat(html || '<div class="stmp-time">发消息给 ' + esc(nameOf(s.id)) + "。发完再点一下发送，对方才会回复。</div>", "</div>\n      ").concat(s.quote ? '<div class="stmp-qbar"><span>'.concat(esc(s.quote.who), "：").concat(esc(String(s.quote.t).slice(0, 40)), '</span><button type="button" data-act="qx">').concat(I(IC.x, 14), "</button></div>") : "", '\n      <div class="stmp-in"><button type="button" class="stmp-plus" data-act="plus">').concat(I(IC.plus, 20), '</button><div class="stmp-field"><textarea rows="1" placeholder="发消息" data-in="1"></textarea><button type="button" class="stmp-send" data-act="send" aria-label="发送">').concat(I(IC.up, 18), "</button></div></div>");
  };
  A.chat = (el, s) => {
    lookChat(el, contact(s.id));
    const ta = el.querySelector("[data-in]");
    const fit = () => {
      ta.style.height = "auto";
      ta.style.height = Math.min(120, ta.scrollHeight) + "px";
      el.querySelector(".stmp-send").classList.toggle("has", !!ta.value.trim());
    };
    ta.addEventListener("input", fit);
    if (s.draft) {
      ta.value = s.draft;
    }
    fit();
    ta.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey && !("ontouchstart" in W)) {
        e.preventDefault();
        el.querySelector(".stmp-send").click();
      }
    });
    el.addEventListener("click", async (e) => {
      const t = e.target;
      const a = t.closest("[data-act]");
      const av = a && a.dataset.act;
      if (av === "back") {
        s.draft = ta.value;
        pop();
        return;
      }
      if (av === "info") {
        s.draft = ta.value;
        push("chatset", { id: s.id });
        return;
      }
      if (av === "qx") {
        s.quote = null;
        s.draft = ta.value;
        render();
        return;
      }
      if (av === "plus") {
        s.draft = ta.value;
        const me = await myPersona();
        const send = (m) => {
          if (m.k === "tf" || m.k === "hb") addBill({ amt: -Number(m.amt), title: (m.k === "tf" ? "转账给 " : "红包给 ") + nameOf(s.id), cat: m.k === "tf" ? "转账" : "红包", note: m.t || "", pay: "零钱" });
          (S.msgs[s.id] = S.msgs[s.id] || []).push(Object.assign({ r: "u", ts: Date.now() }, m));
          contact(s.id).t = Date.now();
          save();
          render();
        };
        sheet([
          { t: "表情包", f: () => stkPanel((n) => send({ k: "stk", n, t: "表情" })) },
          { t: "图片（从相册）", f: () => pickImage((u) => form("这张图片拍的是什么", [{ label: "给对方看的描述，可以不填", ph: "比如：楼下的猫" }], (v) => send({ k: "img", src: u, t: v[0] || "一张照片" })), 900) },
          { t: "图片（写描述）", f: () => form("发一张图片", [{ label: "图片里是什么", ph: "比如：刚做好的蛋糕", need: 1, multi: 1 }], (v) => send({ k: "img", t: v[0] })) },
          { t: "语音", f: () => form("发语音", [{ label: "语音里说的话", ph: "想说的话", need: 1, multi: 1 }], (v) => send({ k: "voice", t: v[0], dur: Math.max(2, Math.min(59, Math.round(v[0].length / 3))) })) },
          { t: "转账", f: () => form("转账", [{ label: "金额", ph: "0.00", num: 1, need: 1 }, { label: "备注", ph: "可以不填" }], (v) => send({ k: "tf", amt: (parseFloat(v[0]) || 0).toFixed(2), t: v[1], st: "pend" })) },
          { t: "红包", f: () => form("发红包", [{ label: "金额", ph: "0.00", num: 1, need: 1 }, { label: "祝福语", ph: "恭喜发财，大吉大利" }], (v) => send({ k: "hb", amt: (parseFloat(v[0]) || 0).toFixed(2), t: v[1] || "恭喜发财，大吉大利", st: "pend" })) },
          { t: "拍一拍", f: () => send({ k: "pat", t: "你拍了拍 ".concat(nameOf(s.id)) }) },
          { t: "让对方回复", f: () => reply(s) },
          { t: "聊天设置", f: () => push("chatset", { id: s.id }) }
        ]);
        return;
      }
      if (av === "send") {
        const v = ta.value.trim();
        if (v) {
          (S.msgs[s.id] = S.msgs[s.id] || []).push(Object.assign({ r: "u", t: v, ts: Date.now() }, s.quote ? { q: s.quote } : {}));
          s.quote = null;
          contact(s.id).t = Date.now();
          save();
          ta.value = "";
          s.draft = "";
          render();
        } else reply(s);
        return;
      }
      const b = t.closest("[data-m]");
      if (b) {
        const i = +b.dataset.m, list = S.msgs[s.id], m = list[i];
        if (m.k === "rcpt") {
          const bb = WL().bills.find((x) => x.id === m.bid);
          if (bb) {
            showReceipt(bb);
            return;
          }
        }
        if (m.k === "pat" || m.k === "sys") {
          sheet([{ t: "删除", red: true, f: () => {
            list.splice(i, 1);
            save();
            render();
          } }]);
          return;
        }
        if (m.r === "c" && (m.k === "tf" || m.k === "hb") && (m.st || "pend") === "pend") {
          const done = (st, txt) => {
            m.st = st;
            if (st === "ok") addBill({ amt: Number(m.amt), title: (m.k === "tf" ? "收到转账 · " : "收到红包 · ") + nameOf(s.id), cat: m.k === "tf" ? "转账" : "红包", note: m.t || "", pay: "零钱" });
            list.push({ r: "u", k: "sys", t: txt, ts: Date.now() });
            save();
            render();
          };
          sheet(m.k === "tf" ? [{ t: "收下 ¥" + m.amt, f: () => done("ok", "你收下了转账") }, { t: "退还", red: true, f: () => done("back", "你退还了转账") }] : [{ t: "打开红包", f: () => {
            done("ok", "你领取了 " + nameOf(s.id) + " 的红包");
            toast("¥" + m.amt);
          } }]);
          return;
        }
        const quote = { t: "引用", f: () => {
          s.quote = { who: m.r === "u" ? "我" : nameOf(s.id), t: m.k ? asText(m) : m.t };
          s.draft = el.querySelector("[data-in]").value;
          render();
        } };
        const copy = { t: "复制", f: () => {
          try {
            navigator.clipboard.writeText(m.t || "");
            toast("已复制");
          } catch (x) {
          }
        } };
        if (m.k) {
          sheet([quote, ...m.r === "c" ? [{ t: "重新回复", f: () => {
            let j = list.length;
            while (j > 0 && list[j - 1].r === "c") j--;
            list.splice(j);
            save();
            reply(s);
          } }] : [], { t: m.r === "u" ? "撤回" : "删除", red: true, f: () => {
            list.splice(i, 1);
            save();
            render();
          } }]);
          return;
        }
        if (m.r === "u") sheet([quote, { t: "撤回", red: true, f: () => {
          list.splice(i, 1);
          save();
          render();
        } }, copy, { t: "编辑", f: () => {
          list.splice(i, 1);
          save();
          s.draft = m.t;
          render();
        } }]);
        else sheet([...m.tr ? [{ t: m.trHide ? "展开翻译" : "收起翻译", f: () => {
          m.trHide = !m.trHide;
          save();
          render();
        } }] : !isZh(m.t) ? [{ t: "翻译", f: async () => {
          await fillTr([m]);
          render();
        } }] : [], quote, copy, { t: "重新回复", f: () => {
          let j = list.length;
          while (j > 0 && list[j - 1].r === "c") j--;
          list.splice(j);
          save();
          reply(s);
        } }, { t: "删除", red: true, f: () => {
          list.splice(i, 1);
          save();
          render();
        } }]);
      }
    });
  };
  let busy = false;
  function pushPart(av, p) {
    const list = S.msgs[av] = S.msgs[av] || [];
    const who = nameOf(av);
    if (p.k === "act") {
      const want = p.a === "领取红包" ? "hb" : "tf";
      let m2 = null;
      for (let i = list.length - 1; i >= 0; i--) if (list[i].r === "u" && list[i].k === want && (list[i].st || "pend") === "pend") {
        m2 = list[i];
        break;
      }
      if (!m2) return false;
      m2.st = p.a === "退还转账" ? "back" : "ok";
      if (m2.st === "back") addBill({ amt: Number(m2.amt), title: "转账退回 · " + who, cat: "转账", pay: "零钱" });
      list.push({ r: "c", k: "sys", t: p.a === "领取红包" ? "".concat(who, " 领取了你的红包") : p.a === "退还转账" ? "".concat(who, " 退还了你的转账") : "".concat(who, " 收下了你的转账"), ts: Date.now() });
      return true;
    }
    if (p.k === "pat") {
      list.push({ r: "c", k: "pat", t: "".concat(who, " 拍了拍你"), ts: Date.now() });
      return true;
    }
    const m = Object.assign({ r: "c", ts: Date.now() }, p);
    if (!m.k) delete m.k;
    if (m.q && !m.q.who) m.q.who = "我";
    list.push(m);
    return true;
  }
  function form(title, fields, ok) {
    const n = D.createElement("div");
    n.className = "stmp-dlg";
    n.innerHTML = '<div class="stmp-dlg-c"><b>'.concat(esc(title), "</b>").concat(fields.map((f, i) => "<label><span>".concat(esc(f.label), '</span><div class="stmp-fieldrow"><').concat(f.multi ? 'textarea rows="3"' : "input", ' data-i="').concat(i, '" ').concat(f.num ? 'inputmode="decimal"' : "", ' placeholder="').concat(esc(f.ph || ""), '" value="').concat(esc(f.v || ""), '">').concat(f.multi ? esc(f.v || "") + "</textarea>" : "", '<button type="button" class="stmp-clr" data-x="').concat(i, '">').concat(I(IC.x, 14), "</button></div></label>")).join(""), '<div class="stmp-dlg-b"><button type="button" data-a="no">取消</button><button type="button" data-a="ok" class="pri">好</button></div></div>');
    root.querySelector(".stmp-phone").appendChild(n);
    const ins = [].slice.call(n.querySelectorAll("[data-i]"));
    setTimeout(() => ins[0] && ins[0].focus(), 50);
    n.addEventListener("click", (e) => {
      const x = e.target.closest("[data-x]");
      if (x) {
        ins[+x.dataset.x].value = "";
        ins[+x.dataset.x].focus();
        return;
      }
      const b = e.target.closest("[data-a]");
      if (!b && e.target !== n) return;
      if (b && b.dataset.a === "ok") {
        const v = ins.map((x2) => x2.value.trim());
        if (fields.some((f, i) => f.need && !v[i])) {
          toast("还没填");
          return;
        }
        n.remove();
        ok(v);
      } else n.remove();
    });
  }
  function stkPanel(cb) {
    const n = D.createElement("div");
    n.className = "stmp-sheet";
    n.innerHTML = '<div class="stmp-stkp">'.concat(Array.from({ length: STK_N }, (_, i) => '<button type="button" data-k="'.concat(i, '" style="').concat(stkStyle(i), '" aria-label="表情"></button>')).join(""), "</div>");
    root.querySelector(".stmp-phone").appendChild(n);
    n.addEventListener("click", (e) => {
      const b = e.target.closest("[data-k]");
      if (e.target === n || b) {
        n.remove();
        if (b) cb(+b.dataset.k);
      }
    });
  }
  function bodyOf(m) {
    const q = m.q ? '<i class="stmp-q">'.concat(esc(m.q.who || "")).concat(m.q.who ? "：" : "").concat(esc(String(m.q.t).slice(0, 40)), "</i>") : "";
    switch (m.k) {
      case "rcpt":
        return '<span class="stmp-card rcpt"><small>结单小票</small><b>'.concat(esc(m.t), "</b><em>点开查看</em></span>");
      case "stk":
        return '<div class="stmp-stk" style="'.concat(stkStyle(m.n != null ? m.n : hash(m.t || "x")), '" title="').concat(esc(m.t || ""), '"></div>');
      case "img":
        return m.src ? '<img class="stmp-pic" src="'.concat(m.src, '" alt="">') : '<span class="stmp-card img"><small>图片</small>'.concat(nl(m.t), "</span>");
      case "voice":
        return '<span class="stmp-voice"><b>'.concat(I('<path d="M8 9a5 5 0 0 1 0 6M11 6a9 9 0 0 1 0 12M5 11.5v1"/>', 16), " ").concat(m.dur || 3, "″</b><em>").concat(nl(m.t), "</em></span>");
      case "tf":
      case "hb":
        return '<span class="stmp-card money '.concat(m.k).concat(m.st && m.st !== "pend" ? " done" : "", '"><small>').concat(m.k === "tf" ? "转账" : "红包", "</small><b>").concat(m.k === "tf" ? "¥" + esc(m.amt) : esc(m.t || "恭喜发财，大吉大利"), "</b><em>").concat(m.k === "tf" ? esc(m.t || "") + (m.t ? " · " : "") + ST_TXT[m.st || "pend"] : m.st === "ok" ? "已领取 ¥" + esc(m.amt) : "未领取", "</em></span>");
      default:
        return "<span>".concat(q).concat(nl(m.t)).concat(m.tr && !m.trHide ? '<em class="stmp-tr">'.concat(nl(m.tr), "</em>") : "", "</span>");
    }
  }
  async function reply(s) {
    if (busy) return;
    busy = true;
    const id = s.id;
    s.typing = true;
    render();
    try {
      const c = charOf(id);
      const text = await gen(await systemFor(id), historyFor(id));
      const bi = biOn(id);
      const parts = splitReply(text, c && c.name, bi);
      const list = S.msgs[id] = S.msgs[id] || [];
      const now = Date.now();
      list.forEach((m) => {
        if (m.r === "u" && !m.read) {
          m.read = true;
          m.readTs = now;
        }
      });
      s.typing = false;
      if (!parts.length) {
        toast("对方没有回复");
      }
      for (let i = 0; i < parts.length; i++) {
        if (!pushPart(id, parts[i])) continue;
        contact(id).t = Date.now();
        save();
        if (top() === s) {
          s.typing = i < parts.length - 1;
          await render();
          await sleep(450);
        } else contact(id).unread = (contact(id).unread || 0) + 1;
      }
      if (bi) {
        await fillTr(list.slice(-parts.length).filter((m) => !m.k));
      }
    } catch (e) {
      s.typing = false;
      toast(e.message || "生成失败");
    }
    s.typing = false;
    busy = false;
    save();
    if (top() === s) render();
  }
  V.chatset = async (s) => {
    const k = contact(s.id) || addContact(s.id);
    const c = charOf(s.id) || {};
    const names = await worldNames();
    const wb = k.wb || (k.wb = { book: boundBook(c), uids: null });
    const book = wb.book ? await loadBook(wb.book) : null;
    const es = entryList(book);
    return hdr("聊天设置") + '<div class="stmp-body stmp-scroll">\n      <div class="stmp-me center"><span class="stmp-av big" style="background-image:url(\''.concat(charAvatar(s.id), "')\"></span><b>").concat(esc(c.name || ""), '</b></div>\n      <div class="stmp-gl">备注</div><div class="stmp-group"><div class="stmp-fieldrow"><input data-remark="1" value="').concat(esc(k.remark), '" placeholder="').concat(esc(c.name || "备注名"), '"><button type="button" class="stmp-clr" data-act="rmclr">').concat(I(IC.x, 14), '</button></div></div>\n      <div class="stmp-gl">角色母语</div><div class="stmp-group"><div class="stmp-fieldrow"><select data-lang="1">').concat(LANGS.concat(LANGS.includes(k.lang || "中文") ? [] : [k.lang]).map((l) => '<option value="'.concat(esc(l), '"').concat(l === (k.lang || "中文") ? " selected" : "", ">").concat(esc(l === "中文" ? "中文" : langName(l) + " · " + l), "</option>")).join(""), '<option value="__custom">其他（自己填）</option></select></div>').concat((k.lang || "中文") !== "中文" ? '<button type="button" class="stmp-cell chk'.concat(k.zhOnly ? " on" : "", '" data-act="zhonly"><span class="stmp-ck">').concat(I(IC.check, 14), '</span><span class="stmp-en"><b>让 TA 说中文</b><em>').concat(k.zhOnly ? "直接说中文，不带翻译" : S.bi ? "说" + esc(langName(k.lang)) + "，下面带中文翻译" : "说" + esc(langName(k.lang)) + "（双语翻译在 设置 里关着）", "</em></span></button>") : "", '</div>\n      <div class="stmp-gl">聊天背景</div><div class="stmp-group"><button type="button" class="stmp-cell" data-act="bg">').concat(k.bg ? "换一张" : "选一张图片", "<span>").concat(k.bg ? '<i class="stmp-thumb" style="background-image:url(\''.concat(k.bg, "')\"></i>") : I(IC.chev, 16), "</span></button>").concat(k.bg ? '<button type="button" class="stmp-cell" data-act="bgclr">恢复默认背景</button>' : "", '</div>\n      <div class="stmp-gl">世界书</div><div class="stmp-group"><div class="stmp-fieldrow"><select data-book="1"><option value="">不用世界书</option>').concat(names.map((n) => '<option value="'.concat(esc(n), '"').concat(n === wb.book ? " selected" : "", ">").concat(esc(n)).concat(n === boundBook(c) ? "（角色绑定）" : "", "</option>")).join(""), "</select></div></div>\n      ").concat(wb.book ? '<div class="stmp-gl">条目 <em>'.concat(wb.uids == null ? "没选就只用常驻条目" : "已选 " + wb.uids.length + " 条", '</em><button type="button" class="stmp-lk" data-act="all">全选</button><button type="button" class="stmp-lk" data-act="none">清空</button></div><div class="stmp-group">').concat(es.length ? es.map((e) => '<button type="button" class="stmp-cell chk'.concat((wb.uids == null ? e.constant : wb.uids.includes(e.uid)) ? " on" : "", '" data-uid="').concat(e.uid, '"><span class="stmp-ck">').concat(I(IC.check, 14), '</span><span class="stmp-en"><b>').concat(esc(entryName(e)), "</b><em>").concat(esc(String(e.content || "").slice(0, 50)), "</em></span></button>")).join("") : '<div class="stmp-empty small">这本世界书没有条目</div>', "</div>") : "", '\n      <div class="stmp-gl">这个聊天的美化</div>').concat(lookUI(k, "one"), '\n      <div class="stmp-gl">正文联动</div><div class="stmp-group"><button type="button" class="stmp-cell chk').concat(k.secret ? "" : " on", '" data-act="secret">正文知道这个聊天<span>').concat(k.secret ? "" : '<i class="stmp-on">'.concat(I(IC.check, 18), "</i>"), '</span></button><button type="button" class="stmp-cell" data-act="sum">').concat(k.sum ? "更新聊天摘要" : "生成聊天摘要", "<span>").concat(I(IC.chev, 16), "</span></button>").concat(k.sum ? '<div class="stmp-lab" style="padding:8px 16px 12px">'.concat(nl(k.sum), '</div><button type="button" class="stmp-cell red" data-act="sumclr">删掉摘要</button>') : "", '</div>\n      <div class="stmp-group" style="margin-top:22px"><button type="button" class="stmp-cell red" data-act="clear">清空聊天记录</button><button type="button" class="stmp-cell red" data-act="del">删除好友</button></div></div>');
  };
  A.chatset = (el, s) => {
    const k = contact(s.id);
    const rm = el.querySelector("[data-remark]");
    rm.addEventListener("input", () => {
      k.remark = rm.value;
      save();
    });
    const lg = el.querySelector("[data-lang]");
    lg.addEventListener("change", () => {
      let v = lg.value;
      if (v === "__custom") {
        v = (W.prompt("角色母语（比如 Italiano、粤语）", "") || "").trim();
        if (!v) {
          render();
          return;
        }
      }
      k.lang = v;
      save();
      s.y = el.querySelector(".stmp-scroll").scrollTop;
      render();
    });
    const bk = el.querySelector("[data-book]");
    bk.addEventListener("change", () => {
      k.wb = { book: bk.value, uids: null };
      save();
      s.y = el.querySelector(".stmp-scroll").scrollTop;
      render();
    });
    el.addEventListener("click", async (e) => {
      const t = e.target;
      const a = t.closest("[data-act]");
      const av = a && a.dataset.act;
      const keep = () => {
        s.y = el.querySelector(".stmp-scroll").scrollTop;
      };
      if (av === "back") {
        pop();
        return;
      }
      if (av === "rmclr") {
        k.remark = "";
        save();
        rm.value = "";
        return;
      }
      const lk = t.closest("[data-lk]");
      if (lk) {
        if (lk.dataset.v) k[lk.dataset.lk] = lk.dataset.v;
        else delete k[lk.dataset.lk];
        save();
        keep();
        render();
        return;
      }
      if (av === "secret") {
        k.secret = !k.secret;
        save();
        keep();
        render();
        return;
      }
      if (av === "sum") {
        a.textContent = "总结中…";
        try {
          await summarize(s.id);
        } catch (x) {
          toast(x.message || "失败");
        }
        keep();
        render();
        return;
      }
      if (av === "sumclr") {
        k.sum = "";
        save();
        keep();
        render();
        return;
      }
      if (av === "zhonly") {
        k.zhOnly = !k.zhOnly;
        save();
        keep();
        render();
        return;
      }
      if (av === "bg") {
        pickImage((u2) => {
          k.bg = u2;
          save();
          keep();
          render();
        });
        return;
      }
      if (av === "bgclr") {
        k.bg = "";
        save();
        keep();
        render();
        return;
      }
      if (av === "all" || av === "none") {
        const b = await loadBook(k.wb.book);
        k.wb.uids = av === "all" ? entryList(b).map((x) => x.uid) : [];
        save();
        keep();
        render();
        return;
      }
      if (av === "clear") {
        sheet([{ t: "清空和 " + nameOf(s.id) + " 的聊天记录", red: true, f: () => {
          S.msgs[s.id] = [];
          save();
          toast("已清空");
        } }]);
        return;
      }
      if (av === "del") {
        sheet([{ t: "删除好友（聊天记录也会删掉）", red: true, f: () => {
          S.contacts = S.contacts.filter((x) => x.id !== s.id);
          delete S.msgs[s.id];
          save();
          stack = stack.filter((x) => x.id !== s.id);
          render();
        } }]);
        return;
      }
      const u = t.closest("[data-uid]");
      if (u) {
        const b = await loadBook(k.wb.book);
        if (k.wb.uids == null) k.wb.uids = entryList(b).filter((x) => x.constant).map((x) => x.uid);
        const id = +u.dataset.uid;
        const i = k.wb.uids.indexOf(id);
        if (i >= 0) k.wb.uids.splice(i, 1);
        else k.wb.uids.push(id);
        save();
        keep();
        render();
      }
    });
  };
  V.characters = (s) => {
    const q = (s.q || "").toLowerCase();
    const list = chars().filter((c) => !q || String(c.name).toLowerCase().includes(q));
    return hdr("角色") + '<div class="stmp-body stmp-scroll"><div class="stmp-search"><input type="search" placeholder="搜索角色" value="'.concat(esc(s.q || ""), '" data-q="1"></div>').concat(list.map((c) => '<button type="button" class="stmp-row" data-c="'.concat(esc(c.avatar), '"><span class="stmp-av" style="background-image:url(\'').concat(charAvatar(c.avatar), '\')"></span><span class="stmp-rm"><b>').concat(esc(c.name)).concat(contact(c.avatar) && contact(c.avatar).remark ? '<em class="stmp-rk">'.concat(esc(contact(c.avatar).remark), "</em>") : "", '</b><span class="stmp-rs">').concat(esc(String(cdata(c).description || c.description || "").slice(0, 40)), "</span></span>").concat(I(IC.chev, 16), "</button>")).join("") || '<div class="stmp-empty">酒馆里还没有角色卡</div>', "</div>");
  };
  A.characters = (el, s) => {
    el.addEventListener("click", (e) => {
      if (e.target.closest('[data-act="back"]')) {
        pop();
        return;
      }
      const c = e.target.closest("[data-c]");
      if (c) {
        s.y = el.querySelector(".stmp-scroll").scrollTop;
        push("char", { id: c.dataset.c });
      }
    });
    const q = el.querySelector("[data-q]");
    q.addEventListener("input", () => {
      s.q = q.value;
      clearTimeout(q._t);
      q._t = setTimeout(() => render().then(() => {
        const n = root.querySelector("[data-q]");
        if (n) {
          n.focus();
          n.setSelectionRange(n.value.length, n.value.length);
        }
      }), 250);
    });
  };
  V.char = (s) => {
    const c = charOf(s.id) || {};
    const d = cdata(c);
    const k = contact(s.id);
    const sec = (t, v) => v ? '<div class="stmp-gl">'.concat(t, '</div><div class="stmp-group"><div class="stmp-text">').concat(nl(v), "</div></div>") : "";
    return hdr("") + '<div class="stmp-body stmp-scroll"><div class="stmp-me center"><span class="stmp-av big" style="background-image:url(\''.concat(charAvatar(s.id), "')\"></span><b>").concat(esc(c.name || ""), "</b>").concat(k && k.remark ? "<p>备注：".concat(esc(k.remark), "</p>") : "", '</div>\n      <div class="stmp-acts"><button type="button" class="stmp-btn pri" data-act="msg">发消息</button>').concat(k ? "" : '<button type="button" class="stmp-btn" data-act="add">加为好友</button>', "</div>\n      ").concat(k ? '<div class="stmp-gl">备注</div><div class="stmp-group"><div class="stmp-fieldrow"><input data-remark="1" value="'.concat(esc(k.remark), '" placeholder="').concat(esc(c.name || ""), '"><button type="button" class="stmp-clr" data-act="rmclr">').concat(I(IC.x, 14), "</button></div></div>") : "", "\n      ").concat(sec("人设", d.description || c.description)).concat(sec("性格", d.personality || c.personality)).concat(sec("背景", d.scenario || c.scenario)).concat(boundBook(c) ? sec("绑定的世界书", boundBook(c)) : "", "</div>");
  };
  A.char = (el, s) => {
    const rm = el.querySelector("[data-remark]");
    if (rm) rm.addEventListener("input", () => {
      contact(s.id).remark = rm.value;
      save();
    });
    el.addEventListener("click", (e) => {
      const a = e.target.closest("[data-act]");
      const av = a && a.dataset.act;
      if (av === "back") pop();
      else if (av === "msg") {
        addContact(s.id);
        push("chat", { id: s.id });
      } else if (av === "add") {
        addContact(s.id);
        toast("已添加");
        render();
      } else if (av === "rmclr") {
        contact(s.id).remark = "";
        save();
        rm.value = "";
      }
    });
  };
  V.users = async () => {
    const list = await personas();
    const me = await myPersona();
    return hdr("用户") + '<div class="stmp-body stmp-scroll">'.concat(list.map((p) => '<button type="button" class="stmp-row" data-p="'.concat(esc(p.id), '"><span class="stmp-av" style="background-image:url(\'').concat(personaAvatar(p.id), '\')"></span><span class="stmp-rm"><b>').concat(esc(p.name), '</b><span class="stmp-rs">').concat(esc(String(p.desc).slice(0, 44)) || "没有写人设", "</span></span>").concat(p.id === me.id ? '<span class="stmp-on">'.concat(I(IC.check, 18), "</span>") : "", "</button>")).join("") || '<div class="stmp-empty">酒馆里还没有用户人设</div>', '<div class="stmp-tip">点一个人设，小手机里的「我」就用它，聊天时角色会读到它的人设。</div></div>');
  };
  A.users = (el) => el.addEventListener("click", async (e) => {
    if (e.target.closest('[data-act="back"]')) {
      pop();
      return;
    }
    const p = e.target.closest("[data-p]");
    if (p) {
      const list = await personas();
      const x = list.find((y) => y.id === p.dataset.p);
      S.me.persona = p.dataset.p;
      save();
      toast("现在是 " + (x ? x.name : ""));
      render();
    }
  });
  V.worlds = async () => {
    const names = await worldNames();
    return hdr("世界书") + '<div class="stmp-body stmp-scroll">'.concat(names.map((n) => '<button type="button" class="stmp-row slim" data-w="'.concat(esc(n), '"><span class="stmp-bi">').concat(I(IC.book, 18), '</span><span class="stmp-rm"><b>').concat(esc(n), "</b></span>").concat(I(IC.chev, 16), "</button>")).join("") || '<div class="stmp-empty">酒馆里还没有世界书</div>', "</div>");
  };
  A.worlds = (el) => el.addEventListener("click", (e) => {
    if (e.target.closest('[data-act="back"]')) {
      pop();
      return;
    }
    const w = e.target.closest("[data-w]");
    if (w) push("world", { name: w.dataset.w });
  });
  V.world = async (s) => {
    const b = await loadBook(s.name);
    const es = entryList(b);
    if (s.for === void 0) {
      const k2 = S.contacts.find((x) => x.wb && x.wb.book === s.name);
      s.for = k2 ? k2.id : S.contacts[0] ? S.contacts[0].id : "";
    }
    const k = contact(s.for);
    const on = (e) => k && k.wb && k.wb.book === s.name && (k.wb.uids == null ? e.constant : k.wb.uids.includes(e.uid));
    return hdr(esc(s.name)) + '<div class="stmp-body stmp-scroll"><div class="stmp-gl">绑定给</div><div class="stmp-group"><div class="stmp-fieldrow"><select data-for="1"><option value="">选一个好友</option>'.concat(S.contacts.map((x) => '<option value="'.concat(esc(x.id), '"').concat(x.id === s.for ? " selected" : "", ">").concat(esc(nameOf(x.id))).concat(x.wb && x.wb.book === s.name ? "（已绑定）" : "", "</option>")).join(""), "</select></div></div>\n      ").concat(k ? '<div class="stmp-acts"><button type="button" class="stmp-btn'.concat(k.wb && k.wb.book === s.name ? "" : " pri", '" data-act="bind">').concat(k.wb && k.wb.book === s.name ? "取消绑定" : "绑定这本世界书", "</button></div>") : "", '\n      <div class="stmp-gl">条目 <em>').concat(es.length, ' 条</em></div><div class="stmp-group">').concat(es.map((e) => '<button type="button" class="stmp-cell chk'.concat(on(e) ? " on" : "", '" data-uid="').concat(e.uid, '"><span class="stmp-ck">').concat(I(IC.check, 14), '</span><span class="stmp-en"><b>').concat(esc(entryName(e))).concat(e.constant ? "<i>常驻</i>" : "", "</b><em>").concat(esc(String(e.content || "").slice(0, 60)), "</em></span></button>")).join("") || '<div class="stmp-empty small">没有条目</div>', '</div>\n      <div class="stmp-tip">绑定后勾选的条目会在和这个好友聊天时用上。没有勾选时只用常驻条目。</div></div>');
  };
  A.world = (el, s) => {
    const f = el.querySelector("[data-for]");
    f.addEventListener("change", () => {
      s.for = f.value;
      render();
    });
    el.addEventListener("click", async (e) => {
      const a = e.target.closest("[data-act]");
      const av = a && a.dataset.act;
      const k = contact(s.for);
      const keep = () => {
        s.y = el.querySelector(".stmp-scroll").scrollTop;
      };
      if (av === "back") {
        pop();
        return;
      }
      if (av === "bind" && k) {
        if (k.wb && k.wb.book === s.name) k.wb = { book: "", uids: null };
        else k.wb = { book: s.name, uids: null };
        save();
        keep();
        render();
        return;
      }
      const u = e.target.closest("[data-uid]");
      if (u) {
        if (!k) {
          toast("先选一个好友");
          return;
        }
        if (!k.wb || k.wb.book !== s.name) k.wb = { book: s.name, uids: null };
        const b = await loadBook(s.name);
        if (k.wb.uids == null) k.wb.uids = entryList(b).filter((x) => x.constant).map((x) => x.uid);
        const id = +u.dataset.uid;
        const i = k.wb.uids.indexOf(id);
        if (i >= 0) k.wb.uids.splice(i, 1);
        else k.wb.uids.push(id);
        save();
        keep();
        render();
      }
    });
  };
  const SETS = [
    ["连接", [["api", "API 连接", '<circle cx="8" cy="15" r="3.5"/><path d="M10.5 12.5L19 4M15.5 7.5l2.5 2.5M17.5 5.5l2 2"/>', () => S.api.mode === "custom" ? (S.api.list[S.api.active] || {}).name || "自己添加" : "酒馆当前"], ["lang", "双语翻译", '<path d="M4 6h9M8.5 4v2M6 6c0 4 3 7 6 8M11 6c-.5 3.5-3 7-6.5 8.5"/><path d="M13 20l3.5-8 3.5 8M14.2 17.5h4.6"/>', () => S.bi ? "开" : "关"]]],
    ["剧情", [["link", "正文联动", '<path d="M9.5 14.5l5-5"/><path d="M11 7l1.6-1.6a3.5 3.5 0 0 1 5 5L16 12M13 17l-1.6 1.6a3.5 3.5 0 0 1-5-5L8 12"/>', () => !S.link.toPhone && S.link.toMain === "off" ? "关" : { char: "正在聊的角色", all: "所有好友", off: "只看正文" }[S.link.toMain]], ["act", "角色主动发消息", '<path d="M4 6h16v10H9l-5 4z"/><path d="M9 11h6"/>', () => S.act.on ? S.act.min + " 分钟" : "关"]]],
    ["外观", [["look", "外观与气泡", '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>', () => (S.look.mode === "night" ? "夜间" : "日间") + " · " + (THEMES.find((t) => t[0] === S.look.theme) || THEMES[0])[1]], ["wall", "主屏壁纸", '<rect x="4" y="5" width="16" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.5"/><path d="M4.5 17l5-4.5 3.5 3 2.5-2 4 3.5"/>', () => S.look.wall ? "自定义" : "默认"], ["entry", "入口", '<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2"/>', () => S.fab.show ? "悬浮按钮" : "魔法棒"]]],
    ["数据", [["data", "数据分开存", '<path d="M4 7c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z"/><path d="M4 7v10c0 1.7 3.6 3 8 3s8-1.3 8-3V7M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>', () => ({ main: "全部共用", char: "按角色卡", chat: "按聊天" })[S.iso]], ["backup", "备份与恢复", '<path d="M12 4v11M7.5 10.5L12 15l4.5-4.5"/><path d="M5 19h14"/>', () => S.toSt ? "自动存进酒馆" : ""]]],
    ["关于", [["log", "更新日志", '<path d="M7 4h10a1 1 0 0 1 1 1v15l-3-2-3 2-3-2-3 2V5a1 1 0 0 1 1-1z"/><path d="M9 9h6M9 13h4"/>', () => "v" + VERSION]]]
  ];
  const SET_T = Object.fromEntries(SETS.flatMap((g) => g[1]).map((r) => [r[0], r[1]]));
  function setSec(k) {
    const a = S.api, L = S.look;
    const chips = (k2, list, cur) => '<div class="stmp-chips">'.concat(list.map((x) => '<button type="button" class="'.concat(String(cur) === String(x[0]) ? "on" : "", '" data-chip="').concat(k2, '" data-v="').concat(x[0], '">').concat(x[1], "</button>")).join(""), "</div>");
    const H = {
      api: '      <div class="stmp-gl">回复用哪个 API</div><div class="stmp-group pad">'.concat(chips("mode", [["st", "酒馆当前的连接"], ["custom", "自己添加的连接"]], a.mode), "</div>\n      ").concat(a.mode === "custom" ? '<div class="stmp-group">'.concat(a.list.map((c, i) => '<button type="button" class="stmp-cell" data-conn="'.concat(i, '"><span class="stmp-en"><b>').concat(esc(c.name || "未命名"), "</b><em>").concat(esc(c.model || "没选模型"), "</em></span><span>").concat(i === a.active ? '<i class="stmp-on">'.concat(I(IC.check, 18), "</i>") : "", '<button type="button" class="stmp-lk" data-edit="').concat(i, '">编辑</button></span></button>')).join(""), '<button type="button" class="stmp-cell blue" data-act="newconn">').concat(I(IC.plus, 16), " 添加连接</button></div>") : "", '\n      <div class="stmp-gl">回复</div><div class="stmp-group pad">\n        <div class="stmp-sl"><span>温度</span><input type="range" min="0" max="2" step="0.05" value="').concat(a.temp, '" data-r="temp"><em>').concat(a.temp, '</em></div>\n        <div class="stmp-sl"><span>最长回复</span><input type="range" min="100" max="4000" step="50" value="').concat(a.max, '" data-r="max"><em>').concat(a.max, '</em></div>\n        <div class="stmp-sl"><span>带上几条记录</span><input type="range" min="4" max="100" step="2" value="').concat(a.ctx, '" data-r="ctx"><em>').concat(a.ctx, "</em></div></div>"),
      lang: '      <div class="stmp-gl">双语翻译</div><div class="stmp-group pad">'.concat(chips("bi", [[1, "开"], [0, "关"]], S.bi ? 1 : 0), '<div class="stmp-lab" style="margin:10px 0 0">外国角色用母语发消息，下面带中文翻译。每个角色的母语在聊天页右上角改。</div></div>'),
      look: '      <div class="stmp-gl">日间和夜间</div><div class="stmp-group pad">'.concat(chips("lmode", [["day", "日间"], ["night", "夜间"]], L.mode), '<div class="stmp-lab">我的气泡</div>').concat(chips("bubble", [["blue", "蓝色"], ["gray", "灰色"], ["mono", "黑白"]], L.bubble), "</div>\n      ").concat(lookUI(L, "all")),
      wall: '      <div class="stmp-group"><button type="button" class="stmp-cell" data-act="wall">主屏壁纸<span>'.concat(L.wall ? '<i class="stmp-thumb" style="background-image:url(\''.concat(L.wall, "')\"></i>") : I(IC.chev, 16), "</span></button>").concat(L.wall ? '<button type="button" class="stmp-cell" data-act="wallclr">恢复默认壁纸</button>' : "", "</div>"),
      link: '      <div class="stmp-gl">正文联动</div><div class="stmp-group pad"><div class="stmp-lab">手机知道正文</div>'.concat(chips("lp", [[1, "开"], [0, "关"]], S.link.toPhone ? 1 : 0), '<div class="stmp-lab">正文知道手机（知情范围）</div>').concat(chips("lm", [["char", "只有正在聊的角色"], ["all", "所有好友"], ["off", "关"]], S.link.toMain), '<div class="stmp-lab">正文里说发了消息，手机自动收到</div>').concat(chips("la", [[1, "开"], [0, "关"]], S.link.auto ? 1 : 0), '\n        <div class="stmp-sl"><span>带几楼正文</span><input type="range" min="2" max="40" step="1" value="').concat(S.link.n, '" data-l="n"><em>').concat(S.link.n, '</em></div>\n        <div class="stmp-sl"><span>注入几条手机</span><input type="range" min="2" max="60" step="1" value="').concat(S.link.m, '" data-l="m"><em>').concat(S.link.m, '</em></div>\n        <div class="stmp-lab" style="margin:10px 0 0">单个好友可以在聊天设置里关掉「正文知道这个聊天」，也能生成聊天摘要。</div></div>'),
      act: '      <div class="stmp-gl">角色主动发消息</div><div class="stmp-group pad">'.concat(chips("act", [[1, "开"], [0, "关"]], S.act.on ? 1 : 0), '<div class="stmp-sl"><span>多久没聊就找你</span><input type="range" min="10" max="360" step="10" value="').concat(S.act.min, '" data-act2="min"><em>').concat(S.act.min, ' 分钟</em></div><div class="stmp-lab" style="margin:10px 0 0">酒馆页面开着的时候才会发，会用掉 API 额度。</div></div>'),
      data: '      <div class="stmp-gl">数据分开存</div><div class="stmp-group pad">'.concat(chips("iso", [["main", "全部共用"], ["char", "按角色卡"], ["chat", "按聊天"]], S.iso), '<div class="stmp-lab" style="margin:10px 0 0">按角色卡或按聊天时，换卡、新开聊天不会串数据。</div></div>'),
      backup: '      <div class="stmp-gl">备份</div><div class="stmp-group"><button type="button" class="stmp-cell" data-act="exp">导出备份文件<span>'.concat(I(IC.chev, 16), '</span></button><button type="button" class="stmp-cell" data-act="imp">导入备份文件<span>').concat(I(IC.chev, 16), '</span></button><button type="button" class="stmp-cell" data-act="tost">现在存进酒馆<span>').concat(I(IC.chev, 16), '</span></button><button type="button" class="stmp-cell" data-act="fromst">从酒馆恢复<span>').concat(I(IC.chev, 16), '</span></button></div>\n      <div class="stmp-group pad"><div class="stmp-lab">每次改动自动存进酒馆</div>').concat(chips("tost", [[1, "开"], [0, "关"]], S.toSt ? 1 : 0), "</div>"),
      log: '      <div class="stmp-gl">更新日志 <em>'.concat(VERSION, '</em></div><div class="stmp-group pad">').concat(CHANGELOG.map((x) => '<div class="stmp-lab" style="margin:0 0 8px"><b>'.concat(x[0], "</b> ").concat(esc(x[1]), "</div>")).join(""), "</div>"),
      entry: '      <div class="stmp-gl">入口</div><div class="stmp-group pad">'.concat(chips("fab", [[1, "显示悬浮按钮"], [0, "只放在魔法棒里"]], S.fab.show ? 1 : 0), "</div>")
    };
    return H[k] || "";
  }
  V.settings = async () => {
    const me = await myPersona();
    return hdr("") + '<div class="stmp-body stmp-scroll stmp-setix">\n      <div class="stmp-wv-hd"><small>小手机 '.concat(VERSION, '</small><b>设置</b></div>\n      <button type="button" class="stmp-sethd" data-go="users"><span class="stmp-av big" style="background-image:url(\'').concat(me.id ? personaAvatar(me.id) : "", '\')"></span><span class="stmp-rm"><b>').concat(esc(me.name), '</b><span class="stmp-rs">').concat(S.contacts.length, " 位好友 · 切换人设</span></span>").concat(I(IC.chev, 16), "</button>\n      ").concat(SETS.map((g) => '<div class="stmp-gl">'.concat(g[0], '</div><div class="stmp-group stmp-setg">').concat(g[1].map((r) => {
      let v = "";
      try {
        v = r[3]() || "";
      } catch (e) {
      }
      return '<button type="button" class="stmp-setr" data-set="'.concat(r[0], '"><i class="stmp-seti">').concat(I(r[2], 19), "</i><b>").concat(r[1], "</b><em>").concat(esc(v), "</em>").concat(I(IC.chev, 15), "</button>");
    }).join(""), "</div>")).join(""), '\n      <div class="stmp-tip">每个聊天自己的背景、备注、世界书和美化，在聊天页右上角设置。</div></div>');
  };
  V.set = (s) => hdr(SET_T[s.k] || "设置") + '<div class="stmp-body stmp-scroll stmp-setpg">'.concat(setSec(s.k), "</div>");
  A.set = (el, s) => A.settings(el, s);
  A.settings = (el, s) => {
    if (s.v === "settings") el.addEventListener("click", (e) => {
      const r = e.target.closest("[data-set]");
      if (r) {
        push("set", { k: r.dataset.set });
        return;
      }
      const g = e.target.closest("[data-go]");
      if (g) push(g.dataset.go);
    });
    const keep = () => {
      s.y = el.querySelector(".stmp-scroll").scrollTop;
    };
    el.querySelectorAll("[data-r]").forEach((r) => r.addEventListener("input", () => {
      S.api[r.dataset.r] = Number(r.value);
      r.nextElementSibling.textContent = r.value;
      save();
    }));
    el.querySelectorAll("[data-act2]").forEach((r) => r.addEventListener("input", () => {
      S.act.min = Number(r.value);
      r.nextElementSibling.textContent = r.value + " 分钟";
      save();
    }));
    el.querySelectorAll("[data-l]").forEach((r) => r.addEventListener("input", () => {
      S.link[r.dataset.l] = Number(r.value);
      r.nextElementSibling.textContent = r.value;
      save();
    }));
    el.addEventListener("click", (e) => {
      const t = e.target;
      const a = t.closest("[data-act]");
      const av = a && a.dataset.act;
      if (av === "back") {
        pop();
        return;
      }
      const lk = t.closest("[data-lk]");
      if (lk) {
        S.look[lk.dataset.lk] = lk.dataset.v;
        save();
        keep();
        render();
        return;
      }
      const ch = t.closest("[data-chip]");
      if (ch) {
        const k = ch.dataset.chip, v = ch.dataset.v;
        if (k === "mode") S.api.mode = v;
        else if (k === "lmode") S.look.mode = v;
        else if (k === "bubble") S.look.bubble = v;
        else if (k === "fab") {
          S.fab.show = v === "1";
          fab();
        } else if (k === "bi") S.bi = v === "1";
        else if (k === "lp") S.link.toPhone = v === "1";
        else if (k === "lm") S.link.toMain = v;
        else if (k === "la") S.link.auto = v === "1";
        else if (k === "tost") S.toSt = v === "1";
        else if (k === "act") S.act.on = v === "1";
        else if (k === "iso") {
          S.iso = v;
          save();
          switchSpace().then(() => {
            keep();
            render();
          });
          return;
        }
        save();
        keep();
        render();
        return;
      }
      if (av === "newconn") {
        S.api.list.push({ name: "新连接", url: "", key: "", model: "", models: [] });
        if (S.api.active < 0) S.api.active = S.api.list.length - 1;
        save();
        push("conn", { i: S.api.list.length - 1 });
        return;
      }
      const ed = t.closest("[data-edit]");
      if (ed) {
        push("conn", { i: +ed.dataset.edit });
        return;
      }
      const cn = t.closest("[data-conn]");
      if (cn) {
        S.api.active = +cn.dataset.conn;
        save();
        keep();
        render();
        return;
      }
      if (av === "wall") {
        pickImage((u) => {
          S.look.wall = u;
          save();
          keep();
          render();
        });
        return;
      }
      if (av === "wallclr") {
        S.look.wall = "";
        save();
        keep();
        render();
        return;
      }
      if (av === "exp") {
        allData().then((j) => {
          const a2 = D.createElement("a");
          a2.href = URL.createObjectURL(new Blob([JSON.stringify(j)], { type: "application/json" }));
          a2.download = "小手机备份-" + (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) + ".json";
          D.body.appendChild(a2);
          a2.click();
          a2.remove();
        });
        return;
      }
      if (av === "imp") {
        const inp = D.createElement("input");
        inp.type = "file";
        inp.accept = ".json,application/json";
        inp.onchange = () => {
          const f = inp.files && inp.files[0];
          if (!f) return;
          f.text().then((tx) => {
            let j;
            try {
              j = JSON.parse(tx);
            } catch (x) {
              toast("文件读不了");
              return;
            }
            sheet([{ t: "用这个备份覆盖现在的数据", red: true, f: () => restore(j) }]);
          });
        };
        inp.click();
        return;
      }
      if (av === "tost") {
        stBackup(false);
        return;
      }
      if (av === "fromst") {
        const j = (ctx().extensionSettings || {}).stmp_backup;
        if (!j) {
          toast("酒馆里还没有备份");
          return;
        }
        sheet([{ t: "用酒馆里的备份覆盖（" + fmtTime(j.ts) + "）", red: true, f: () => restore(j) }]);
        return;
      }
    });
  };
  V.conn = (s) => {
    const c = S.api.list[s.i] || {};
    return hdr("API 连接", { right: '<button type="button" class="stmp-hb txt red" data-act="delc">删除</button>' }) + '<div class="stmp-body stmp-scroll">\n      <div class="stmp-gl">名称</div><div class="stmp-group"><div class="stmp-fieldrow"><input data-f="name" value="'.concat(esc(c.name), '" placeholder="随便起个名字"></div></div>\n      <div class="stmp-gl">地址</div><div class="stmp-group"><div class="stmp-fieldrow"><input data-f="url" value="').concat(esc(c.url), '" placeholder="https://…/v1" autocapitalize="off" autocomplete="off"></div></div>\n      <div class="stmp-gl">密钥</div><div class="stmp-group"><div class="stmp-fieldrow"><input data-f="key" type="password" value="').concat(esc(c.key), '" placeholder="sk-…" autocomplete="off"></div></div>\n      <div class="stmp-gl">模型 <button type="button" class="stmp-lk" data-act="pull">拉取模型</button></div><div class="stmp-group">').concat((c.models || []).length ? '<div class="stmp-fieldrow"><select data-f="model"><option value="">选一个模型</option>'.concat(c.models.map((m) => "<option".concat(m === c.model ? " selected" : "", ">").concat(esc(m), "</option>")).join(""), "</select></div>") : "", '<div class="stmp-fieldrow"><input data-f="model" value="').concat(esc(c.model), '" placeholder="也可以直接填模型名"></div></div>\n      <div class="stmp-acts"><button type="button" class="stmp-btn pri" data-act="use">用这个连接</button><button type="button" class="stmp-btn" data-act="test">测试</button></div>\n      <div class="stmp-tip">地址填到 /v1 就行（OpenAI 兼容）。密钥只存在这台设备的浏览器里。</div></div>');
  };
  A.conn = (el, s) => {
    const c = S.api.list[s.i];
    el.querySelectorAll("[data-f]").forEach((inp) => inp.addEventListener(inp.tagName === "SELECT" ? "change" : "input", () => {
      c[inp.dataset.f] = inp.value.trim();
      save();
      if (inp.tagName === "SELECT") {
        s.y = el.querySelector(".stmp-scroll").scrollTop;
        render();
      }
    }));
    el.addEventListener("click", async (e) => {
      const a = e.target.closest("[data-act]");
      const av = a && a.dataset.act;
      if (av === "back") {
        pop();
        return;
      }
      if (av === "delc") {
        S.api.list.splice(s.i, 1);
        if (S.api.active >= S.api.list.length) S.api.active = S.api.list.length - 1;
        save();
        pop();
        return;
      }
      if (av === "use") {
        S.api.active = s.i;
        S.api.mode = "custom";
        save();
        toast("已切换到 " + (c.name || "这个连接"));
        return;
      }
      if (av === "pull") {
        if (!c.url) {
          toast("先填地址");
          return;
        }
        a.textContent = "拉取中…";
        try {
          const r = await fetch(c.url.replace(/\/+$/, "").replace(/\/chat\/completions$/, "") + "/models", { headers: c.key ? { Authorization: "Bearer " + c.key } : {} });
          const j = await r.json();
          c.models = (j.data || j.models || []).map((m) => m.id || m.name || m).filter((x) => typeof x === "string").sort();
          save();
          toast("拉到 " + c.models.length + " 个模型");
        } catch (x) {
          toast("拉取失败：" + (x.message || x));
        }
        render();
        return;
      }
      if (av === "test") {
        const old = { mode: S.api.mode, active: S.api.active };
        S.api.mode = "custom";
        S.api.active = s.i;
        a.textContent = "测试中…";
        try {
          const t = await gen("只回复两个字：收到", [{ role: "user", content: "测试" }]);
          toast("连上了：" + String(t).trim().slice(0, 20));
        } catch (x) {
          toast(x.message || "连不上");
        }
        S.api.mode = old.mode;
        S.api.active = old.active;
        a.textContent = "测试";
      }
    });
  };
  const strip = (t) => String(t || "").replace(/<think>[\s\S]*?<\/think>/gi, "").replace(/<[^>]+>/g, "").replace(/\n{2,}/g, "\n").trim();
  const curCharAv = () => {
    const c = ctx();
    if (c.groupId) return "";
    const ch = (c.characters || [])[c.characterId];
    return ch && ch.avatar || "";
  };
  function mainLines(av) {
    if (!S.link.toPhone || !av || curCharAv() !== av) return "";
    const chat = (ctx().chat || []).filter((m) => m && !m.is_system && m.mes).slice(-Number(S.link.n || 10));
    return chat.map((m) => (m.name || (m.is_user ? "我" : "")) + "：" + strip(m.mes).slice(0, 400)).join("\n");
  }
  const hm = (ts) => {
    const d = new Date(ts);
    return d.getMonth() + 1 + "/" + d.getDate() + " " + String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  };
  function phoneLog(av, n) {
    const k = contact(av);
    if (!k || k.secret) return "";
    const list = (S.msgs[av] || []).slice(-n);
    if (!list.length && !k.sum) return "";
    const who = nameOf(av);
    return (k.sum ? "摘要：" + k.sum + "\n" : "") + list.map((m) => "[".concat(hm(m.ts), "] ").concat(m.r === "u" ? "{{user}}" : who, "：").concat(m.t).concat(m.tr ? "（" + m.tr + "）" : "")).join("\n");
  }
  function linkMain() {
    const c = ctx();
    if (!c.setExtensionPrompt) return;
    let txt = "";
    const mode = S.link.toMain, m = Number(S.link.m || 12), av = curCharAv();
    if (mode === "char" && av) {
      const l = phoneLog(av, m);
      if (l) txt = "【手机聊天记录｜".concat(nameOf(av), " 和 {{user}} 在手机上聊过这些，正文里记得，不要复述】\n") + l;
    } else if (mode === "all") {
      const ls = S.contacts.map((k) => {
        const l = phoneLog(k.id, Math.ceil(m / 2));
        return l ? "· 和 ".concat(nameOf(k.id), "：\n") + l : "";
      }).filter(Boolean);
      if (ls.length) txt = "【手机聊天记录｜{{user}} 在手机上和这些人聊过，知道的人才会知道，正文里记得，不要复述】\n" + ls.join("\n");
    }
    try {
      c.setExtensionPrompt("stmp_link", txt, 1, 2, false, 0);
    } catch (e) {
    }
  }
  async function summarize(av) {
    const k = contact(av);
    const list = S.msgs[av] || [];
    if (!k || list.length < 6) {
      toast("聊天太少，不用总结");
      return;
    }
    const who = nameOf(av);
    const me = await myPersona();
    const t = await gen("把下面的手机聊天总结成 3～8 行要点：发生了什么、约定了什么、情绪和关系变化。只写要点，不要评价。", [{ role: "user", content: (k.sum ? "之前的摘要：" + k.sum + "\n\n" : "") + list.slice(-80).map((m) => (m.r === "u" ? me.name : who) + "：" + m.t).join("\n") }]);
    k.sum = strip(t).slice(0, 1200);
    save();
    toast("摘要已更新");
  }
  const SEND_RE = /(发|给你发|回)了?(一|几)?(条|个|封)?(消息|微信|短信|信息|语音)|看(一下|一眼)?手机|消息发你|发你手机/;
  async function proactive(av, hint) {
    const k = contact(av) || addContact(av);
    const c = charOf(av);
    const hist2 = historyFor(av);
    hist2.push({ role: "user", content: hint });
    const text = await gen(await systemFor(av), hist2);
    const parts = splitReply(text, c && c.name, biOn(av));
    if (!parts.length) return;
    const list = S.msgs[av] = S.msgs[av] || [];
    parts.forEach((p) => pushPart(av, p));
    k.t = Date.now();
    const open = root && root.classList.contains("on") && top() && top().v === "chat" && top().id === av;
    if (!open) k.unread = (k.unread || 0) + parts.length;
    save();
    fabDot();
    if (root && root.classList.contains("on")) render();
    else toastOut(nameOf(av) + " 发来手机消息");
  }
  function toastOut(t) {
    const n = D.createElement("div");
    n.className = "stmp-otoast";
    n.textContent = t;
    n.onclick = () => {
      n.remove();
      openPhone();
    };
    D.body.appendChild(n);
    setTimeout(() => n.remove(), 3500);
  }
  function fabDot() {
    const b = D.getElementById("stmp-fab");
    if (!b) return;
    const n = S.contacts.reduce((a, k) => a + (k.unread || 0), 0);
    let d = b.querySelector(".stmp-fd");
    if (!n) {
      if (d) d.remove();
      return;
    }
    if (!d) {
      d = D.createElement("i");
      d.className = "stmp-fd";
      b.appendChild(d);
    }
    d.textContent = n > 99 ? "99+" : n;
  }
  async function onMainMsg(idx) {
    if (!S.link.auto) return;
    const c = ctx();
    const m = (c.chat || [])[idx];
    const av = curCharAv();
    if (!m || m.is_user || m.is_system || !av) return;
    const t = strip(m.mes);
    if (!SEND_RE.test(t)) return;
    try {
      await proactive(av, "（正文里你刚说给对方发了手机消息。现在把那条消息发出来，内容和正文一致。正文：" + t.slice(-300) + "）");
    } catch (e) {
      console.warn("[小手机] 正文联动", e);
    }
  }
  function spaceKey() {
    const c = ctx();
    if (S.iso === "chat") {
      const id = c.getCurrentChatId ? c.getCurrentChatId() : c.chatId;
      return id ? "chat:" + id : "main";
    }
    if (S.iso === "char") {
      const av = curCharAv();
      return av ? "char:" + av : "main";
    }
    return "main";
  }
  async function switchSpace() {
    const key = spaceKey();
    if (key === curSpace) return;
    clearTimeout(saveT);
    writeNow();
    if (curSpace === "main") mainStash = dataOf(S);
    const d = key === "main" ? mainStash : await DB.get("space:" + key) || { contacts: [], msgs: {}, moments: [] };
    Object.assign(S, dataOf(d));
    curSpace = key;
    if (key !== "main") {
      S.spaceKeys = S.spaceKeys || [];
      if (!S.spaceKeys.includes(key)) S.spaceKeys.push(key);
    }
    if (key === "main") mainStash = null;
    const av = curCharAv();
    if (key !== "main" && av && charOf(av) && !contact(av)) addContact(av);
    stack = stack.length ? [stack[0]] : stack;
    if (root && root.classList.contains("on")) render();
    fabDot();
  }
  async function allData() {
    const keys = [];
    const out = { app: "st-miniphone", v: VERSION, ts: Date.now(), state: curSpace === "main" ? S : Object.assign({}, S, mainStash || {}), spaces: {} };
    if (curSpace !== "main") out.spaces[curSpace] = dataOf(S);
    for (const k of S.spaceKeys || []) if (!out.spaces[k]) {
      const d = await DB.get("space:" + k);
      if (d) out.spaces[k] = d;
    }
    return out;
  }
  async function restore(j) {
    if (!j || j.app !== "st-miniphone" || !j.state) {
      toast("不是小手机的备份");
      return;
    }
    for (const k in j.spaces || {}) await DB.set("space:" + k, j.spaces[k]);
    const d = DEF();
    S = Object.assign(d, j.state);
    ["api", "look", "fab", "me", "link", "act"].forEach((k) => S[k] = Object.assign(d[k], j.state[k] || {}));
    curSpace = "main";
    mainStash = null;
    await DB.set("state", S);
    await switchSpace();
    toast("已恢复");
    render();
  }
  async function stBackup(quiet) {
    const c = ctx();
    if (!c.extensionSettings) {
      if (!quiet) toast("这个酒馆存不了");
      return;
    }
    clearTimeout(stBackup._t);
    stBackup._t = setTimeout(async () => {
      c.extensionSettings.stmp_backup = await allData();
      (c.saveSettingsDebounced || (() => {
      }))();
      if (!quiet) toast("已存进酒馆");
    }, quiet ? 4e3 : 0);
  }
  const W0 = () => ({ bal: 2e3, black: null, fam: [], bills: [] });
  const WL = () => {
    if (!S.wallet) S.wallet = W0();
    const w = S.wallet;
    w.fam = w.fam || [];
    w.bills = w.bills || [];
    return w;
  };
  const money = (n) => (Number(n) || 0).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const CATS_OUT = ["餐饮", "购物", "交通", "娱乐", "日用", "礼物", "红包", "转账", "其他"], CATS_IN = ["工资", "红包", "转账", "理财", "其他"];
  const ym = (ts) => {
    const d = new Date(ts);
    return d.getFullYear() * 100 + d.getMonth() + 1;
  };
  const dkey = (ts) => {
    const d = new Date(ts);
    return d.getMonth() + 1 + "月" + d.getDate() + "日";
  };
  function addBill(b) {
    const w = WL();
    const x = Object.assign({ id: "b" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), ts: Date.now(), who: "me", pay: "零钱", items: [], cat: "其他" }, b);
    x.rno = x.rno || String(hash(x.id)).slice(-8).padStart(8, "0");
    if (x.who === "me" && x.pay === "零钱") w.bal = +(w.bal + x.amt).toFixed(2);
    w.bills.unshift(x);
    save();
    return x;
  }
  const famOf = (av) => WL().fam.find((f) => f.av === av);
  function famUsed(f) {
    const m = ym(Date.now());
    return WL().bills.filter((b) => b.who === f.av && b.pay === "亲情卡" && ym(b.ts) === m).reduce((a, b) => a - b.amt, 0);
  }
  async function taSpend(av, pay) {
    const f = famOf(av);
    const left = f ? Math.max(0, f.limit - famUsed(f)) : 0;
    if (pay === "亲情卡" && left <= 0) {
      toast("这张亲情卡本月额度用完了");
      return null;
    }
    const task = "【现在写你最近的消费记录｜最高优先级】写 1～3 笔你最近真实会有的消费，符合你的人设、身份和最近发生的事".concat(pay === "亲情卡" ? "。这几笔是用对方送你的亲情卡付的，总共不超过 ".concat(left.toFixed(0), " 元") : "", "。\n每笔一行，格式严格是：商家|品名×数量×单价;品名×数量×单价|分类|一句备注\n分类只能是：").concat(CATS_OUT.join("、"), "。只输出这几行，不要解释。");
    const t = strip(await gen(await systemFor(av, task), [{ role: "user", content: "写消费记录。" }]));
    const out = [];
    t.split("\n").forEach((l) => {
      const p = l.replace(/^[\-\d.、\s]+/, "").split("|");
      if (p.length < 2) return;
      const items = p[1].split(/[;；]/).map((it) => {
        const m = it.split(/[×xX*]/);
        const price = parseFloat(String(m[2] || m[1] || "").replace(/[^\d.]/g, ""));
        return m[0] && price ? [m[0].trim(), m.length > 2 ? parseInt(m[1]) || 1 : 1, price] : null;
      }).filter(Boolean);
      if (!items.length) return;
      const sum = items.reduce((a, i) => a + i[1] * i[2], 0);
      out.push(addBill({ who: av, amt: -+sum.toFixed(2), title: p[0].trim().slice(0, 30), items, cat: CATS_OUT.includes((p[2] || "").trim()) ? p[2].trim() : "其他", note: (p[3] || "").trim().slice(0, 60), pay: pay || "TA 自己", ts: Date.now() - Math.floor(Math.random() * 36e5 * 20) }));
    });
    if (pay === "亲情卡") out.forEach((b) => addBill({ who: "me", amt: b.amt, title: nameOf(av) + " 用亲情卡 · " + b.title, items: b.items, cat: b.cat, note: b.note, pay: "零钱", ts: b.ts }));
    if (pay === "黑卡") out.forEach((b) => {
      b.note = (b.note ? b.note + " · " : "") + "黑卡";
    });
    save();
    return out;
  }
  function dotCode(seed) {
    let h = hash(seed), c = "";
    for (let i = 0; i < 81; i++) {
      h = Math.imul(h ^ h >>> 13, 1274126177) >>> 0;
      const r = Math.floor(i / 9), q = i % 9;
      const fix = r < 3 && q < 3 || r < 3 && q > 5 || r > 5 && q < 3;
      const on = fix ? !(r % 2 === 1 && q % 2 === 1 && (r === 1 || r === 7) && (q === 1 || q === 7)) && !((r === 1 || r === 7) && (q === 1 || q === 7) ? false : fix && (r === 1 || r === 7 || q === 1 || q === 7) && !(r === 0 || r === 2 || r === 6 || r === 8 || q === 0 || q === 2 || q === 6 || q === 8)) : (h & 3) === 0 || (h & 7) === 5;
      c += "<i".concat(on ? ' class="on"' : "", "></i>");
    }
    return c;
  }
  const CAT_EN = { "餐饮": "DINING", "购物": "SHOPPING", "交通": "TRAVEL", "娱乐": "LEISURE", "日用": "DAILY", "礼物": "GIFT", "红包": "RED PACKET", "转账": "TRANSFER", "其他": "OTHERS", "工资": "SALARY", "理财": "FINANCE" };
  function bars(seed) {
    let h = hash(seed), o = "";
    for (let i = 0; i < 46; i++) {
      h = Math.imul(h ^ h >>> 15, 2246822519) >>> 0;
      o += '<i style="width:'.concat(1 + (h & 3), "px;margin-right:").concat(1 + (h >> 3 & 1), 'px"></i>');
    }
    return o;
  }
  function receiptHTML(b) {
    const who = b.who === "me" ? S._meName || "我" : nameOf(b.who);
    const items = b.items && b.items.length ? b.items : [[b.note || b.cat, 1, Math.abs(b.amt)]];
    const d = new Date(b.ts);
    const p2 = (n) => String(n).padStart(2, "0");
    const t = "".concat(d.getFullYear(), "/").concat(d.getMonth() + 1, "/").concat(d.getDate(), "  ").concat(p2(d.getHours()), ":").concat(p2(d.getMinutes()));
    const shop = b.title || b.cat;
    const sub = items.reduce((a, i) => a + i[1] * i[2], 0);
    const inc = b.amt > 0;
    return '<div class="stmp-rp-wel"><i></i><span>欢迎光临 · '.concat(esc(shop.length > 12 ? shop.slice(0, 12) + "…" : shop), '</span><i></i></div>\n      <div class="stmp-rp-title">Receipt</div>\n      <div class="stmp-rp-pill">').concat(inc ? "入账小票" : "结单小票", " · No.").concat(b.rno, '</div>\n      <div class="stmp-rp-dbl"></div>\n      <div class="stmp-rp-two"><span>经手人：').concat(esc(who), "</span><span>方式：").concat(esc(b.pay || "零钱"), '</span></div>\n      <div class="stmp-rp-two"><span>日期：').concat(t, '</span></div>\n      <div class="stmp-rp-dash"></div>\n      <div class="stmp-rp-sec">【').concat(inc ? "入账明细" : "消费明细", '】</div>\n      <div class="stmp-rp-th"><span>品名</span><span>数量</span><span>单价</span><span>金额</span></div>\n      <div class="stmp-rp-dash"></div>\n      ').concat(items.map((i, n) => '<div class="stmp-rp-row"><b>#'.concat(p2(n + 1), '</b><div class="stmp-rp-td"><span>').concat(esc(i[0]), "<small>").concat(CAT_EN[b.cat] || "ITEM", " ").concat(p2(n + 1), "</small></span><span>").concat(i[1], "</span><span>").concat(money(i[2]), "</span><span>").concat(money(i[1] * i[2]), "</span></div></div>")).join(""), '\n      <div class="stmp-rp-dbl"></div>\n      <div class="stmp-rp-kv"><span>小计</span><em>¥ ').concat(money(sub), '</em></div>\n      <div class="stmp-rp-kv"><span>').concat(inc ? "入账" : "实付", "</span><em>¥ ").concat(money(Math.abs(b.amt)), "</em></div>\n      ").concat(Math.abs(sub - Math.abs(b.amt)) > 5e-3 ? '<div class="stmp-rp-kv"><span>优惠</span><em>− '.concat(money(sub - Math.abs(b.amt)), "</em></div>") : "", "\n      ").concat(b.note && b.items && b.items.length ? '<p class="stmp-rp-note">「'.concat(esc(b.note), "」</p>") : "", '\n      <div class="stmp-rp-en">THANK YOU · SEE YOU AGAIN</div>\n      <div class="stmp-rp-dash"></div>\n      <div class="stmp-rp-bars">').concat(bars(b.rno), '</div><div class="stmp-rp-no">').concat(b.rno.split("").join(" "), '</div>\n      <div class="stmp-rp-dash"></div>\n      <div class="stmp-rp-sign"><small>签名</small><span>').concat(esc(who), '</span></div>\n      <div class="stmp-rp-end">—— 感谢惠顾 · 欢迎再来 ——</div>');
  }
  function showReceipt(b) {
    const n = D.createElement("div");
    n.className = "stmp-rc";
    n.innerHTML = '<div class="stmp-rc-win"><div class="stmp-rc-paper">'.concat(receiptHTML(b), '</div></div><div class="stmp-pos"><i class="stmp-pos-slot"></i><span class="stmp-pos-l"><i></i>PRINTING</span><span class="stmp-pos-r">No.').concat(b.rno.slice(-4), '</span></div><div class="stmp-rc-acts"><button type="button" data-a="send">发给TA</button><button type="button" data-a="ok" class="pri">撕下</button></div>');
    root.querySelector(".stmp-phone").appendChild(n);
    const win = n.querySelector(".stmp-rc-win"), pp = n.querySelector(".stmp-rc-paper"), pos = n.querySelector(".stmp-pos");
    requestAnimationFrame(async () => {
      n.classList.add("go");
      await sleep(260);
      const H = pp.offsetHeight, max = n.clientHeight - pos.offsetHeight - 120, wh = Math.min(H, max);
      win.style.height = wh + "px";
      let y = wh;
      pp.style.transform = "translateY(".concat(y, "px)");
      pos.classList.add("buzz");
      const end = wh - H;
      let k = 0;
      while (y > end && n.isConnected) {
        const st = 9 + Math.random() * 7;
        y = Math.max(end, y - st);
        pp.style.transform = "translateY(".concat(y.toFixed(1), "px)");
        k++;
        await sleep(k % 6 === 0 ? 150 : 42);
      }
      pos.classList.remove("buzz");
      pos.querySelector(".stmp-pos-l").lastChild.textContent = "DONE";
      pp.style.transform = "none";
      win.classList.add("scroll");
      win.scrollTop = H - wh;
      n.classList.add("done");
    });
    const close = (tear) => {
      if (tear) {
        n.classList.add("tear");
        setTimeout(() => n.classList.add("out"), 380);
        setTimeout(() => n.remove(), 820);
      } else {
        n.classList.add("out");
        setTimeout(() => n.remove(), 420);
      }
    };
    n.addEventListener("click", (e) => {
      const a = e.target.closest("[data-a]");
      if (!a) {
        if (e.target === n && n.classList.contains("done")) close();
        return;
      }
      if (a.dataset.a === "ok") close(true);
      if (a.dataset.a === "send") {
        if (!S.contacts.length) {
          toast("还没有好友");
          return;
        }
        sheet(S.contacts.map((k) => ({ t: "发给 " + nameOf(k.id), f: () => {
          (S.msgs[k.id] = S.msgs[k.id] || []).push({ r: "u", k: "rcpt", bid: b.id, t: "".concat(b.title || b.cat, " ¥").concat(money(Math.abs(b.amt))), ts: Date.now() });
          k.t = Date.now();
          save();
          toast("已发给 " + nameOf(k.id));
          close(true);
        } })));
      }
    });
  }
  const tabsW = (cur) => '<div class="stmp-tabs">'.concat([["card", "钱包", '<rect x="3.5" y="6" width="17" height="12" rx="2.5"/><path d="M3.5 10h17"/>'], ["bill", "账单", '<path d="M6 3.5h12v17l-3-2-3 2-3-2-3 2z"/><path d="M9 8.5h6M9 12h6"/>'], ["fam", "亲情卡", '<path d="M12 19s-7-4.4-7-9.2A3.8 3.8 0 0 1 12 7a3.8 3.8 0 0 1 7 2.8C19 14.6 12 19 12 19z"/>']].map((t) => '<button type="button" class="'.concat(t[0] === cur ? "on" : "", '" data-wt="').concat(t[0], '">').concat(I(t[2], 22), "<span>").concat(t[1], "</span></button>")).join(""), "</div>");
  const billRow = (b) => '<button type="button" class="stmp-row stmp-bl" data-bill="'.concat(b.id, '"><span class="stmp-bic">').concat(esc((b.cat || "其")[0]), '</span><span class="stmp-rm"><span class="stmp-rt"><b>').concat(esc(b.title || b.cat), '</b><em class="').concat(b.amt < 0 ? "" : "in", '">').concat(b.amt < 0 ? "−" : "+").concat(money(Math.abs(b.amt)), '</em></span><span class="stmp-rs">').concat(esc([b.who !== "me" ? nameOf(b.who) : "", b.pay, fmtTime(b.ts)].filter(Boolean).join(" · ")), "</span></span></button>");
  V.wallet = async (s) => {
    const w = WL();
    const tab = s.tab || "card";
    let body = "", title = "钱包", right = "";
    if (tab === "card") {
      const bk = w.black;
      const m = ym(Date.now());
      const mine = w.bills.filter((x) => x.who === "me" && ym(x.ts) === m);
      const out = mine.filter((x) => x.amt < 0).reduce((a, x) => a - x.amt, 0), inc = mine.filter((x) => x.amt > 0).reduce((a, x) => a + x.amt, 0);
      const [yi, de] = money(w.bal).split(".");
      const qa = (act, t, ic) => '<button type="button" data-act="'.concat(act, '"><i>').concat(I(ic, 20), "</i><span>").concat(t, "</span></button>");
      title = "";
      body = '<div class="stmp-wv">\n        <div class="stmp-wv-hd"><small>'.concat((/* @__PURE__ */ new Date()).getMonth() + 1, " 月 ").concat((/* @__PURE__ */ new Date()).getDate(), ' 日</small><b>我的钱包</b></div>\n        <div class="stmp-wv-bal"><small>零钱余额（元）</small><div class="stmp-wv-num"><em>¥</em>').concat(yi, "<span>.").concat(de, '</span></div>\n          <div class="stmp-wv-qa">').concat(qa("topup", "充值", '<path d="M12 5v14M5 12h14"/>')).concat(qa("newbill", "记一笔", '<path d="M5 19l1-4 10-10 3 3-10 10z"/>')).concat(qa("gobill", "账单", '<path d="M6 3.5h12v17l-3-2-3 2-3-2-3 2z"/><path d="M9 9h6M9 12.5h4"/>'), '</div></div>\n        <div class="stmp-wv-mon"><div><small>本月支出</small><b>').concat(money(out), "</b></div><i></i><div><small>本月收入</small><b>").concat(money(inc), '</b></div></div>\n        <div class="stmp-wv-sec"><b>卡包</b><em>').concat((bk ? 1 : 0) + w.fam.length, ' 张</em></div>\n        <div class="stmp-wv-stack">\n          ').concat(w.fam.map((f) => {
        const u = famUsed(f);
        return '<button type="button" class="stmp-wv-fam" data-fam="'.concat(esc(f.av), '"><span class="stmp-wv-ft"><span class="stmp-av" style="background-image:url(\'').concat(charAvatar(f.av), "')\"></span><b>亲情卡 · ").concat(esc(nameOf(f.av)), "</b><em>¥").concat(money(Math.max(0, f.limit - u)), ' 可用</em></span><span class="stmp-bar"><i style="width:').concat(Math.min(100, u / f.limit * 100), '%"></i></span></button>');
      }).join(""), "\n          ").concat(bk ? '<button type="button" class="stmp-bk" data-act="black"><span class="stmp-bk-t"><b>BLACK</b><em>'.concat(bk.owner ? "来自 " + esc(nameOf(bk.owner)) : "我的黑卡", '</em></span><span class="stmp-bk-no">•••• ').concat(bk.no.slice(-4), '</span><span class="stmp-bk-f"><em>无额度上限</em><em>CARD</em></span></button>') : "", '\n        </div>\n        <div class="stmp-wv-add">').concat(bk ? "" : '<button type="button" data-act="black">'.concat(I(IC.plus, 16), "开通黑卡</button>"), '<button type="button" data-act="newfam">').concat(I(IC.plus, 16), "送亲情卡</button></div>\n        ").concat(mine.length ? '<div class="stmp-wv-sec"><b>最近</b><em data-act="gobill">全部</em></div><div class="stmp-wv-list">'.concat(w.bills.filter((x) => x.who === "me").slice(0, 3).map(billRow).join(""), "</div>") : "", "\n      </div>");
    } else if (tab === "bill") {
      title = "账单";
      right = '<button type="button" class="stmp-hb" data-act="newbill" aria-label="记账">'.concat(I(IC.plus), "</button>");
      const seg = s.seg || "me";
      const m = s.m || ym(Date.now());
      const y = Math.floor(m / 100), mo = m % 100;
      const q = (s.q || "").trim();
      let list = w.bills.filter((b) => ym(b.ts) === m && (seg === "me" ? b.who === "me" : seg === "ta" ? b.who !== "me" && (!s.ta || b.who === s.ta) : b.who === "me"));
      if (q) list = list.filter((b) => [b.title, b.note, b.cat, b.pay].concat((b.items || []).map((i) => i[0])).join(" ").includes(q));
      const out = list.filter((b) => b.amt < 0).reduce((a, b) => a - b.amt, 0), inc = list.filter((b) => b.amt > 0).reduce((a, b) => a + b.amt, 0);
      body = '<div class="stmp-seg">'.concat([["me", "我的"], ["ta", "TA 的"], ["stat", "统计"]].map((x) => '<button type="button" class="'.concat(seg === x[0] ? "on" : "", '" data-seg="').concat(x[0], '">').concat(x[1], "</button>")).join(""), '</div>\n        <div class="stmp-mon"><button type="button" data-mon="-1">').concat(I(IC.back, 18), "</button><b>").concat(y, " 年 ").concat(mo, ' 月</b><button type="button" data-mon="1"').concat(m >= ym(Date.now()) ? " disabled" : "", ">").concat(I(IC.chev, 18), "</button></div>");
      if (seg === "ta") body += '<div class="stmp-chips">'.concat(S.contacts.map((k) => '<button type="button" class="'.concat(s.ta === k.id ? "on" : "", '" data-ta="').concat(esc(k.id), '">').concat(esc(nameOf(k.id)), "</button>")).join(""), "</div>").concat(s.ta ? '<button type="button" class="stmp-compose" data-act="taspend">'.concat(I(IC.refresh, 18), "<span>看看 ").concat(esc(nameOf(s.ta)), " 最近花了什么</span></button>") : '<div class="stmp-lab" style="padding:0 18px">选一个好友，看 TA 的账单。</div>');
      if (seg === "stat") {
        const cats = {};
        list.filter((b) => b.amt < 0).forEach((b) => {
          cats[b.cat] = (cats[b.cat] || 0) - b.amt;
        });
        const mx = Math.max(1, ...Object.values(cats));
        body += '<div class="stmp-sum"><div><small>本月支出</small><b>¥'.concat(money(out), "</b></div><div><small>本月收入</small><b>¥").concat(money(inc), '</b></div></div><div class="stmp-group pad">').concat(Object.keys(cats).length ? Object.entries(cats).sort((a, b) => b[1] - a[1]).map(([c, v]) => '<div class="stmp-st"><span>'.concat(esc(c), '</span><i><b style="width:').concat(v / mx * 100, '%"></b></i><em>¥').concat(money(v), "</em></div>")).join("") : '<div class="stmp-lab">这个月还没有支出。</div>', "</div>");
      } else {
        body += '<div class="stmp-search"><input type="search" placeholder="搜索账单" value="'.concat(esc(s.q || ""), '" data-wq="1"></div><div class="stmp-sum"><div><small>支出</small><b>−').concat(money(out), "</b></div><div><small>收入</small><b>+").concat(money(inc), "</b></div></div>");
        let last = "";
        body += list.length ? '<div class="stmp-group">' + list.map((b) => {
          const k = dkey(b.ts);
          const h = k !== last ? '<div class="stmp-day">'.concat(k, "</div>") : "";
          last = k;
          return h + billRow(b);
        }).join("") + "</div>" : '<div class="stmp-empty">这个月还没有账单。</div>';
      }
    } else {
      title = "亲情卡";
      body = w.fam.length ? w.fam.map((f) => {
        const u = famUsed(f);
        return '<div class="stmp-group pad"><div class="stmp-fc2"><span class="stmp-av" style="background-image:url(\''.concat(charAvatar(f.av), '\')"></span><span class="stmp-rm"><b>').concat(esc(nameOf(f.av)), '</b><span class="stmp-rs">每月额度 ¥').concat(money(f.limit), " · 本月已用 ¥").concat(money(u), '</span></span></div><span class="stmp-bar"><i style="width:').concat(Math.min(100, u / f.limit * 100), '%"></i></span><div class="stmp-acts"><button type="button" class="stmp-btn" data-fspend="').concat(esc(f.av), '">TA 用卡买了什么</button><button type="button" class="stmp-btn" data-fedit="').concat(esc(f.av), '">改额度</button><button type="button" class="stmp-btn red" data-fdel="').concat(esc(f.av), '">解绑</button></div></div>');
      }).join("") : '<div class="stmp-empty">还没有送出亲情卡。送给好友后，TA 的消费会记进你的账单。</div>';
      body += '<button type="button" class="stmp-addcard" data-act="newfam">'.concat(I(IC.plus, 18), "<span>送一张亲情卡</span></button>");
    }
    return hdr(title, { right }) + '<div class="stmp-body stmp-scroll">'.concat(body, "</div>") + tabsW(tab);
  };
  A.wallet = (el, s) => {
    const keep = () => {
      const sc = el.querySelector(".stmp-scroll");
      if (sc) s.y = sc.scrollTop;
    };
    const q = el.querySelector("[data-wq]");
    if (q) q.addEventListener("input", () => {
      s.q = q.value;
      clearTimeout(q._t);
      q._t = setTimeout(() => render().then(() => {
        const n = root.querySelector("[data-wq]");
        if (n) {
          n.focus();
          n.setSelectionRange(n.value.length, n.value.length);
        }
      }), 300);
    });
    const pickC = (title, cb) => {
      if (!S.contacts.length) {
        toast("先添加好友");
        return;
      }
      sheet(S.contacts.map((k) => ({ t: title + nameOf(k.id), f: () => cb(k.id) })));
    };
    el.addEventListener("click", async (e) => {
      const t = e.target, a = t.closest("[data-act]"), av = a && a.dataset.act, w = WL();
      if (av === "back") {
        pop();
        return;
      }
      const wt = t.closest("[data-wt]");
      if (wt) {
        s.tab = wt.dataset.wt;
        s.y = 0;
        render();
        return;
      }
      const sg = t.closest("[data-seg]");
      if (sg) {
        s.seg = sg.dataset.seg;
        render();
        return;
      }
      const mn = t.closest("[data-mon]");
      if (mn && !mn.disabled) {
        let m = s.m || ym(Date.now());
        let y = Math.floor(m / 100), mo = m % 100 + Number(mn.dataset.mon);
        if (mo < 1) {
          mo = 12;
          y--;
        }
        if (mo > 12) {
          mo = 1;
          y++;
        }
        s.m = y * 100 + mo;
        render();
        return;
      }
      const ta = t.closest("[data-ta]");
      if (ta) {
        s.ta = ta.dataset.ta;
        keep();
        render();
        return;
      }
      const bl = t.closest("[data-bill]");
      if (bl) {
        const b = w.bills.find((x) => x.id === bl.dataset.bill);
        if (b) showReceipt(b);
        return;
      }
      if (av === "newbill") {
        push("addbill", {});
        return;
      }
      if (av === "gobill") {
        s.tab = "bill";
        s.y = 0;
        render();
        return;
      }
      if (av === "topup") {
        form("充值到零钱", [{ label: "金额", ph: "0.00", num: 1, need: 1 }], (v) => {
          const n = parseFloat(v[0]) || 0;
          if (n > 0) {
            const b = addBill({ amt: n, title: "零钱充值", cat: "其他", pay: "零钱" });
            render();
            showReceipt(b);
          }
        });
        return;
      }
      if (av === "black") {
        if (!w.black) {
          sheet([{ t: "自己开通", f: () => {
            w.black = { owner: "", no: String(6200 + hash(Date.now()) % 3799) + String(hash("b" + Date.now())).padStart(12, "0").slice(0, 12), name: "" };
            save();
            render();
          } }, ...S.contacts.map((k) => ({ t: nameOf(k.id) + " 送我的", f: () => {
            w.black = { owner: k.id, no: String(6200 + hash(k.id) % 3799) + String(hash(k.id + "x")).padStart(12, "0").slice(0, 12), name: "" };
            save();
            render();
          } }))]);
          return;
        }
        sheet([{ t: "用黑卡记一笔", f: () => push("addbill", { pay: "黑卡" }) }, ...w.black.owner ? [{ t: "看看 " + nameOf(w.black.owner) + " 的黑卡账单", f: async () => {
          toast("生成中…");
          try {
            await taSpend(w.black.owner, "黑卡");
          } catch (x) {
            toast(x.message || "失败");
          }
          s.tab = "bill";
          s.seg = "ta";
          s.ta = w.black.owner;
          render();
        } }] : [], { t: "复制卡号", f: () => {
          try {
            navigator.clipboard.writeText(w.black.no);
            toast("已复制");
          } catch (x) {
          }
        } }, { t: "注销黑卡", red: true, f: () => {
          w.black = null;
          save();
          render();
        } }]);
        return;
      }
      if (av === "newfam") {
        pickC("送给 ", (id) => form("给 " + nameOf(id) + " 的亲情卡", [{ label: "每月额度", ph: "比如 2000", num: 1, need: 1 }], (v) => {
          const f = famOf(id);
          const lim = parseFloat(v[0]) || 0;
          if (lim <= 0) return;
          if (f) f.limit = lim;
          else w.fam.push({ av: id, limit: lim, ts: Date.now() });
          save();
          render();
          const k = contact(id);
          if (k) {
            (S.msgs[id] = S.msgs[id] || []).push({ r: "u", k: "sys", t: "你给 ".concat(nameOf(id), " 开通了亲情卡，每月额度 ¥").concat(money(lim)), ts: Date.now() });
            save();
          }
        }));
        return;
      }
      if (av === "taspend") {
        a.querySelector("span").textContent = "生成中…";
        try {
          await taSpend(s.ta, famOf(s.ta) && Math.random() < 0.5 ? "亲情卡" : "TA 自己");
        } catch (x) {
          toast(x.message || "失败");
        }
        render();
        return;
      }
      const fs = t.closest("[data-fspend]");
      if (fs) {
        fs.textContent = "生成中…";
        try {
          const r = await taSpend(fs.dataset.fspend, "亲情卡");
          if (r && r[0]) showReceipt(r[0]);
        } catch (x) {
          toast(x.message || "失败");
        }
        render();
        return;
      }
      const fe = t.closest("[data-fedit]");
      if (fe) {
        const f = famOf(fe.dataset.fedit);
        form("改额度", [{ label: "每月额度", num: 1, need: 1, v: String(f.limit) }], (v) => {
          f.limit = parseFloat(v[0]) || f.limit;
          save();
          render();
        });
        return;
      }
      const fd = t.closest("[data-fdel]");
      if (fd) {
        sheet([{ t: "解绑给 " + nameOf(fd.dataset.fdel) + " 的亲情卡", red: true, f: () => {
          w.fam = w.fam.filter((f) => f.av !== fd.dataset.fdel);
          save();
          render();
        } }]);
        return;
      }
      const fc = t.closest("[data-fam]");
      if (fc) {
        s.tab = "fam";
        render();
        return;
      }
    });
  };
  V.addbill = (s) => {
    const io = s.io || "out", cats = io === "out" ? CATS_OUT : CATS_IN;
    const cat = s.cat && cats.includes(s.cat) ? s.cat : cats[0];
    const pay = s.pay || "零钱";
    const d = s.date || (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
    return hdr("记一笔", { right: '<button type="button" class="stmp-hb txt" data-act="save">完成</button>' }) + '<div class="stmp-body stmp-scroll">\n      <div class="stmp-seg">'.concat([["out", "支出"], ["in", "收入"]].map((x) => '<button type="button" class="'.concat(io === x[0] ? "on" : "", '" data-io="').concat(x[0], '">').concat(x[1], "</button>")).join(""), '</div>\n      <div class="stmp-amt"><span>¥</span><input inputmode="decimal" placeholder="0.00" value="').concat(esc(s.amt || ""), '" data-f="amt"></div>\n      <div class="stmp-gl">分类</div><div class="stmp-group pad"><div class="stmp-chips">').concat(cats.map((c) => '<button type="button" class="'.concat(c === cat ? "on" : "", '" data-cat="').concat(c, '">').concat(c, "</button>")).join(""), '</div></div>\n      <div class="stmp-gl">商家或用途</div><div class="stmp-group"><div class="stmp-fieldrow"><input data-f="title" value="').concat(esc(s.title || ""), '" placeholder="比如 楼下便利店"><button type="button" class="stmp-clr" data-x="title">').concat(I(IC.x, 14), '</button></div></div>\n      <div class="stmp-gl">备注</div><div class="stmp-group"><div class="stmp-fieldrow"><input data-f="note" value="').concat(esc(s.note || ""), '" placeholder="可以不填"><button type="button" class="stmp-clr" data-x="note">').concat(I(IC.x, 14), "</button></div></div>\n      ").concat(io === "out" ? '<div class="stmp-gl">付款方式</div><div class="stmp-group pad"><div class="stmp-chips">'.concat(["零钱"].concat(WL().black ? ["黑卡"] : []).map((p) => '<button type="button" class="'.concat(p === pay ? "on" : "", '" data-pay="').concat(p, '">').concat(p, "</button>")).join(""), "</div></div>") : "", '\n      <div class="stmp-gl">日期</div><div class="stmp-group"><div class="stmp-fieldrow"><input type="date" data-f="date" value="').concat(d, '"></div></div></div>');
  };
  A.addbill = (el, s) => {
    el.querySelectorAll("[data-f]").forEach((i) => i.addEventListener("input", () => {
      s[i.dataset.f] = i.value;
    }));
    el.addEventListener("click", (e) => {
      const t = e.target, a = t.closest("[data-act]"), av = a && a.dataset.act;
      const keep = () => {
        s.y = el.querySelector(".stmp-scroll").scrollTop;
      };
      if (av === "back") {
        pop();
        return;
      }
      const x = t.closest("[data-x]");
      if (x) {
        s[x.dataset.x] = "";
        el.querySelector('[data-f="'.concat(x.dataset.x, '"]')).value = "";
        return;
      }
      const io = t.closest("[data-io]");
      if (io) {
        s.io = io.dataset.io;
        keep();
        render();
        return;
      }
      const c = t.closest("[data-cat]");
      if (c) {
        s.cat = c.dataset.cat;
        keep();
        render();
        return;
      }
      const p = t.closest("[data-pay]");
      if (p) {
        s.pay = p.dataset.pay;
        keep();
        render();
        return;
      }
      if (av === "save") {
        const n = parseFloat(s.amt);
        if (!(n > 0)) {
          toast("先填金额");
          return;
        }
        const out = (s.io || "out") === "out";
        const cats = out ? CATS_OUT : CATS_IN;
        const cat = s.cat && cats.includes(s.cat) ? s.cat : cats[0];
        const dt = s.date ? /* @__PURE__ */ new Date(s.date + "T" + (/* @__PURE__ */ new Date()).toTimeString().slice(0, 8)) : /* @__PURE__ */ new Date();
        const b = addBill({ amt: out ? -n : n, title: (s.title || "").trim() || cat, note: (s.note || "").trim(), cat, pay: out ? s.pay || "零钱" : "零钱", ts: isNaN(dt) ? Date.now() : dt.getTime() });
        pop();
        setTimeout(() => showReceipt(b), 120);
      }
    });
  };
  function addMenu() {
    const menu = D.getElementById("extensionsMenu");
    if (!menu || D.getElementById("stmp-item")) return;
    const it = D.createElement("div");
    it.id = "stmp-item";
    it.className = "list-group-item flex-container flexGap5 interactable";
    it.tabIndex = 0;
    it.innerHTML = '<div class="fa-fw fa-solid fa-mobile-screen-button extensionsMenuExtensionButton"></div><span>小手机</span>';
    it.addEventListener("click", () => {
      menu.style.display = "none";
      openPhone();
    });
    menu.appendChild(it);
  }
  function fab() {
    let b = D.getElementById("stmp-fab");
    if (!S.fab.show) {
      if (b) b.remove();
      return;
    }
    if (!b) {
      b = D.createElement("button");
      b.type = "button";
      b.id = "stmp-fab";
      b.innerHTML = I(IC.phone, 22);
      D.body.appendChild(b);
      let sx = 0, sy = 0, ox = 0, oy = 0, moved = false, down = false;
      const place = () => {
        const w = W.innerWidth, h = W.innerHeight;
        const x = S.fab.x < 0 ? w - 58 : Math.min(w - 50, Math.max(4, S.fab.x));
        const y = S.fab.y < 0 ? Math.round(h * 0.62) : Math.min(h - 50, Math.max(4, S.fab.y));
        b.style.left = x + "px";
        b.style.top = y + "px";
      };
      place();
      W.addEventListener("resize", place);
      b.addEventListener("pointerdown", (e) => {
        down = true;
        moved = false;
        sx = e.clientX;
        sy = e.clientY;
        ox = b.offsetLeft;
        oy = b.offsetTop;
        b.setPointerCapture(e.pointerId);
      });
      b.addEventListener("pointermove", (e) => {
        if (!down) return;
        const dx = e.clientX - sx, dy = e.clientY - sy;
        if (Math.abs(dx) + Math.abs(dy) > 6) moved = true;
        if (moved) {
          S.fab.x = ox + dx;
          S.fab.y = oy + dy;
          place();
        }
      });
      b.addEventListener("pointerup", () => {
        down = false;
        if (moved) save();
        else openPhone();
      });
    }
  }
  async function init() {
    const saved = await DB.get("state");
    if (saved && typeof saved === "object") {
      const d = DEF();
      S = Object.assign(d, saved);
      ["api", "look", "fab", "me", "link", "act"].forEach((k) => S[k] = Object.assign(d[k], saved[k] || {}));
    }
    if (S.link) S.link = Object.assign(DEF().link, S.link);
    addMenu();
    fab();
    fabDot();
    setInterval(() => {
      addMenu();
      clock();
    }, 2e3);
    const c = ctx(), es = c.eventSource, et = c.event_types || c.eventTypes || {};
    if (es && es.on) {
      if (et.CHAT_CHANGED) es.on(et.CHAT_CHANGED, async () => {
        await switchSpace();
        linkMain();
      });
      if (et.MESSAGE_RECEIVED) es.on(et.MESSAGE_RECEIVED, (i) => {
        onMainMsg(i);
      });
      if (et.GENERATION_STARTED) es.on(et.GENERATION_STARTED, () => {
        try {
          linkMain();
        } catch (e) {
        }
      });
    }
    await switchSpace();
    linkMain();
    setInterval(async () => {
      if (!S.act.on || busy || D.hidden || !S.contacts.length) return;
      const now = Date.now(), gap = Number(S.act.min || 60) * 6e4;
      const due = S.contacts.filter((k2) => {
        const l = (S.msgs[k2.id] || []).slice(-1)[0];
        const last = Math.max(l ? l.ts : 0, k2.actT || 0, k2.t || 0);
        return now - last > gap;
      });
      if (!due.length || Math.random() > 0.5) return;
      const k = due[Math.floor(Math.random() * due.length)];
      k.actT = now;
      save();
      busy = true;
      try {
        await proactive(k.id, "（你们有一阵没聊了。你主动给对方发消息：分享此刻在做的事、想到的、看到的，或者问问对方，符合人设和最近发生的事。不要说「好久没聊」这种客套。）");
      } catch (e) {
        console.warn("[小手机] 主动消息", e);
      }
      busy = false;
    }, 6e4);
  }
  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", init);
  else init();
  W.stMiniPhone = { open: openPhone, close: closePhone };
})();
