// Under every question: each person's answer opens on its own button, and that answer's
// comments show beside it as side notes (one GitHub issue per answer, via utterances).
// Answers are written in the page source as:  ??? answer "Anora's answer"
document$.subscribe(function () {
  var config = document.getElementById("qthreads-config");
  var article = document.querySelector("article.md-content__inner");
  if (!config || !article) return;
  var repo = config.getAttribute("data-repo");
  var editUrl = config.getAttribute("data-edit");

  function title(el) {
    var clone = el.cloneNode(true);
    clone.querySelectorAll(".headerlink").forEach(function (a) { a.remove(); });
    return clone.textContent.replace(/\s+/g, " ").trim();
  }
  var skip = /^(references|comments)$/i;
  var heads = Array.prototype.slice.call(article.querySelectorAll("h2, h3"))
    .filter(function (h) { return !skip.test(title(h)); });
  var pageTitle = article.querySelector("h1") ? title(article.querySelector("h1")) : document.title;

  // Comments sit beside the answer as side notes, and load when the answer is opened.
  function addSideNotes(answer, term) {
    var summary = answer.querySelector("summary");
    var wrap = document.createElement("div");
    wrap.className = "answer-wrap";
    var main = document.createElement("div");
    main.className = "answer-main";
    Array.prototype.slice.call(answer.childNodes).forEach(function (n) {
      if (n !== summary) main.appendChild(n);
    });
    var notes = document.createElement("aside");
    notes.className = "answer-notes";
    notes.innerHTML = "<div class=\"answer-notes-title\">Comments on this answer</div><div class=\"answer-notes-body\"></div>";
    wrap.appendChild(main);
    wrap.appendChild(notes);
    answer.appendChild(wrap);
    function load() {
      if (!answer.open || answer.getAttribute("data-loaded")) return;
      answer.setAttribute("data-loaded", "1");
      var s = document.createElement("script");
      s.src = "https://utteranc.es/client.js";
      s.setAttribute("repo", repo);
      s.setAttribute("issue-term", term);
      s.setAttribute("label", "comment");
      s.setAttribute("theme", "github-light");
      s.setAttribute("crossorigin", "anonymous");
      s.async = true;
      notes.querySelector(".answer-notes-body").appendChild(s);
    }
    answer.addEventListener("toggle", load);
    load();
  }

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

    // Everything up to the next h1-h3 belongs to this question.
    var end = h.nextElementSibling, answers = [];
    while (end && !/^H[1-3]$/.test(end.tagName) && end.id !== "qthreads-config") {
      if (end.tagName === "DETAILS" && end.classList.contains("answer")) answers.push(end);
      end = end.nextElementSibling;
    }

    answers.forEach(function (a) {
      var who = title(a.querySelector("summary"));
      addSideNotes(a, qname + " · " + who);
    });

    var foot = document.createElement("p");
    foot.className = "answers-foot";
    foot.innerHTML = (answers.length ? "" : "No answers yet. ") +
      "<a href=\"" + editUrl + "\" target=\"_blank\" rel=\"noopener\">Add your answer</a>";
    if (answers.length) {
      answers[answers.length - 1].insertAdjacentElement("afterend", foot);
    } else {
      article.insertBefore(foot, end);
    }
  });
});
