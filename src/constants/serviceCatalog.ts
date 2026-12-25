export const services = [
  ["01", "Application Development", "Business websites, portals, dashboards, APIs and custom software built for stability, usability and scale.", "We create platforms for lead management, operations, client portals, dashboards and internal workflows with responsive UI, integrations and support-ready code.", "photos/web-development.jpg"],
  ["02", "Testing & QA", "Functional testing, regression validation, release checks and quality processes that protect production systems.", "Our QA approach covers test scenarios, bug reporting, usability checks, regression cycles and release readiness so your users receive a stable product.", "photos/digital-workspace.jpg"],
  ["03", "Project Management", "Planning, task tracking, sprint coordination, reporting and stakeholder communication for smooth delivery.", "We organize milestones, priorities, risks and communication so teams know what is happening, what is next and where decisions are needed.", "photos/strategy-meeting.jpg"],
  ["04", "BigData Analytics", "Dashboards, reports, data pipelines and analytics views that help teams make better operational decisions.", "We consolidate useful data into reports and dashboards for performance tracking, customer trends, operational visibility and management decisions.", "photos/data-analytics.jpg"],
  ["05", "Digital Marketing", "SEO, content support, campaign planning and digital growth workflows connected to business outcomes.", "We support search visibility, content planning, campaign pages, lead funnels and measurement setup so digital marketing connects with real business goals.", "photos/ui-ux-design.jpg"],
  ["06", "IT Staffing", "Resource support for development, testing, analytics, project coordination and digital operations.", "We help businesses access skilled technology resources for short-term tasks, project delivery support and growing operational needs.", "photos/team-engineering.jpg"],
  ["07", "Cyber Security", "Security reviews, access controls, vulnerability checks and safer application delivery practices.", "We review common risks around access, data handling, application configuration and deployment practices to improve your security posture.", "photos/cyber-security.jpg"],
  ["08", "Mobile App", "Customer and internal mobile app experiences for Android and iOS with usable, maintainable flows.", "We design and build mobile app flows for customer engagement, staff productivity, reporting, bookings, tracking and digital service delivery.", "photos/mobile-app.jpg"],
];
const serviceSlugs = {
  "Application Development": "application-development",
  "Testing & QA": "testing-qa",
  "Project Management": "project-management",
  "BigData Analytics": "bigdata-analytics",
  "Digital Marketing": "digital-marketing",
  "IT Staffing": "it-staffing",
  "Cyber Security": "cyber-security",
  "Mobile App": "mobile-app",
};

export const getServiceSlug = (title: string): string =>
  serviceSlugs[title as keyof typeof serviceSlugs] ||
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export const getServiceUrl = (title: string): string =>
  `/services/${getServiceSlug(title)}`;