export interface HrmsFeatureItem {
  number: string;
  title: string;
  description: string;
}

export interface HrmsModule {
  id: string;
  tabLabel: string;
  eyebrow: string;
  headline: string;
  summary: string;
  image: string;
  calloutTitle: string;
  calloutText: string;
  features: HrmsFeatureItem[];
  workspaceStats: { label: string; value: string; note: string }[];
  bars: number[];
}

export const logicHrmsInfo = {
  name: "LogicHRMS",
  tagline: "People • Attendance • Payroll • HR",
  websiteUrl: "https://logichrms.com",
  websiteDisplay: "logichrms.com",
  ownerLine: "A product of Logicbridge Private Limited",
  heroHeadline: "Simplify HR. Empower your workforce.",
  heroSummary:
    "One connected platform for employee records, attendance, shifts, leave and payroll workflows.",
  locationNote: "Chhatrapati Sambhajinagar, Maharashtra, India.",
  disclaimer:
    "Illustrative UI preview and imagery. Product scope, device compatibility and commercial commitments are confirmed during the demo and proposal.",
};

export const platformHighlights: HrmsFeatureItem[] = [
  {
    number: "01",
    title: "Employee management",
    description:
      "Maintain employee profiles, organization records and supporting documents.",
  },
  {
    number: "02",
    title: "Attendance & shifts",
    description:
      "Review punches, working hours, schedules and attendance exceptions.",
  },
  {
    number: "03",
    title: "Leave & approvals",
    description:
      "Coordinate employee requests and manager review workflows.",
  },
  {
    number: "04",
    title: "Payroll & payslips",
    description:
      "Connect attendance inputs with configured salary administration.",
  },
  {
    number: "05",
    title: "Employee self-service",
    description:
      "Give employees access to relevant records and requests.",
  },
  {
    number: "06",
    title: "Multi-location operations",
    description:
      "Manage workplace policies across branches and teams.",
  },
];

