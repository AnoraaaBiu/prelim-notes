// Adds an "Answers and discussion" box under every question.
// Each box opens its own comment thread (one GitHub issue per question, via utterances).
document$.subscribe(function () {
  var config = document.getElementById("qthreads-config");
  var article = document.querySelector("article.md-content__inner");
  if (!config || !article) return;
  var repo = config.getAttribute("data-repo");

  function title(el) {
    var clone = el.cloneNode(true);
    clone.querySelectorAll(".headerlink").forEach(function (a) { a.remove(); });
    return clone.textContent.replace(/\s+/g, " ").trim();
  }
  var skip = /^(references|comments)$/i;
  var heads = Array.prototype.slice.call(article.querySelectorAll("h2, h3"))
    .filter(function (h) { return !skip.test(title(h)); });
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
    var term = [pageTitle, parent ? title(parent) : null, title(h)].filter(Boolean).join(" · ");

    // The box goes just before the next h2/h3 (or at the end of the page).
    var end = h.nextElementSibling;
    while (end && !/^H[1-3]$/.test(end.tagName) && end.id !== "qthreads-config") end = end.nextElementSibling;

    var box = document.createElement("details");
    box.className = "qthread";
    box.innerHTML =
      "<summary>Answers and discussion</summary>" +
      "<p class=\"qthread-help\">Post your own answer as a comment, or reply to someone else's by quoting it. " +
      "You need a GitHub account. Write math as <code>$...$</code>.</p>" +
      "<div class=\"qthread-body\"></div>";
    box.addEventListener("toggle", function () {
      if (!box.open || box.getAttribute("data-loaded")) return;
      box.setAttribute("data-loaded", "1");
      var s = document.createElement("script");
      s.src = "https://utteranc.es/client.js";
      s.setAttribute("repo", repo);
      s.setAttribute("issue-term", term);
      s.setAttribute("label", "comment");
      s.setAttribute("theme", "github-light");
      s.setAttribute("crossorigin", "anonymous");
      s.async = true;
      box.querySelector(".qthread-body").appendChild(s);
    });
    article.insertBefore(box, end);
  });
});
