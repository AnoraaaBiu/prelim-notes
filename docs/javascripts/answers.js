// Answers and comments, written right on the page.
// Under every question, each person's answer opens on its own button ("Anora's answer"),
// and the comments on that answer sit beside it as side notes. Anyone signed in with
// GitHub can add an answer or a comment; they can edit or remove their own, and the
// site owner can remove any. Everything is stored in the site's Supabase database
// (tables "answers" and "comments", see supabase/schema.sql).
// Answers can also be written in the page source as:  ??? answer "Anora's answer"
document$.subscribe(function () {
  var config = document.getElementById("qthreads-config");
  var article = document.querySelector("article.md-content__inner");
  if (!config || !article || article.getAttribute("data-answers")) return;
  article.setAttribute("data-answers", "1");
  document.body.classList.add("qa-margins");
  addCollapseAll(article);

  var pagePath = config.getAttribute("data-page");
  var sbUrl = config.getAttribute("data-supabase-url");
  var sbKey = config.getAttribute("data-supabase-key");
  var adminId = config.getAttribute("data-admin");
  var db = (sbUrl && sbKey && window.supabase) ? window.supabase.createClient(sbUrl, sbKey) : null;
  var user = null, units = [], data = { answers: [], comments: [] };

  // ---------- small helpers ----------
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function button(label, cls, onClick) {
    var b = el("button", "qa-btn" + (cls ? " " + cls : ""), label);
    b.type = "button";
    b.addEventListener("click", onClick);
    return b;
  }
  function title(h) {
    var c = h.cloneNode(true);
    c.querySelectorAll(".headerlink, mjx-container, .MathJax").forEach(function (a) { a.remove(); });
    return c.textContent.replace(/\s+/g, " ").trim();
  }
  function day(t) {
    try { return new Date(t).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }); }
    catch (e) { return ""; }
  }
  function login() {
    if (!user) return null;
    var m = user.user_metadata || {};
    return m.user_name || m.preferred_username || null;
  }
  function isAdmin() {
    if (!user || !adminId) return false;
    return (user.identities || []).some(function (i) {
      return i.provider === "github" && String(i.id || (i.identity_data || {}).provider_id || (i.identity_data || {}).sub) === adminId;
    });
  }
  function mine(row) { return user && row.author === user.id; }

  // Markdown with math: $..$ and \(..\) inline, $$..$$ and \[..\] on their own.
  function renderInto(target, text) {
    var math = [];
    var src = String(text || "").replace(/\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)|\$([^\s$](?:[^$\n]*?[^\s$])?)\$/g,
      function (m, d1, d2, i1, i2) {
        var display = d1 != null || d2 != null;
        math.push({ tex: d1 != null ? d1 : d2 != null ? d2 : i1 != null ? i1 : i2, display: display });
        return "@@MATH" + (math.length - 1) + "@@";
      });
    var html = window.marked ? window.marked.parse(src, { gfm: true, breaks: false }) : src;
    html = window.DOMPurify ? window.DOMPurify.sanitize(html) : "";
    target.innerHTML = html;
    // Put the math back as text, so nothing in it can become HTML.
    var walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT);
    var nodes = [];
    while (walker.nextNode()) if (/@@MATH\d+@@/.test(walker.currentNode.nodeValue)) nodes.push(walker.currentNode);
    nodes.forEach(function (n) {
      var parts = n.nodeValue.split(/(@@MATH\d+@@)/), frag = document.createDocumentFragment();
      parts.forEach(function (p) {
        var m = /^@@MATH(\d+)@@$/.exec(p);
        if (!m) { if (p) frag.appendChild(document.createTextNode(p)); return; }
        var item = math[+m[1]];
        var span = el("span", "arithmatex",
          item.display ? "\\[" + item.tex + "\\]" : "\\(" + item.tex + "\\)");
        frag.appendChild(span);
      });
      n.parentNode.replaceChild(frag, n);
    });
    if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([target]).catch(function () {});
  }

  // A writing box with a live preview, used for answers and comments.
  function editor(opts) {
    var box = el("div", "qa-editor" + (opts.small ? " qa-editor--small" : ""));
    var name = null;
    if (opts.withName) {
      name = el("input", "qa-name");
      name.type = "text";
      name.maxLength = 60;
      name.placeholder = "Name on the button, e.g. Anora";
      name.value = opts.name || "";
      box.appendChild(name);
    }
    var ta = el("textarea", "qa-text");
    ta.placeholder = opts.placeholder;
    ta.value = opts.text || "";
    ta.rows = opts.small ? 3 : 8;
    box.appendChild(ta);
    var preview = el("div", "qa-preview");
    if (!opts.small) box.appendChild(preview);
    var timer = null;
    function refresh() {
      if (opts.small) return;
      preview.style.display = ta.value.trim() ? "" : "none";
      renderInto(preview, ta.value);
    }
    ta.addEventListener("input", function () { clearTimeout(timer); timer = setTimeout(refresh, 300); });
    refresh();
    var row = el("div", "qa-row");
    var msg = el("span", "qa-msg");
    var save = button(opts.saveLabel || "Post", "qa-btn--primary", function () {
      var text = ta.value.trim(), who = name ? name.value.trim() : null;
      if (!text) { msg.textContent = "Write something first."; return; }
      if (name && !who) { msg.textContent = "Add the name for the button."; return; }
      save.disabled = true;
      msg.textContent = "Saving…";
      opts.onSave(text, who).then(function (err) {
        save.disabled = false;
        msg.textContent = err ? "Couldn't save: " + err : "";
      });
    });
    row.appendChild(save);
    if (opts.onCancel) row.appendChild(button("Cancel", "", opts.onCancel));
    if (opts.pictures && user) {
      var picker = el("input");
      picker.type = "file"; picker.accept = "image/*"; picker.multiple = true; picker.hidden = true;
      var addPictures = function (files) {
        files = Array.prototype.filter.call(files || [], function (f) { return /^image\//.test(f.type); });
        if (!files.length) return;
        msg.textContent = "Uploading picture…";
        files.reduce(function (p, f) {
          return p.then(function () {
            return uploadPicture(f).then(function (r) {
              if (r.error) { msg.textContent = "Couldn't upload: " + r.error; return; }
              insertAt(ta, "\n![](" + r.url + ")\n");
              msg.textContent = "";
            });
          });
        }, Promise.resolve());
      };
      picker.addEventListener("change", function () { addPictures(picker.files); picker.value = ""; });
      ta.addEventListener("paste", function (e) {
        var files = e.clipboardData && e.clipboardData.files;
        if (files && files.length) { e.preventDefault(); addPictures(files); }
      });
      ta.addEventListener("dragover", function (e) { e.preventDefault(); });
      ta.addEventListener("drop", function (e) {
        if (e.dataTransfer && e.dataTransfer.files.length) { e.preventDefault(); addPictures(e.dataTransfer.files); }
      });
      row.appendChild(picker);
      row.appendChild(button("Add picture", "", function () { picker.click(); }));
    }
    row.appendChild(msg);
    if (!opts.small) row.appendChild(el("span", "qa-hint", opts.pictures ? "Markdown and $math$ work. You can also paste or drop a picture." : "Markdown and $math$ work."));
    box.appendChild(row);
    setTimeout(function () { (name && !name.value ? name : ta).focus(); }, 0);
    return box;
  }

  // ---------- pictures ----------
  // A picture is shrunk in the browser (longest side 1800px, JPEG), uploaded to the
  // "answer-images" bucket under the writer's own folder, and added to the text as
  // Markdown, so it shows in the preview and in the posted answer.
  var BUCKET = "answer-images", MAX_BYTES = 5 * 1024 * 1024;
  function shrink(file) {
    return new Promise(function (resolve) {
      if (!/^image\//.test(file.type) || file.type === "image/gif") return resolve(file);
      var url = URL.createObjectURL(file), img = new Image();
      img.onload = function () {
        var scale = Math.min(1, 1800 / Math.max(img.width, img.height));
        var c = document.createElement("canvas");
        c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
        var g = c.getContext("2d");
        g.fillStyle = "#ffffff"; g.fillRect(0, 0, c.width, c.height);
        g.drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        c.toBlob(function (b) { resolve(b && b.size < file.size ? b : file); }, "image/jpeg", 0.85);
      };
      img.onerror = function () { URL.revokeObjectURL(url); resolve(file); };
      img.src = url;
    });
  }
  function uploadPicture(file) {
    return shrink(file).then(function (blob) {
      var type = blob.type || file.type;
      if (!/^image\/(png|jpeg|gif|webp)$/.test(type)) return { error: "Use a PNG, JPEG, GIF or WebP picture." };
      if (blob.size > MAX_BYTES) return { error: "That picture is over 5 MB." };
      var ext = { "image/png": "png", "image/jpeg": "jpg", "image/gif": "gif", "image/webp": "webp" }[type];
      var path = user.id + "/" + Date.now() + "-" + Math.random().toString(36).slice(2, 8) + "." + ext;
      return db.storage.from(BUCKET).upload(path, blob, { contentType: type, upsert: false }).then(function (r) {
        if (r.error) return { error: r.error.message };
        return { url: db.storage.from(BUCKET).getPublicUrl(path).data.publicUrl };
      });
    }).catch(function (e) { return { error: String(e && e.message || e) }; });
  }
  function insertAt(ta, text) {
    var a = ta.selectionStart != null ? ta.selectionStart : ta.value.length;
    var b = ta.selectionEnd != null ? ta.selectionEnd : a;
    ta.value = ta.value.slice(0, a) + text + ta.value.slice(b);
    ta.selectionStart = ta.selectionEnd = a + text.length;
    ta.dispatchEvent(new Event("input"));
  }

  function signInPrompt(text) {
    var p = el("p", "qa-signin");
    if (!db) { p.textContent = "Answers and comments open soon."; return p; }
    p.appendChild(button("Sign in with GitHub", "", function () {
      db.auth.signInWithOAuth({ provider: "github", options: { redirectTo: location.href.split("#")[0] } });
    }));
    p.appendChild(document.createTextNode(" " + text));
    return p;
  }

  function result(r) { return Promise.resolve(r).then(function (x) { return x && x.error ? x.error.message : null; }); }

  // ---------- comments beside an answer ----------
  function fillNotes(notes, ref) {
    var body = notes.querySelector(".answer-notes-body");
    body.innerHTML = "";
    var list = data.comments.filter(function (c) { return c.answer === ref; });
    if (!list.length) body.appendChild(el("p", "qa-empty", "No comments yet."));
    list.forEach(function (c) {
      var item = el("div", "qa-comment");
      var meta = el("div", "qa-meta");
      meta.appendChild(el("strong", "", "@" + (c.login || "someone")));
      meta.appendChild(document.createTextNode(" · " + day(c.created_at)));
      if (mine(c) || isAdmin()) {
        meta.appendChild(document.createTextNode(" · "));
        meta.appendChild(button("Delete", "qa-link", function () {
          if (!confirm("Delete this comment?")) return;
          result(db.from("comments").delete().eq("id", c.id)).then(reload);
        }));
      }
      item.appendChild(meta);
      var text = el("div", "qa-body");
      renderInto(text, c.body);
      item.appendChild(text);
      body.appendChild(item);
    });
    if (user) {
      var add = button("Add a comment", "qa-link", function () {
        add.replaceWith(editor({
          small: true, placeholder: "Add a comment", saveLabel: "Comment",
          onCancel: function () { fillNotes(notes, ref); layoutNotes(); },
          onSave: function (text) {
            return result(db.from("comments").insert({ page: pagePath, answer: ref, body: text })).then(function (err) {
              if (!err) reload();
              return err;
            });
          }
        }));
        layoutNotes();
      });
      body.appendChild(add);
    } else {
      body.appendChild(signInPrompt("to comment."));
    }
  }

  // ---------- margin notes ----------
  // On wide screens each answer's comments sit in the page's right margin, level with
  // the answer. When two open answers' notes would overlap, the lower one moves down.
  var wideQuery = window.matchMedia("(min-width: 76.25em)");
  var layoutTimer = null;
  function layoutNotes() {
    clearTimeout(layoutTimer);
    layoutTimer = setTimeout(function () {
      var all = Array.prototype.slice.call(article.querySelectorAll(".answer-notes"));
      all.forEach(function (n) { n.style.marginTop = ""; });
      article.style.minHeight = "";
      if (!wideQuery.matches) return;
      var gap = 16, last = -Infinity;
      all.forEach(function (n) {
        if (!n.offsetParent) return; // its answer is closed
        // Line the "Comments" heading up with the answer's own title row.
        var top = n.getBoundingClientRect().top;
        var summary = n.closest("details").querySelector("summary");
        var head = n.querySelector(".answer-notes-title").getBoundingClientRect();
        var s = summary.getBoundingClientRect();
        var want = s.top + s.height / 2 - head.height / 2 - (head.top - top);
        if (want < last + gap) want = last + gap;
        n.style.marginTop = (want - top) + "px";
        last = n.getBoundingClientRect().bottom;
      });
      var bottom = article.getBoundingClientRect().bottom;
      if (last > bottom) article.style.minHeight = (article.offsetHeight + last - bottom + gap) + "px";
    }, 30);
  }
  wideQuery.addEventListener ? wideQuery.addEventListener("change", layoutNotes) : wideQuery.addListener(layoutNotes);
  window.addEventListener("resize", layoutNotes);
  article.addEventListener("toggle", layoutNotes, true);
  if (window.ResizeObserver) new ResizeObserver(layoutNotes).observe(article);

  // Wrap an answer so its comments show beside it.
  function wrapAnswer(answer, ref) {
    var summary = answer.querySelector("summary");
    var wrap = el("div", "answer-wrap");
    var main = el("div", "answer-main");
    Array.prototype.slice.call(answer.childNodes).forEach(function (n) { if (n !== summary) main.appendChild(n); });
    var notes = el("aside", "answer-notes");
    notes.appendChild(el("div", "answer-notes-title", "Comments"));
    notes.appendChild(el("div", "answer-notes-body"));
    // The notes come first so that, in the margin, they start level with the answer.
    wrap.appendChild(notes);
    wrap.appendChild(main);
    if (window.ResizeObserver) new ResizeObserver(layoutNotes).observe(notes);
    answer.appendChild(wrap);
    answer.setAttribute("data-ref", ref);
    return { answer: answer, main: main, notes: notes, ref: ref };
  }

  // ---------- one question ----------
  function buildAnswer(a, unit) {
    var d = el("details", "answer qa-db");
    d.appendChild(el("summary", "", String(a.name).replace(/['’]s answer$/i, "") + "'s answer"));
    var w = wrapAnswer(d, a.id);
    var body = el("div", "qa-body");
    renderInto(body, a.body);
    w.main.appendChild(body);
    var meta = el("p", "qa-meta qa-credit");
    meta.appendChild(document.createTextNode("Posted by @" + (a.login || "someone") + " · " + day(a.created_at)));
    if (a.updated_at && a.updated_at.slice(0, 16) !== a.created_at.slice(0, 16)) meta.appendChild(document.createTextNode(" · edited"));
    if (mine(a)) {
      meta.appendChild(document.createTextNode(" · "));
      meta.appendChild(button("Edit", "qa-link", function () {
        body.style.display = "none";
        meta.style.display = "none";
        var ed = editor({
          withName: true, pictures: true, name: a.name, text: a.body, placeholder: "Your answer", saveLabel: "Save",
          onCancel: function () { ed.remove(); body.style.display = ""; meta.style.display = ""; },
          onSave: function (text, who) {
            return result(db.from("answers").update({ body: text, name: who }).eq("id", a.id)).then(function (err) {
              if (!err) { unit.open[a.id] = true; reload(); }
              return err;
            });
          }
        });
        w.main.appendChild(ed);
      }));
    }
    if (mine(a) || isAdmin()) {
      meta.appendChild(document.createTextNode(" · "));
      meta.appendChild(button("Delete", "qa-link", function () {
        if (!confirm("Delete this answer and its comments?")) return;
        result(db.from("answers").delete().eq("id", a.id)).then(reload);
      }));
    }
    w.main.appendChild(meta);
    return w;
  }

  function drawUnit(unit) {
    // Remember which answers are open, then rebuild the ones from the database.
    unit.made.forEach(function (w) { if (w.answer.open) unit.open[w.ref] = true; else delete unit.open[w.ref]; w.answer.remove(); });
    unit.made = [];
    var rows = data.answers.filter(function (a) { return a.question === unit.id; });
    var after = unit.staticAnswers.length ? unit.staticAnswers[unit.staticAnswers.length - 1].answer : unit.head;
    if (after === unit.head && unit.intro) after = unit.intro;
    rows.forEach(function (a) {
      var w = buildAnswer(a, unit);
      after.insertAdjacentElement("afterend", w.answer);
      after = w.answer;
      unit.made.push(w);
    });
    unit.staticAnswers.concat(unit.made).forEach(function (w) {
      fillNotes(w.notes, w.ref);
      if (unit.open[w.ref]) w.answer.open = true;
    });
    // The foot: "Add your answer" opens a writing box right here.
    var foot = unit.foot;
    foot.innerHTML = "";
    if (!unit.staticAnswers.length && !rows.length) foot.appendChild(el("span", "qa-empty", "No answers yet. "));
    if (!db) { foot.appendChild(el("span", "qa-empty", "Answering on the page opens soon.")); }
    else if (!user) { foot.appendChild(signInPrompt("to add your answer.")); }
    else {
      foot.appendChild(button("Add your answer", "", function () {
        foot.innerHTML = "";
        var stored = localStorage.getItem("qa-name") || (user.user_metadata || {}).full_name || login() || "";
        foot.appendChild(editor({
          withName: true, pictures: true, name: stored.split(" ")[0], placeholder: "Your answer", saveLabel: "Post answer",
          onCancel: function () { drawUnit(unit); },
          onSave: function (text, who) {
            localStorage.setItem("qa-name", who);
            return result(db.from("answers").insert({ page: pagePath, question: unit.id, name: who, body: text })).then(function (err) {
              if (!err) reload();
              return err;
            });
          }
        }));
      }));
    }
    after.insertAdjacentElement("afterend", foot);
  }

  function drawAll() { units.forEach(drawUnit); layoutNotes(); }

  function reload() {
    if (!db) { drawAll(); return Promise.resolve(); }
    return Promise.all([
      db.from("answers").select("*").eq("page", pagePath).order("created_at"),
      db.from("comments").select("*").eq("page", pagePath).order("created_at")
    ]).then(function (r) {
      data.answers = (r[0] && r[0].data) || [];
      data.comments = (r[1] && r[1].data) || [];
      drawAll();
    }).catch(function () { drawAll(); });
  }

  // ---------- find the questions on the page ----------
  var skip = /^(references|comments)$/i;
  var heads = Array.prototype.slice.call(article.querySelectorAll("h2, h3")).filter(function (h) { return !skip.test(title(h)); });
  var pageTitle = article.querySelector("h1") ? title(article.querySelector("h1")) : document.title;
  heads.forEach(function (h, i) {
    if (h.tagName === "H2") {
      var next = heads[i + 1];
      if (next && next.tagName === "H3") return; // the questions are the H3s below it
    }
    var parent = null;
    if (h.tagName === "H3") {
      for (var j = i - 1; j >= 0; j--) { if (heads[j].tagName === "H2") { parent = heads[j]; break; } }
    }
    var qname = [pageTitle, parent ? title(parent) : null, title(h)].filter(Boolean).join(" · ");
    var node = h.nextElementSibling, last = h, staticAnswers = [];
    while (node && !/^H[1-3]$/.test(node.tagName) && node.id !== "qthreads-config" &&
           !(node.classList && node.classList.contains("footnote"))) {
      if (node.tagName === "DETAILS" && node.classList.contains("answer")) {
        // two answers with the same title under one question get " (2)", " (3)" so their comments stay apart
        var sref = "md:" + qname + " · " + title(node.querySelector("summary"));
        var dup = staticAnswers.filter(function (s) { return s.ref === sref || s.ref.indexOf(sref + " (") === 0; }).length;
        staticAnswers.push(wrapAnswer(node, dup ? sref + " (" + (dup + 1) + ")" : sref));
      }
      last = node;
      node = node.nextElementSibling;
    }
    units.push({ id: h.id, head: h, intro: last, staticAnswers: staticAnswers, made: [], open: {}, foot: el("div", "answers-foot") });
  });

  if (!db) { drawAll(); return; }
  db.auth.getSession().then(function (r) {
    user = r && r.data && r.data.session ? r.data.session.user : null;
    return reload();
  });
  db.auth.onAuthStateChange(function (event, session) {
    var next = session ? session.user : null;
    if ((next && next.id) !== (user && user.id)) { user = next; drawAll(); }
  });
});

// A small blue button at the bottom left, under the directory, that closes every open answer on the page.
// It is always there on exam pages, and greyed out while no answer is open.
function addCollapseAll(article) {
  var old = document.querySelector(".qa-collapse-all");
  if (old) old.remove();
  var b = document.createElement("button");
  b.type = "button";
  b.className = "qa-collapse-all";
  b.textContent = "Collapse all";
  b.title = "Close every open answer on this page";
  document.body.appendChild(b);
  function openAnswers() {
    return Array.prototype.slice.call(article.querySelectorAll("details.answer[open]"));
  }
  function refresh() { b.disabled = openAnswers().length === 0; }
  b.addEventListener("click", function () {
    var open = openAnswers();
    if (!open.length) return;
    // keep the reader in place: if the top of the window is inside an open answer,
    // bring that answer's title back to the top after it closes
    var header = document.querySelector(".md-header");
    var top = header ? header.getBoundingClientRect().bottom : 0;
    var anchor = null;
    open.forEach(function (d) {
      var r = d.getBoundingClientRect();
      if (r.top < top && r.bottom > top) anchor = d;
    });
    open.forEach(function (d) { d.open = false; });
    if (anchor) {
      var s = anchor.querySelector("summary") || anchor;
      window.scrollBy(0, s.getBoundingClientRect().top - top - 8);
    }
    refresh();
  });
  // On wide screens, sit in the empty left column under the directory, lined up with it,
  // so it never covers the exam text. On narrow screens the directory is in the menu,
  // so it goes to the bottom-left corner.
  var wide = window.matchMedia("(min-width: 76.25em)");
  function place() {
    var nav = document.querySelector(".md-sidebar--primary .md-nav--primary");
    var left = 16;
    if (wide.matches && nav) {
      var r = nav.getBoundingClientRect();
      if (r.width > 0) left = Math.round(r.left);
    }
    b.style.left = Math.max(16, left) + "px";
  }
  if (wide.addEventListener) wide.addEventListener("change", place);
  window.addEventListener("resize", place);
  article.addEventListener("toggle", refresh, true);
  place();
  refresh();
}
