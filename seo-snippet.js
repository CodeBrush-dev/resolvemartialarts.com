// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.resolvemartialarts.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.resolvemartialarts.com/","title_tag":"Brazilian Jiu-Jitsu Chelmsford | Resolve Martial Arts","meta_description":"Resolve Martial Arts in North Chelmsford offers Brazilian Jiu-Jitsu, self-defense classes, youth and adult BJJ, fitness and personal growth. Start a one-week free trial today."},{"page_url":"https://www.resolvemartialarts.com/book-online","title_tag":"Free Trial Martial Arts Chelmsford | Resolve Martial Arts","meta_description":"Book online to start a one-week free trial at Resolve Martial Arts. Try Brazilian Jiu-Jitsu Chelmsford, Iaido classes and youth programs. Reserve your spot now."},{"page_url":"https://www.resolvemartialarts.com/martial-arts-training","title_tag":"Martial Arts Training Chelmsford | Resolve Martial Arts","meta_description":"High-level martial arts training in Chelmsford: Brazilian Jiu-Jitsu, self-defense classes, fitness martial arts and classes for ages 4+. Begin with a free trial."},{"page_url":"https://www.resolvemartialarts.com/iaido-classes","title_tag":"Iaido Classes Chelmsford | Resolve Martial Arts","meta_description":"Iaido classes in Chelmsford teaching sword-drawing kata for focus, confidence and discipline. Cross-train with BJJ and other martial arts. Free trial available."},{"page_url":"https://www.resolvemartialarts.com/services-1","title_tag":"Youth Martial Arts Chelmsford | Resolve Martial Arts","meta_description":"Youth martial arts in Chelmsford: Youth BJJ, teen classes and youth striking to build confidence, coordination and self-defense. Ages 4+. Try a free week."},{"page_url":"https://www.resolvemartialarts.com/brazilian-jiu-jitsu","title_tag":"Jiu-Jitsu Classes Chelmsford | Resolve Martial Arts","meta_description":"Jiu-Jitsu classes in Chelmsford for adults, women and youth. Learn self-defense, competition skills, fitness and personal growth. Start a free one-week trial."},{"page_url":"https://www.resolvemartialarts.com/iaido","title_tag":"Iaido Classes Chelmsford | Resolve Martial Arts","meta_description":"Iaido classes in Chelmsford focusing on kata, awareness and discipline. Complement your BJJ training with traditional sword arts. Free trial offered."},{"page_url":"https://www.resolvemartialarts.com/schedule-1","title_tag":"Fitness Martial Arts Chelmsford | Resolve Martial Arts","meta_description":"See class schedule for Brazilian Jiu-Jitsu, Iaido and youth programs in North Chelmsford. Fitness martial arts and self-defense classes available. Book a free trial."},{"page_url":"https://www.resolvemartialarts.com/aboutresolve","title_tag":"Personal Growth Martial Arts Chelmsford | Resolve Martial Arts","meta_description":"Meet Resolve Martial Arts instructors and learn how martial arts training fosters personal growth, confidence and self-defense in Chelmsford. Sign up for a free trial."}],"keywords":["brazilian jiu jitsu chelmsford","martial arts training chelmsford","self defense classes chelmsford","youth martial arts chelmsford","jiu jitsu classes chelmsford","fitness martial arts chelmsford","adult bjj chelmsford","iaido classes chelmsford","personal growth martial arts chelmsford","free trial martial arts chelmsford"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  "name": "Resolve Martial Arts",
  "url": "https://www.resolvemartialarts.com/",
  "description": "Resolve Martial Arts provides Brazilian Jiu-jitsu, Iaido, and Bushikan Aikido training focused on personal growth, self-defense, fitness and confidence. Classes are available for students ages 4 and up and a one week free trial is offered.",
  "image": "https://static.wixstatic.com/media/19e75f_0b9a730ba77741e1b7f6473b73312ad5~mv2_d_1657_1657_s_2.png",
  "telephone": "(603) 801-1792",
  "email": "gerry@resolvemartialarts.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "73 Princeton Street, Unit 11",
    "addressLocality": "N. Chelmsford",
    "addressRegion": "MA",
    "postalCode": "01863",
    "addressCountry": "US"
  },
  "areaServed": {
    "@type": "Place",
    "name": "North Chelmsford, Chelmsford, MA, USA"
  },
  "service": [
    {
      "@type": "Service",
      "name": "Brazilian Jiu-Jitsu",
      "description": "Brazilian Jiu-jitsu training emphasizing grappling, ground fighting, self-defense, sport competition and character development.",
      "url": "https://www.resolvemartialarts.com/brazilian-jiu-jitsu"
    },
    {
      "@type": "Service",
      "name": "Iaido",
      "description": "Iaido classes focusing on the drawing, cutting and sheathing of the Japanese sword and practice of solo kata.",
      "url": "https://www.resolvemartialarts.com/iaido"
    },
    {
      "@type": "Service",
      "name": "Bushikan Aikido",
      "description": "Bushikan Aikido: a derivation of traditional Aikido focused on the martial aspects of the art and modernized technique."
    },
    {
      "@type": "Service",
      "name": "Youth Programs (BJJ & Striking)",
      "description": "Youth programs including BJJ classes for ages 4-7, 7-15, teen classes and youth striking to build coordination, self-defense and confidence.",
      "url": "https://www.resolvemartialarts.com/services-1"
    },
    {
      "@type": "Service",
      "name": "Intro Class (One-time)",
      "description": "Introductory class offered for new students. One week free trial available.",
      "url": "https://www.resolvemartialarts.com/book-online"
    },
    {
      "@type": "Service",
      "name": "Private Sessions",
      "description": "One-on-one private instruction.",
      "url": "https://www.resolvemartialarts.com/book-online",
      "offers": {
        "@type": "Offer",
        "price": "30.00",
        "priceCurrency": "USD",
        "priceSpecification": {
          "@type": "UnitPriceSpecification",
          "price": "30.00",
          "priceCurrency": "USD",
          "unitText": "per 1 hour",
          "description": "Private session starting price"
        },
        "availability": "https://schema.org/InStock"
      }
    }
  ],
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "contactType": "customer service",
      "telephone": "(603) 801-1792",
      "email": "gerry@resolvemartialarts.com"
    }
  ]
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