export const hrmsModules: HrmsModule[] = [
  {
    id: "people",
    tabLabel: "People",
    eyebrow: "02 / PEOPLE",
    headline: "Manage the employee lifecycle",
    summary:
      "Reduce scattered records and simplify routine employee administration from onboarding onward.",
    image: "photos/team-engineering.jpg",
    calloutTitle: "A consistent employee record",
    calloutText:
      "Organize people data for HR, managers and employees without relying on disconnected spreadsheets.",
    features: [
      {
        number: "01",
        title: "Employee profiles",
        description:
          "Maintain employee details, designations, departments and reporting relationships.",
      },
      {
        number: "02",
        title: "Bulk onboarding",
        description:
          "Review spreadsheet-based employee imports and reduce repetitive data entry.",
      },
      {
        number: "03",
        title: "Document management",
        description:
          "Organize employee documents and salary slips in a central workspace.",
      },
      {
        number: "04",
        title: "Organization structure",
        description:
          "Configure departments, roles and reporting relationships to suit your business.",
      },
      {
        number: "05",
        title: "Employee access",
        description:
          "Enable employees to review relevant attendance, documents and requests.",
      },
      {
        number: "06",
        title: "HR administration",
        description:
          "Maintain employee records and review changes through authorized workflows.",
      },
    ],
    workspaceStats: [
      { label: "People", value: "Profiles", note: "Departments & roles" },
      { label: "Docs", value: "Central", note: "Records & salary slips" },
      { label: "Import", value: "Bulk", note: "Spreadsheet onboarding" },
    ],
    bars: [58, 72, 64, 88, 76, 92, 68, 84, 79, 95],
  },
  {
    id: "attendance",
    tabLabel: "Attendance",
    eyebrow: "03 / ATTENDANCE",
    headline: "Attendance that fits real workplaces",
    summary:
      "Support different work arrangements with configurable attendance rules and clear exception review.",
    image: "photos/digital-workspace.jpg",
    calloutTitle: "Capture → Review → Approve",
    calloutText:
      "Device compatibility, connectivity and location policies are confirmed during implementation.",
    features: [
      {
        number: "01",
        title: "Daily attendance",
        description:
          "Review check-in, check-out, working hours and attendance status.",
      },
      {
        number: "02",
        title: "Biometric connectivity",
        description:
          "Synchronize punches from compatible eSSL devices, subject to device validation.",
      },
      {
        number: "03",
        title: "Geofencing",
        description:
          "Configure workplace boundaries for location-based attendance policies.",
      },
      {
        number: "04",
        title: "Wi-Fi & IP policies",
        description:
          "Use configured network rules to support office attendance verification.",
      },
      {
        number: "05",
        title: "Attendance corrections",
        description:
          "Review eligible attendance regularization requests and approvals.",
      },
      {
        number: "06",
        title: "Missed punches",
        description:
          "Identify incomplete punch records for review according to configured rules.",
      },
    ],
    workspaceStats: [
      { label: "Capture", value: "Biometric", note: "Compatible eSSL sync" },
      { label: "Location", value: "Geofence", note: "Wi-Fi & IP policies" },
      { label: "Review", value: "Exceptions", note: "Missed punch queue" },
    ],
    bars: [48, 82, 62, 92, 54, 86, 46, 94, 76, 84],
  },
  {
    id: "shifts",
    tabLabel: "Shifts",
    eyebrow: "04 / SCHEDULING",
    headline: "Make every shift visible",
    summary:
      "Coordinate working schedules and review attendance in the context of the employee's assigned shift.",
    image: "photos/strategy-meeting.jpg",
    calloutTitle: "Designed for operational clarity",
    calloutText:
      "Confirm shift rules, overnight schedules and exception policies against your actual requirements.",
    features: [
      {
        number: "01",
        title: "Shift configuration",
        description:
          "Define scheduled start and end times for different working patterns.",
      },
      {
        number: "02",
        title: "Employee assignments",
        description:
          "Assign shifts to employees and review the active schedule for a date.",
      },
      {
        number: "03",
        title: "Late arrival review",
        description:
          "Evaluate late arrivals against the applicable attendance shift.",
      },
      {
        number: "04",
        title: "Attendance calendar",
        description:
          "Give employees and HR a date-based view of attendance records.",
      },
      {
        number: "05",
        title: "Manager visibility",
        description:
          "Review subordinate attendance and exceptions from a consolidated view.",
      },
      {
        number: "06",
        title: "Manual adjustments",
        description:
          "Discuss authorized past-attendance and manual punch correction workflows.",
      },
    ],
    workspaceStats: [
      { label: "Shifts", value: "Flexible", note: "Day & custom patterns" },
      { label: "Calendar", value: "Date View", note: "HR & employee visibility" },
      { label: "Punctuality", value: "Late Rules", note: "Shift-aware checks" },
    ],
    bars: [70, 62, 85, 78, 66, 90, 72, 60, 88, 76],
  },
  {
    id: "leave",
    tabLabel: "Leave",
    eyebrow: "05 / LEAVE",
    headline: "Simplify requests and approvals",
    summary:
      "Create a more organized experience for employees and the people responsible for reviewing requests.",
    image: "photos/ui-ux-design.jpg",
    calloutTitle: "Less back-and-forth",
    calloutText:
      "Approval workflows and policy options are confirmed against your organization's requirements.",
    features: [
      {
        number: "01",
        title: "Leave requests",
        description:
          "Enable employees to submit leave requests through a structured workflow.",
      },
      {
        number: "02",
        title: "Manager review",
        description:
          "Route requests to the appropriate reviewer according to configured responsibilities.",
      },
      {
        number: "03",
        title: "Attendance regularization",
        description:
          "Support eligible requests for correcting attendance records.",
      },
      {
        number: "04",
        title: "Employee visibility",
        description:
          "Help employees review their own attendance and relevant request information.",
      },
      {
        number: "05",
        title: "HR coordination",
        description:
          "Bring request review and employee records into a connected process.",
      },
      {
        number: "06",
        title: "Policy alignment",
        description:
          "Review leave types, eligibility and approval requirements during setup.",
      },
    ],
    workspaceStats: [
      { label: "Requests", value: "Structured", note: "Self-service portal" },
      { label: "Approvals", value: "Routed", note: "Manager & HR review" },
      { label: "Policy", value: "Aligned", note: "Custom leave types" },
    ],
    bars: [42, 60, 50, 74, 48, 66, 54, 80, 62, 70],
  },
  {
    id: "payroll",
    tabLabel: "Payroll",
    eyebrow: "06 / PAYROLL",
    headline: "Connect time and salary workflows",
    summary:
      "Bring attendance and salary administration together while retaining review of payroll rules and inputs.",
    image: "photos/data-analytics.jpg",
    calloutTitle: "Country-specific payroll",
    calloutText:
      "Local tax, statutory deductions and labour compliance must be validated before deployment.",
    features: [
      {
        number: "01",
        title: "Salary configuration",
        description:
          "Review salary components and deductions according to the agreed payroll scope.",
      },
      {
        number: "02",
        title: "Attendance inputs",
        description:
          "Use reviewed attendance information as an input to salary processing.",
      },
      {
        number: "03",
        title: "Payslip generation",
        description:
          "Generate and organize employee payslips for the applicable pay period.",
      },
      {
        number: "04",
        title: "Employee payslip access",
        description:
          "Provide employees access to relevant salary slip documents.",
      },
      {
        number: "05",
        title: "Hourly workforce",
        description:
          "Discuss hourly teaching and part-time payroll requirements during the demo.",
      },
      {
        number: "06",
        title: "Payroll validation",
        description:
          "Review calculation rules, statutory requirements and sample outputs before go-live.",
      },
    ],
    workspaceStats: [
      { label: "Inputs", value: "Synced", note: "Reviewed attendance" },
      { label: "Slips", value: "Payslips", note: "Employee self-access" },
      { label: "Billing", value: "Flexible", note: "Salaried & hourly" },
    ],
    bars: [68, 76, 82, 74, 88, 92, 79, 86, 94, 90],
  },
  {
    id: "locations",
    tabLabel: "Locations",
    eyebrow: "07 / LOCATIONS",
    headline: "Connect your branches and teams",
    summary:
      "Support organizations operating from multiple offices, campuses or workplaces.",
    image: "photos/cyber-security.jpg",
    calloutTitle: "Deployment review",
    calloutText:
      "Security controls, tenant isolation, hosting and backup arrangements are confirmed for the proposed deployment.",
    features: [
      {
        number: "01",
        title: "Location setup",
        description:
          "Maintain workplace details and location-specific configurations.",
      },
      {
        number: "02",
        title: "Network policies",
        description:
          "Review Wi-Fi, IP and location verification requirements by workplace.",
      },
      {
        number: "03",
        title: "Device mapping",
        description:
          "Discuss compatible biometric device mapping and employee identifiers.",
      },
      {
        number: "04",
        title: "Branch operations",
        description:
          "Coordinate attendance administration across multiple locations.",
      },
      {
        number: "05",
        title: "Organization separation",
        description:
          "Multi-organization deployment is designed around tenant-specific data and configuration.",
      },
      {
        number: "06",
        title: "Access controls",
        description:
          "Review role permissions and administrative access during implementation.",
      },
    ],
    workspaceStats: [
      { label: "Branches", value: "Multi-Site", note: "Unified HR view" },
      { label: "Tenancy", value: "Isolated", note: "Org-specific configs" },
      { label: "Access", value: "RBAC", note: "Role permissions" },
    ],
    bars: [55, 68, 75, 62, 82, 70, 88, 76, 84, 91],
  },
];

