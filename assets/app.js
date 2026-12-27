/* 陪了个诊 · 公开信息站：轻量交互（无依赖、无构建）
   1) 复制引用（自动附带当前页面 URL，绑定域名后无需改动）
   2) 目录滚动高亮
   3) 打印前展开 FAQ
*/
(function () {
  "use strict";

  /* ---------- 1. 复制按钮 ---------- */
  function fallbackCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-9999px";
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () {
        if (fallbackCopy(text)) return;
        throw new Error("copy failed");
      });
    }
    if (fallbackCopy(text)) return Promise.resolve();
    return Promise.reject(new Error("copy failed"));
  }

  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    var timer = null;
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy") || "";
      if (btn.getAttribute("data-copy-url") !== "none") {
        var pageUrl = window.location.href.split("#")[0];
        if (pageUrl && pageUrl.indexOf("http") === 0) {
          text += "\n链接：" + pageUrl;
        }
      }
      var label = btn.querySelector(".copy-label");
      var original = label ? label.textContent : "";
      copyText(text)
        .then(function () {
          btn.classList.remove("is-error");
          btn.classList.add("is-copied");
          if (label) label.textContent = "已复制";
        })
        .catch(function () {
          btn.classList.remove("is-copied");
          btn.classList.add("is-error");
          if (label) label.textContent = "请手动复制";
        })
        .then(function () {
          if (timer) window.clearTimeout(timer);
          timer = window.setTimeout(function () {
            btn.classList.remove("is-copied", "is-error");
            if (label) label.textContent = original;
          }, 2200);
        });
    });
  });

  /* ---------- 2. 目录滚动高亮 ---------- */
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll(".toc a[href^='#']"));
  if (tocLinks.length) {
    var pairs = tocLinks
      .map(function (link) {
        var id = decodeURIComponent(link.hash.slice(1));
        var el = document.getElementById(id);
        return el ? { link: link, el: el, id: id } : null;
      })
      .filter(Boolean);

    if (pairs.length) {
      var ticking = false;
      var setActive = function (id) {
        pairs.forEach(function (pair) {
          var on = pair.id === id;
          pair.link.classList.toggle("is-active", on);
          if (on) pair.link.setAttribute("aria-current", "location");
          else pair.link.removeAttribute("aria-current");
        });
      };
      var update = function () {
        ticking = false;
        var threshold = 150;
        var current = pairs[0].id;
        pairs.forEach(function (pair) {
          if (pair.el.getBoundingClientRect().top <= threshold) current = pair.id;
        });
        var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
        if (atBottom) current = pairs[pairs.length - 1].id;
        setActive(current);
      };
      window.addEventListener(
        "scroll",
        function () {
          if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(update);
          }
        },
        { passive: true }
      );
      window.addEventListener("resize", update);
      update();
    }
  }

  /* ---------- 3. 打印前展开 FAQ ---------- */
  window.addEventListener("beforeprint", function () {
    document.querySelectorAll("details").forEach(function (d) {
      d.open = true;
    });
  });
})();
