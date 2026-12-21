import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

async function send(request) {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    request,
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

function render() {
  return send(new Request("http://localhost/", { headers: { accept: "text/html" } }));
}

test("worker only accepts GET and HEAD, so posts never reach React's action decoder", async () => {
  const form = new FormData();
  form.append("hello", "world");
  for (const request of [
    new Request("http://localhost/", { method: "POST", body: form }),
    new Request("http://localhost/", {
      method: "POST",
      headers: { "next-action": "0".repeat(40), "content-type": "text/plain;charset=UTF-8" },
      body: '["hello"]',
    }),
    new Request("http://localhost/", { method: "PUT", body: "x" }),
  ]) {
    const response = await send(request);
    assert.equal(response.status, 405, `${request.method} must be rejected`);
    assert.equal(response.headers.get("allow"), "GET, HEAD");
  }
  const head = await send(new Request("http://localhost/", { method: "HEAD", headers: { accept: "text/html" } }));
  assert.equal(head.status, 200);
});

test("pages carry security headers", async () => {
  const response = await render();
  assert.match(response.headers.get("content-security-policy") ?? "", /frame-ancestors 'none'/);
  assert.equal(response.headers.get("x-frame-options"), "DENY");
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  assert.equal(response.headers.get("referrer-policy"), "strict-origin-when-cross-origin");
  assert.match(response.headers.get("permissions-policy") ?? "", /camera=\(\)/);
});

test("server-renders Anmol's portfolio", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Anmol Kumar — Software Engineer<\/title>/i);
  assert.match(html, /I BUILD WHAT I(&#x27;|')M CURIOUS ABOUT/);
  assert.match(html, /<h1[^>]*>\s*<span class="hero-name">Anmol Kumar<\/span>/, "H1 must include the name");
  assert.doesNotMatch(html, /anmol-kumar-photo/, "the real photo must not be published");
  assert.match(html, /anmol-kumar-introduction\.jpg/);

  // Star projects lead, and the section is scroll-driven rather than arrow-driven.
  const order = ["docask", "meetspace", "publisher", "searchlight", "peerflow", "spidey-tracker"].map((id) =>
    html.indexOf(`id="${id}"`),
  );
  assert.ok(order.every((position) => position > 0), "every project card renders");
  assert.deepEqual([...order].sort((a, b) => a - b), order, "projects render in priority order");
  assert.doesNotMatch(html, /project-carousel-arrow/);
  assert.match(html, /class="projects-scroll"/);

  // Demo videos: poster-first, muted, loaded only on demand; spidey-tracker keeps its illustration.
  for (const id of ["docask", "meetspace", "publisher", "searchlight", "peerflow"]) {
    assert.match(html, new RegExp(`<video[^>]*src="/videos/${id}\\.mp4"`), `${id} has a demo video`);
    await access(new URL(`../public/videos/${id}.mp4`, import.meta.url));
    await access(new URL(`../public/videos/${id}-poster.jpg`, import.meta.url));
  }
  assert.equal((html.match(/<video /g) ?? []).length, 5);
  assert.match(html, /<video[^>]*muted/);
  assert.match(html, /<video[^>]*preload="none"/);
  assert.doesNotMatch(html, /localhost:3000/, "metadata must not point at localhost");
  assert.match(html, /portfolio\.anmolkumar562003\.workers\.dev\/og\.jpg/);
  assert.match(html, /application\/ld\+json/);
  assert.match(html, /Ask Anmol/);
  assert.match(html, /MeetSpace/);
  assert.match(html, /DocAsk/);
  assert.doesNotMatch(html, /codex-preview|Building your site|react-loading-skeleton/i);
});

test("removes all starter-preview surfaces", async () => {
  const [page, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(page, /Ask Anmol/);
  assert.match(page, /prefers-reduced-motion|botOpen/);
  assert.match(layout, /Anmol Kumar — Software Engineer/);
  assert.match(layout, /og\.jpg/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  await assert.rejects(access(new URL("../app/_sites-preview", import.meta.url)));
  await assert.rejects(access(new URL("../app/chatgpt-auth.ts", import.meta.url)));
  await assert.rejects(access(new URL("../examples", import.meta.url)));
  await assert.rejects(access(new URL("../db", import.meta.url)));
  await assert.rejects(access(new URL("../public/anmol-kumar-photo.jpg", import.meta.url)));
  await access(new URL("../public/og.jpg", import.meta.url));
  await access(new URL("../docs/PORTFOLIO_PRD.md", import.meta.url));
  await access(root);
});