export const hrmsIndustries: HrmsFeatureItem[] = [
  {
    number: "01",
    title: "IT & professional services",
    description:
      "Manage office, hybrid and distributed teams with configurable attendance policies.",
  },
  {
    number: "02",
    title: "Schools & coaching institutes",
    description:
      "Coordinate teaching and administrative staff; discuss hourly payroll requirements.",
  },
  {
    number: "03",
    title: "Manufacturing & logistics",
    description:
      "Review shift-based teams and compatible biometric attendance workflows.",
  },
  {
    number: "04",
    title: "Retail & hospitality",
    description:
      "Coordinate attendance and employee records across multiple branches.",
  },
  {
    number: "05",
    title: "Staffing & service firms",
    description:
      "Discuss distributed workforce records and location-based attendance needs.",
  },
  {
    number: "06",
    title: "Healthcare & other SMEs",
    description:
      "Review employee schedules, attendance and approval requirements for your organization.",
  },
];

export const hrmsImplementationSteps: HrmsFeatureItem[] = [
  {
    number: "01",
    title: "Discovery",
    description:
      "Understand employee count, locations, shifts, devices and current HR processes.",
  },
  {
    number: "02",
    title: "Configuration",
    description:
      "Agree organization structure, roles, policies and required modules.",
  },
  {
    number: "03",
    title: "Data onboarding",
    description:
      "Review employee data, import templates and device identifier mapping.",
  },
  {
    number: "04",
    title: "Pilot & validation",
    description:
      "Test representative attendance, approval and payroll scenarios with your team.",
  },
  {
    number: "05",
    title: "Training & rollout",
    description:
      "Agree administrator training, employee onboarding and rollout sequence.",
  },
  {
    number: "06",
    title: "Ongoing support",
    description:
      "Define support channels, responsibilities and service expectations in the proposal.",
  },
];

export const hrmsCommercialModules: HrmsFeatureItem[] = [
  {
    number: "01",
    title: "Core HR",
    description:
      "Employee records, documents and organization administration.",
  },
  {
    number: "02",
    title: "Time & attendance",
    description:
      "Attendance, shifts, workplace policies and compatible biometric integration.",
  },
  {
    number: "03",
    title: "Leave & requests",
    description:
      "Employee requests and approval workflows, subject to configuration.",
  },
  {
    number: "04",
    title: "Payroll workflows",
    description:
      "Salary processing and payslip requirements, subject to local validation.",
  },
  {
    number: "05",
    title: "Subscription proposal",
    description:
      "Discuss employee count, selected modules and billing preferences.",
  },
  {
    number: "06",
    title: "Integration & support",
    description:
      "Review device compatibility, migration, training and ongoing support needs.",
  },
];
