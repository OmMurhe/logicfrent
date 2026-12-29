import { serviceDetails } from "./serviceDetails";
import { services } from "./services";

export interface SeoMeta {
  title: string;
  description: string;
  noIndex?: boolean;
}

const staticPages: Record<string, SeoMeta> = {
  "/": {
    title: "Software, Data & Digital Growth",
    description:
      "Logicbridge Private Limited builds application, data, QA, cybersecurity, digital marketing and project delivery solutions for growing businesses.",
  },
  "/services": {
    title: "Our Services",
    description:
      "Explore application development, testing and QA, project management, big data analytics, digital marketing, IT staffing, cyber security and mobile app services.",
  },
  "/products": {
    title: "LogicHRMS — Workforce Management Product",
    description:
      "Simplify HR and empower your workforce with LogicHRMS: employee records, attendance, shifts, leave, payroll workflows and multi-location operations.",
  },
  "/products/logichrms": {
    title: "LogicHRMS — People, Attendance, Payroll & HR",
    description:
      "LogicHRMS by Logicbridge Private Limited unifies employee records, biometric & geofenced attendance, shifts, leave approvals and payroll workflows.",
  },
  "/contact": {
    title: "Contact Us",
    description:
      "Contact Logicbridge Private Limited to discuss a new project, existing system support, staffing or partnership opportunities.",
  },
  "/careers": {
    title: "Careers",
    description:
      "Explore open focus areas at Logicbridge Private Limited and submit your resume for current and upcoming technology roles.",
  },
};

const servicePages: Record<string, SeoMeta> = Object.fromEntries(
  services.map((service) => {
    const detail = serviceDetails[service.slug];

    return [
      `/services/${service.slug}`,
      {
        title: service.title,
        description: detail
          ? detail.intro.slice(0, 155)
          : `Learn about ${service.title} services from Logicbridge Private Limited.`,
      },
    ];
  })
);

export function getSeoMeta(pathname: string): SeoMeta {
  if (pathname.startsWith("/admin/")) {
    return {
      title: "Admin Portal",
      description: "Logicbridge administration portal.",
      noIndex: true,
    };
  }

  return (
    staticPages[pathname] ??
    servicePages[pathname] ?? {
      title: "Page Not Found",
      description:
        "The requested page could not be found on the Logicbridge Private Limited website.",
      noIndex: true,
    }
  );
}
