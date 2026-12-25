# LogicBridge React

Open preview/index.html for a standalone snapshot of the site. Edit the files in src for ongoing development. The snapshot does not update automatically.

Use Node.js 22.12+ and npm. Run npm install, then npm run dev and open the URL printed by Vite. Run npm test to check page rendering and local image paths. Run npm run build to generate dist and npm run preview to check that build.

The five HTML entry points preserve the existing URLs and metadata. App.jsx renders the homepage. PageApp.jsx handles services, service details, careers and contact. shared.jsx contains the logo, navigation and response handling. Images are in public/assets.

Deploy the contents of dist. The hosting server needs to serve POST /api/contact and POST /api/careers on the same origin. The original folder did not include a backend. Do not rely on the standalone preview for form delivery.
