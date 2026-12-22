/* Sobha Cricket Carnival 2027 - registration poster (1080 x 1350, drawn on the phone) */
(function () {
  const W = 1080, H = 1350;
  const C = { navy: "#0c1a3d", navy2: "#1b3474", red: "#e0233d", gold: "#ffc83d", pink: "#ff8ea0", white: "#ffffff", soft: "#c7d1ea" };
  const ord = n => n + (["th","st","nd","rd"][(n % 100 - 20) % 10] || ["th","st","nd","rd"][n % 100] || "th");
  const pick = (arr, seed) => arr[Math.abs(seed) % arr.length];
  const hash = s => [...String(s)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 7);

  /* ---------- story + quote ---------- */
  function story(d) {
    const j = d.journey, seed = hash(d.regNo + d.name);
    const first = d.name.split(" ")[0];
    if (j) {
      const seasons = j.s.length, span = seasons > 1 ? `${j.s[0]}–${j.s[j.s.length - 1]}` : `${j.s[0]}`;
      const tiles = [
        [String(seasons), seasons === 1 ? "Season" : "Seasons"],
        [String(j.m), "Matches"],
        [String(j.r), "Runs"],
        j.w ? [String(j.w), "Wickets"] : [j.hs ? String(j.hs.r) : "0", "Best score"]
      ];
      if (j.ti && j.ti.length) tiles[3] = [String(j.ti.length), j.ti.length === 1 ? "Title" : "Titles"];
      let moment = "", tag = "";
      const b = j.best;
      if (b && b.type === "bat" && b.runs > 0) {
        const sr = b.balls ? Math.round(b.runs * 100 / b.balls) : 0;
        moment = `${b.runs}${b.out ? "" : "*"} off ${b.balls} balls vs ${b.opp}`;
        tag = `SCC ${b.y}` + (b["6s"] ? ` · ${b["6s"]} six${b["6s"] > 1 ? "es" : ""}` : "") + (sr >= 150 ? ` · SR ${sr}` : "") + (b.pom ? " · Player of the Match" : b.won ? " · Match won" : "");
      } else if (b && b.type === "bowl" && b.wkts > 0) {
        moment = `${b.wkts}/${b.runs} in ${b.overs} overs vs ${b.opp}`;
        tag = `SCC ${b.y}` + (b.maidens ? ` · ${b.maidens} maiden${b.maidens > 1 ? "s" : ""}` : "") + (b.pom ? " · Player of the Match" : b.won ? " · Match won" : "");
      } else if (j.hs && j.hs.r > 0) {
        moment = `${j.hs.r} off ${j.hs.b} balls vs ${j.hs.opp}`; tag = `SCC ${j.hs.y}`;
      } else {
        moment = `${seasons} season${seasons > 1 ? "s" : ""} in Carnival colours`; tag = `Since ${j.s[0]}`;
      }
      const runsy = j.r >= 150, wkty = j.w >= 8, champ = j.ti && j.ti.length, six = j["6"] >= 8;
      const Q = [];
      if (champ) Q.push(`${j.ti.length} title${j.ti.length > 1 ? "s" : ""} already. The trophy knows your name. Let's make it one more.`,
                       `Champions don't rest, they reload. Carnival 2027, here we come.`);
      if (runsy) Q.push(`${j.r} Carnival runs and counting. The best innings is always the next one.`,
                        `Every run tells a story. Chapter ${seasons + 1} starts now.`);
      if (wkty) Q.push(`${j.w} wickets and a hungry arm. Batters, you've been warned.`,
                       `Line, length and a little magic. The Carnival is waiting.`);
      if (six) Q.push(`${j["6"]} sixes in Carnival history. The rooftops are ready for more.`);
      Q.push(`From ${j.s[0]} to 2027, the Carnival spirit only grows. One more season, one more memory.`,
             `Legends aren't made in one season. Welcome back, ${first}!`,
             `The pitch remembers. The crowd remembers. Time to give them something new.`);
      return {
        kicker: seasons >= 3 ? "CARNIVAL VETERAN" : seasons === 2 ? "BACK FOR MORE" : "RETURNING STAR",
        line: `${ord(seasons + 1)} Carnival season · ${span}`,
        tiles, moment, tag, momentLabel: "SIGNATURE CARNIVAL MOMENT",
        quote: pick(Q, seed)
      };
    }
    // new player or kid
    const kid = d.category !== "Men";
    const style = d.style || "";
    const mine = (d.moment || "").trim();
    const Q = kid
      ? [`Big dreams start on small grounds. Go shine, ${first}!`, `Today's little champion, tomorrow's Carnival legend.`, `Play hard, smile wide, and have the best time out there!`]
      : [`Every legend's first ball is a new one. Welcome to the Carnival, ${first}!`, `New season, new hero. The Carnival has been waiting for you.`, `Fresh legs, big heart, bigger dreams. Let's go!`, `The first chapter of your Carnival story starts here.`];
    return {
      kicker: kid ? "LITTLE CHAMPION" : "NEW HERO",
      line: kid ? "Kids Cricket · 24 Jan 2027" : "Carnival debut · 2027",
      tiles: null,
      moment: mine ? `“${mine.slice(0, 70)}”` : (style || (kid ? "Ready to play, ready to win" : "Ready for the big stage")),
      tag: mine ? (style ? style : "Proudest cricket moment") : (kid ? "Kids Cricket 2027" : "CricHeroes player"),
      momentLabel: mine ? "PROUDEST CRICKET MOMENT" : kid ? "GAME FACE ON" : "PLAYING STYLE",
      quote: pick(Q, seed)
    };
  }

  /* ---------- drawing helpers ---------- */
  function img(src) {
    return new Promise(ok => { if (!src) return ok(null); const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
  }
  function rr(x, X, y, w, h, r) { x.beginPath(); if (x.roundRect) x.roundRect(X, y, w, h, r); else x.rect(X, y, w, h); }
  function fit(x, text, max, size, weight, family) {
    let s = size;
    do { x.font = `${weight} ${s}px ${family}`; s -= 2; } while (x.measureText(text).width > max && s > 18);
    return s + 2;
  }
  function wrap(x, text, max) {
    const words = text.split(" "), lines = []; let cur = "";
    for (const w of words) { const t = cur ? cur + " " + w : w; if (x.measureText(t).width > max && cur) { lines.push(cur); cur = w; } else cur = t; }
    if (cur) lines.push(cur); return lines;
  }

  async function draw(d) {
    try { await Promise.all([document.fonts.load('800 80px "Saira Condensed"'), document.fonts.load('600 30px Inter'), document.fonts.load('700 30px Inter')]); } catch (e) {}
    const S = story(d);
    const c = document.createElement("canvas"); c.width = W; c.height = H;
    const x = c.getContext("2d");
    const D = '"Saira Condensed", Inter, sans-serif', B = 'Inter, system-ui, sans-serif';

    // background
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#1d3a80"); g.addColorStop(.55, C.navy); g.addColorStop(1, "#070f26");
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    // pitch stripes + glow
    x.globalAlpha = .06; x.fillStyle = "#fff";
    for (let i = -2; i < 14; i++) { x.save(); x.translate(i * 110, 0); x.rotate(-.35); x.fillRect(0, -200, 40, 2000); x.restore(); }
    x.globalAlpha = 1;
    const glow = x.createRadialGradient(540, 470, 40, 540, 470, 520); glow.addColorStop(0, "rgba(255,200,61,.28)"); glow.addColorStop(1, "rgba(255,200,61,0)");
    x.fillStyle = glow; x.fillRect(0, 0, W, H);
    // confetti dots
    const cols = [C.red, C.gold, "#2f6bd8", C.pink, "#11905a"]; let sd = hash(d.regNo);
    for (let i = 0; i < 46; i++) { sd = (sd * 1103515245 + 12345) & 0x7fffffff; const px = sd % W; sd = (sd * 1103515245 + 12345) & 0x7fffffff; const py = sd % 380; x.fillStyle = cols[i % 5]; x.globalAlpha = .55; x.save(); x.translate(px, py + 10); x.rotate(i); x.fillRect(-7, -3, 14, 6); x.restore(); }
    x.globalAlpha = 1;

    // header
    const logo = await img(d.logo);
    if (logo) { x.save(); x.beginPath(); x.arc(110, 104, 62, 0, 7); x.fillStyle = "#fff"; x.fill(); x.clip(); x.drawImage(logo, 54, 48, 112, 112); x.restore(); }
    x.fillStyle = C.white; x.font = `800 50px ${D}`; x.textAlign = "left"; x.fillText("SOBHA CRICKET CARNIVAL 2027", 196, 98);
    x.fillStyle = C.soft; x.font = `600 26px ${B}`; x.fillText("8th Edition · 16–24 Jan · Sobha Nagasandra", 198, 138);

    // ribbon
    x.save(); x.translate(540, 222); x.font = `800 40px ${D}`;
    const rw = x.measureText("REGISTRATION CONFIRMED").width + 70;
    x.fillStyle = C.red; rr(x, -rw / 2, -36, rw, 72, 36); x.fill();
    x.fillStyle = "#fff"; x.textAlign = "center"; x.fillText("REGISTRATION CONFIRMED", 0, 14); x.restore();

    // photo
    const ph = await img(d.photo);
    const cx = 540, cy = 455, R = 160;
    x.beginPath(); x.arc(cx, cy, R + 14, 0, 7); x.fillStyle = C.gold; x.fill();
    x.beginPath(); x.arc(cx, cy, R + 4, 0, 7); x.fillStyle = C.navy; x.fill();
    if (ph) { x.save(); x.beginPath(); x.arc(cx, cy, R, 0, 7); x.clip(); const k = Math.max(2 * R / ph.width, 2 * R / ph.height), dw = ph.width * k, dh = ph.height * k; x.drawImage(ph, cx - dw / 2, cy - R - (dh - 2 * R) * 0.3, dw, dh); x.restore(); }
    // kicker badge
    x.font = `800 30px ${D}`; const kw = x.measureText(S.kicker).width + 48;
    x.fillStyle = C.gold; rr(x, cx - kw / 2, cy + R - 10, kw, 50, 25); x.fill();
    x.fillStyle = C.navy; x.textAlign = "center"; x.fillText(S.kicker, cx, cy + R + 25);

    // name + line
    x.fillStyle = "#fff"; const ns = fit(x, d.name.toUpperCase(), 940, 86, 800, D); x.font = `800 ${ns}px ${D}`;
    x.fillText(d.name.toUpperCase(), 540, 730);
    x.fillStyle = C.pink; x.font = `600 30px ${B}`; x.fillText(`${d.category} · ${d.block} · ${S.line}`, 540, 776);

    let y = 812;
    // stat tiles
    if (S.tiles) {
      const tw = 222, gap = 16, sx = (W - (tw * 4 + gap * 3)) / 2;
      S.tiles.forEach(([v, l], i) => {
        const tx = sx + i * (tw + gap);
        x.fillStyle = "rgba(255,255,255,.08)"; rr(x, tx, y, tw, 128, 22); x.fill();
        x.strokeStyle = "rgba(255,255,255,.14)"; x.lineWidth = 2; x.stroke();
        x.fillStyle = i === 3 ? C.gold : "#fff"; x.font = `800 64px ${D}`; x.fillText(v, tx + tw / 2, y + 72);
        x.fillStyle = C.soft; x.font = `600 22px ${B}`; x.fillText(l.toUpperCase(), tx + tw / 2, y + 106);
      });
      y += 150;
    } else y += 50;

    // moment card
    const mh = 150;
    x.fillStyle = "rgba(255,200,61,.12)"; rr(x, 60, y, 960, mh, 24); x.fill();
    x.fillStyle = C.gold; rr(x, 60, y, 10, mh, 5); x.fill();
    x.textAlign = "left"; x.fillStyle = C.gold; x.font = `700 22px ${B}`; x.fillText(S.momentLabel, 100, y + 42);
    x.fillStyle = "#fff"; const ms = fit(x, S.moment, 880, 48, 800, D); x.font = `800 ${ms}px ${D}`; x.fillText(S.moment, 100, y + 96);
    x.fillStyle = C.soft; x.font = `600 24px ${B}`; x.fillText(S.tag, 100, y + 132);
    y += mh + 30;

    // dates strip for posters without stats
    if (!S.tiles) {
      const items = d.category === "Men" ? [["9–10 JAN", "Warm-ups"], ["16–23 JAN", "League"], ["24 JAN", "Finals"]]
                                         : [["24 JAN", "Kids Cricket"], ["3:00 PM", "Start"], ["7:00 PM", "Grand Final"]];
      const tw = 300, gap = 30, sx = (W - (tw * 3 + gap * 2)) / 2;
      items.forEach(([v, l], i) => {
        const tx = sx + i * (tw + gap);
        x.fillStyle = "rgba(255,255,255,.08)"; rr(x, tx, y, tw, 110, 20); x.fill();
        x.textAlign = "center"; x.fillStyle = i === 2 ? C.gold : "#fff"; x.font = `800 44px ${D}`; x.fillText(v, tx + tw / 2, y + 58);
        x.fillStyle = C.soft; x.font = `600 22px ${B}`; x.fillText(l.toUpperCase(), tx + tw / 2, y + 92);
      });
      y += 140;
    }

    // quote
    x.textAlign = "center"; x.fillStyle = "#fff"; x.font = `italic 600 32px ${B}`;
    const lines = wrap(x, `“${S.quote}”`, 900).slice(0, 3);
    lines.forEach((l, i) => x.fillText(l, 540, y + 30 + i * 44));

    // footer
    x.fillStyle = C.red; x.fillRect(0, H - 92, W, 92);
    x.fillStyle = "#fff"; x.font = `800 40px ${D}`; x.textAlign = "left"; x.fillText(d.regNo, 50, H - 32);
    const org = await img(d.org);
    let tx = W - 50;
    if (org) { x.save(); x.beginPath(); x.arc(W - 88, H - 46, 38, 0, 7); x.fillStyle = "#fff"; x.fill(); x.clip(); x.drawImage(org, W - 126, H - 84, 76, 76); x.restore(); tx = W - 140; }
    x.textAlign = "right"; x.fillStyle = C.gold; x.font = `800 15px ${B}`; x.fillText("ORGANISED BY", tx, H - 66);
    x.fillStyle = "#fff"; x.font = `700 19px ${B}`; x.fillText("Sobha Nagasandra Apartment Owners", tx, H - 43); x.fillText("Welfare Association", tx, H - 20);
    return c;
  }

  window.SCCPoster = { draw, story };
})();
