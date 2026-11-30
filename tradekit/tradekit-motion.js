(function (window, document) {
    "use strict";

    if (window.TKMotion) { return; }

    var reduce = window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce || !("IntersectionObserver" in window)) {
        window.TKMotion = { enabled: false, refresh: function () {} };
        return;
    }

    var root = document.documentElement;
    var STEP = 0.08;
    var MAX_DELAY = 0.4;

    var TYPES = {
        "fx-fade-up": "up",
        "fx-fade-down": "down",
        "fx-fade-left": "left",
        "fx-fade-right": "right",
        "fx-fade": "fade",
        "fx-scale-in": "scale",
        "fx-scale": "scale",
        "fx-soft-reveal": "soft",
        "fx-image-reveal": "scale"
    };

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) { return; }
            observer.unobserve(entry.target);
            show(entry.target);
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

    function show(el) {
        el.classList.add("is-in");

        var finished = false;

        function clean() {
            if (finished) { return; }
            finished = true;
            el.removeEventListener("transitionend", onEnd);
            el.removeAttribute("data-tk-reveal");
            el.classList.remove("is-in");
            el.style.removeProperty("--tk-reveal-delay");
        }

        function onEnd(event) {
            if (event.target === el && event.propertyName === "opacity") { clean(); }
        }

        el.addEventListener("transitionend", onEnd);

        var delay = parseFloat(el.style.getPropertyValue("--tk-reveal-delay")) || 0;
        window.setTimeout(clean, (delay + 1.4) * 1000);
    }

    function typeFor(el) {
        var list = el.classList;
        for (var key in TYPES) {
            if (TYPES.hasOwnProperty(key) && list.contains(key)) { return TYPES[key]; }
        }
        return "up";
    }

    function wowDelay(el) {
        var value = parseFloat(el.getAttribute("data-wow-delay"));
        return isNaN(value) ? 0 : value;
    }

    function mark(el, type, delay) {
        if (el.hasAttribute("data-tk-reveal") || el.closest("[data-tk-reveal-off]")) { return; }
        el.setAttribute("data-tk-reveal", type);
        el.style.setProperty("--tk-reveal-delay", Math.min(delay, MAX_DELAY + 0.4).toFixed(2) + "s");
        observer.observe(el);
    }

    function isContent(el) {
        if (el.nodeType !== 1) { return false; }
        var tag = el.tagName;
        if (tag === "SCRIPT" || tag === "STYLE" || tag === "LINK") { return false; }
        if (el.getAttribute("aria-hidden") === "true") { return false; }
        var position = window.getComputedStyle(el).position;
        return position !== "absolute" && position !== "fixed";
    }

    function inChrome(el) {
        return !!el.closest("header, footer, [data-tk-reveal-off]");
    }

    function handleSection(section) {
        if (inChrome(section)) { return; }

        var hero = /hero/.test(section.className);
        var children = Array.prototype.filter.call(section.children, isContent);

        children.forEach(function (child, index) {
            var wows = child.matches(".wow") ? [child] : child.querySelectorAll(".wow");

            if (wows.length) {
                Array.prototype.forEach.call(wows, function (el) {
                    mark(el, hero ? "fade" : typeFor(el), hero ? 0.05 : wowDelay(el));
                });
                return;
            }

            mark(child, hero ? "fade" : "up", hero ? 0.05 + index * STEP : Math.min(index * STEP, MAX_DELAY));
        });
    }

    function handleLoose() {
        Array.prototype.forEach.call(document.querySelectorAll(".wow"), function (el) {
            if (inChrome(el)) { return; }
            var hero = !!el.closest('[class*="hero"]');
            mark(el, hero ? "fade" : typeFor(el), hero ? 0.05 : wowDelay(el));
        });

        Array.prototype.forEach.call(document.querySelectorAll("[data-tk-stagger]"), function (box) {
            var type = box.getAttribute("data-tk-stagger") || "up";
            Array.prototype.forEach.call(box.children, function (child, index) {
                if (isContent(child)) { mark(child, type, Math.min(index * STEP, MAX_DELAY)); }
            });
        });

        Array.prototype.forEach.call(document.querySelectorAll("[data-tk-reveal]:not(.is-in)"), function (el) {
            var delay = parseFloat(el.getAttribute("data-tk-delay"));
            if (!isNaN(delay)) { el.style.setProperty("--tk-reveal-delay", delay + "s"); }
            observer.observe(el);
        });
    }

    function run() {
        Array.prototype.forEach.call(document.querySelectorAll("section"), handleSection);
        handleLoose();
        root.classList.add("tk-motion");
        void root.offsetHeight;
    }

    var timer = null;

    function refresh() {
        window.clearTimeout(timer);
        timer = window.setTimeout(run, 60);
    }

    window.TKMotion = { enabled: true, refresh: refresh };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", run, { once: true });
    } else {
        run();
    }

    document.addEventListener("tk:route-changed", refresh);
})(window, document);
