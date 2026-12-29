import { createServer } from "vite";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { existsSync } from "node:fs";
import assert from "node:assert/strict";

const server = await createServer({
  optimizeDeps: { noDiscovery: true },
  server: {
    middlewareMode: true,
    hmr: false,
  },
});

try {
  const { default: AppRoutes } =
    await server.ssrLoadModule("/src/routes/AppRoutes.tsx");

  function render(path) {
    const markup = renderToStaticMarkup(
      createElement(
        MemoryRouter,
        { initialEntries: [path] },
        createElement(AppRoutes)
      )
    );

    assert.match(markup, /<main\b[^>]*>/);

    for (const [, assetPath] of markup.matchAll(
      /src="\/?(assets\/[^"]+)"/g
    )) {
      assert.ok(
        existsSync("public/" + assetPath),
        `Missing asset: ${assetPath}`
      );
    }

    console.log(path, "OK");

    return markup;
  }

  render("/");
  render("/products/logichrms");
  render("/careers");
  render("/contact");

  const servicesMarkup = render("/services");

  const serviceLinks = new Set(
    [...servicesMarkup.matchAll(
      /href="(\/services\/[\w-]+)"/g
    )].map((match) => match[1])
  );

  assert.ok(
    serviceLinks.size >= 8,
    "Expected at least 8 service links"
  );

  for (const path of serviceLinks) {
    render(path);
  }

  const notFoundMarkup = render("/this-page-does-not-exist");
  assert.match(notFoundMarkup, /404/);

  console.log("\nAll smoke tests passed.");
} finally {
  await server.close();
}