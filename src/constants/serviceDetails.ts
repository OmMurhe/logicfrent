interface ServiceDetail {
  image: string;
  intro: string;
  includes: string[];
  workflow: string[][];
  outcomes: string[];
}
export const serviceDetails: Record<string, ServiceDetail> = {
  "application-development": {
    image: "photos/detail-application-development.jpg",
    intro: "We build practical web applications, portals, dashboards and backend systems that support daily business operations and long-term growth.",
    includes: ["Business website and landing page development", "Admin dashboards and client portals", "API development and third-party integrations", "Database design and reporting workflows", "Responsive UI for desktop and mobile users"],
    workflow: [
      ["01", "Requirement discovery", "We understand users, business goals, core features, integrations and launch priorities."],
      ["02", "Architecture and UI planning", "We define screens, data flows, modules, permissions and the technical delivery plan."],
      ["03", "Development and reviews", "We build in stages with regular demos, feedback cycles and code-level quality checks."],
      ["04", "Launch and support", "We deploy, monitor, fix issues and support improvements after release."],
    ],
    outcomes: ["Faster internal operations", "Better customer experience", "Cleaner data management", "Scalable foundation for future features"],
  },
  "testing-qa": {
    image: "photos/detail-testing-qa.jpg",
    intro: "Our QA service helps businesses release stable software through structured test planning, manual validation, regression checks and release readiness reviews.",
    includes: ["Functional and UI testing", "Regression testing before releases", "Bug reporting with clear reproduction steps", "Cross-browser and responsive checks", "Release acceptance support"],
    workflow: [
      ["01", "Test planning", "We review the product flow and prepare priority test scenarios."],
      ["02", "Execution", "We test core modules, edge cases, forms, user journeys and integrations."],
      ["03", "Defect tracking", "We report issues clearly with severity, screenshots and reproduction steps."],
      ["04", "Release validation", "We retest fixes and confirm readiness before go-live."],
    ],
    outcomes: ["Fewer production issues", "Better user confidence", "Clear release quality", "Improved product stability"],
  },
  "project-management": {
    image: "photos/detail-project-management.jpg",
    intro: "We provide structured project coordination so clients, developers and stakeholders stay aligned from kickoff to delivery.",
    includes: ["Scope and milestone planning", "Sprint coordination and task tracking", "Risk and dependency management", "Client communication and status reporting", "Delivery documentation"],
    workflow: [
      ["01", "Project setup", "We define scope, roles, milestones, communication channels and success criteria."],
      ["02", "Execution tracking", "We track tasks, blockers, priorities and delivery progress."],
      ["03", "Stakeholder updates", "We keep clients informed through practical reports and review calls."],
      ["04", "Closure and handover", "We support launch, documentation, feedback and next-phase planning."],
    ],
    outcomes: ["Clear timelines", "Reduced confusion", "Better team coordination", "Predictable delivery"],
  },
  "bigdata-analytics": {
    image: "photos/detail-bigdata-analytics.jpg",
    intro: "We help teams convert business data into dashboards, reports and insights that support faster and better decisions.",
    includes: ["Data collection and cleanup planning", "Dashboard and report development", "Operational KPI tracking", "Analytics workflow setup", "Data visualization for management reviews"],
    workflow: [
      ["01", "Data understanding", "We identify available data sources, business questions and reporting goals."],
      ["02", "Model and dashboard design", "We define useful metrics, filters, charts and role-based views."],
      ["03", "Build and validate", "We create reports and verify accuracy with stakeholders."],
      ["04", "Improve insights", "We refine dashboards as business needs change."],
    ],
    outcomes: ["Better visibility", "Faster reporting", "Data-backed decisions", "Improved operational control"],
  },
  "digital-marketing": {
    image: "photos/detail-digital-marketing.jpg",
    intro: "Our digital marketing support connects website, SEO, content and campaign activity with practical lead-generation goals.",
    includes: ["SEO-ready website content support", "Campaign landing pages", "Lead enquiry flow setup", "Content and social media planning", "Performance tracking basics"],
    workflow: [
      ["01", "Audience and goal mapping", "We understand your customers, services, geography and lead-generation goals."],
      ["02", "Campaign planning", "We define channels, page content, calls to action and measurement points."],
      ["03", "Execution", "We support content, landing pages, forms and campaign assets."],
      ["04", "Measure and improve", "We review performance and refine the message, page or funnel."],
    ],
    outcomes: ["Better online presence", "More qualified enquiries", "Improved campaign clarity", "Measurable growth activity"],
  },
  "it-staffing": {
    image: "photos/detail-it-staffing.jpg",
    intro: "We support businesses with technology resources for development, QA, analytics, project coordination and digital operations.",
    includes: ["Requirement-based resource support", "Developer, QA and analyst profiles", "Project coordinator support", "Short-term and long-term engagement options", "Team extension for delivery workloads"],
    workflow: [
      ["01", "Role requirement", "We understand skills, experience, location, duration and project expectations."],
      ["02", "Profile screening", "We shortlist suitable technology resources based on the role requirement."],
      ["03", "Client discussion", "We coordinate interviews, availability and engagement details."],
      ["04", "Onboarding support", "We help the resource understand scope, reporting and delivery expectations."],
    ],
    outcomes: ["Faster team scaling", "Flexible resource support", "Reduced hiring effort", "Better delivery capacity"],
  },
  "cyber-security": {
    image: "photos/detail-cyber-security.jpg",
    intro: "We help improve the safety of applications and workflows through practical security reviews, access checks and safer delivery habits.",
    includes: ["Basic application security review", "Access and permission checks", "Vulnerability and configuration review", "Secure deployment recommendations", "Security awareness for delivery teams"],
    workflow: [
      ["01", "Risk review", "We understand the application, users, data sensitivity and current controls."],
      ["02", "Security checks", "We review access, configuration, common vulnerabilities and data handling."],
      ["03", "Report and recommendations", "We share practical findings, priorities and improvement actions."],
      ["04", "Fix support", "We help implement safer practices and validate important fixes."],
    ],
    outcomes: ["Lower security risk", "Better access control", "Improved user trust", "Safer release practices"],
  },
  "mobile-app": {
    image: "photos/detail-mobile-app.jpg",
    intro: "We design and build mobile app experiences for customers, field teams and internal operations with usable flows and maintainable delivery.",
    includes: ["Android and iOS app planning", "Mobile UI/UX flows", "API-connected app features", "User authentication and profiles", "Testing and release support"],
    workflow: [
      ["01", "App flow discovery", "We map users, screens, actions, notifications and offline/online needs."],
      ["02", "Design and prototype", "We create usable mobile journeys and validate the feature structure."],
      ["03", "Development", "We build app screens, integrate APIs and test key flows."],
      ["04", "Release support", "We support testing, fixes, deployment preparation and future improvements."],
    ],
    outcomes: ["Better mobile access", "Stronger customer engagement", "Improved field productivity", "A scalable app foundation"],
  },
};