import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { test } from "node:test";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("all required routes have page modules", () => {
  for (const route of ["src/app/page.tsx", "src/app/about/page.tsx", "src/app/projects/page.tsx", "src/app/projects/[slug]/page.tsx", "src/app/practicum/page.tsx", "src/app/experience/page.tsx", "src/app/resume/page.tsx", "src/app/contact/page.tsx", "src/app/lab/page.tsx", "src/app/not-found.tsx"]) {
    assert.equal(existsSync(new URL(`../${route}`, import.meta.url)), true, `${route} is missing`);
  }
});

test("Vercel-native Next.js configuration excludes GitHub Pages settings", () => {
  const config = read("next.config.ts");
  for (const forbidden of ["output: \"export\"", "basePath", "assetPrefix", ".nojekyll"]) {
    assert.equal(config.includes(forbidden), false, `Found forbidden setting: ${forbidden}`);
  }
});

test("public profile and project content avoids placeholder controls", () => {
  const files = ["src/config/portfolio.ts", "src/content/projects.ts", "src/app/page.tsx", "src/app/contact/page.tsx"];
  const content = files.map(read).join("\n");
  assert.match(content, /Lester Yvan P\. Ramirez/);
  assert.match(content, /yvanmain28@gmail\.com/);
  assert.doesNotMatch(content, /href=["']#["']/);
  assert.doesNotMatch(content, /TODO|lorem ipsum/i);
});

test("sitemap, robots, and manifest are configured", () => {
  for (const file of ["src/app/sitemap.ts", "src/app/robots.ts", "public/manifest.webmanifest"]) {
    assert.equal(existsSync(new URL(`../${file}`, import.meta.url)), true, `${file} is missing`);
  }
});

test("every page builds its share metadata from the shared helper", () => {
  // Next.js drops the parent openGraph object when a page sets its own, so pages
  // that skip the helper lose their share image or show the homepage title.
  for (const page of ["about", "projects", "experience", "resume", "contact", "lab", "projects/[slug]"]) {
    assert.match(read(`src/app/${page}/page.tsx`), /pageMetadata\(/, `${page} does not use pageMetadata`);
  }
  assert.match(read("src/config/seo.ts"), /images: \[shareImage\]/);
});

test("case studies list constraints once", () => {
  const caseStudy = read("src/app/projects/[slug]/page.tsx");
  assert.equal(caseStudy.match(/project\.constraints\.map/g)?.length, 1);
});

test("the portrait is shown through the protected component", () => {
  for (const file of ["src/components/home-hero.tsx", "src/app/about/page.tsx"]) {
    const source = read(file);
    assert.match(source, /<ProtectedPortrait /, `${file} does not use ProtectedPortrait`);
    assert.doesNotMatch(source, /img-3863\.jpg/, `${file} still shows the old portrait`);
  }
  assert.match(read("src/app/globals.css"), /\.protected-portrait-shield \{ position: absolute; inset: 0; \}/);
});

test("the site keeps its motion and labels calm", () => {
  const css = read("src/app/globals.css");
  const feedback = read("src/components/feedback.tsx");
  const home = read("src/app/page.tsx");
  assert.doesNotMatch(css, /data-tilt|fx-spark|@keyframes boing|rotateX\(-16deg\)/);
  assert.doesNotMatch(feedback, /vibrate|fx-spark|setTilt/);
  assert.doesNotMatch(home, /\d\d \/ (Work|About|Skills|Experience|Contact)|home-monogram/);
});

test("no practicum report is served from public/", () => {
  assert.equal(existsSync(new URL("../public/documents/practicum-narrative-report.pdf", import.meta.url)), false);
});
