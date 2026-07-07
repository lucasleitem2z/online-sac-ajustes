"use client";
import { jsxs, Fragment, jsx } from 'react/jsx-runtime';
import { useState, useEffect } from 'react';

// src/cdn-urls.ts
function getCdnBase() {
  const base = process.env.NEXT_PUBLIC_M2Z_CDN_BASE?.trim();
  return base?.replace(/\/$/, "") || void 0;
}
function getCdnVersion() {
  return process.env.NEXT_PUBLIC_M2Z_CDN_VERSION?.trim() || "latest";
}
function resolveCdnUrls(base = getCdnBase(), version = getCdnVersion()) {
  if (!base) return void 0;
  return {
    control: {
      js: `${base}/m2z-control/${version}/index.js`,
      css: `${base}/m2z-control/${version}/styles.css`
    },
    dashboard: {
      runtime: `${base}/m2z-dashboard/${version}/runtime.js`,
      app: `${base}/m2z-dashboard/${version}/app.js`,
      css: `${base}/m2z-dashboard/${version}/styles.css`
    }
  };
}
function isCdnEnabled() {
  return Boolean(getCdnBase());
}

// src/load-module.ts
var cache = /* @__PURE__ */ new Map();
function loadCdnModule(url) {
  const existing = cache.get(url);
  if (existing) return existing;
  const promise = import(
    /* webpackIgnore: true */
    url
  );
  cache.set(url, promise);
  return promise;
}
function M2ZStyles() {
  const urls = resolveCdnUrls();
  if (!urls) return null;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("link", { rel: "stylesheet", href: urls.control.css }),
    /* @__PURE__ */ jsx("link", { rel: "stylesheet", href: urls.dashboard.css })
  ] });
}
function M2ZProviderFromCdn({
  config,
  children,
  forceEdit,
  fallback = null
}) {
  const urls = resolveCdnUrls();
  const [Provider, setProvider] = useState(
    null
  );
  useEffect(() => {
    if (!urls) return;
    let cancelled = false;
    loadCdnModule(urls.dashboard.runtime).then((mod) => {
      if (!cancelled) setProvider(() => mod.M2ZProvider);
    });
    return () => {
      cancelled = true;
    };
  }, [urls?.dashboard.runtime]);
  if (!Provider) return fallback;
  return /* @__PURE__ */ jsx(Provider, { config, forceEdit, children });
}

export { M2ZProviderFromCdn, M2ZStyles, getCdnBase, getCdnVersion, isCdnEnabled, loadCdnModule, resolveCdnUrls };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map