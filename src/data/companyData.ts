import catItOfficeImg from '../assets/images/cat_it_office_infra_1796686349201.jpg';
import catIndustrialMroImg from '../assets/images/cat_industrial_mro_ppe_1796686349985.jpg';
import catProjectMaterialsImg from '../assets/images/cat_project_materials_1796686349588.jpg';
import catSpicesRawImg from '../assets/images/cat_spices_raw_materials_1796686350387.jpg';
import type { ProcurementCategoryOption } from '../utils/rfq';

export interface ProcurementCategoryItem {
  id: 'it-office' | 'industrial-mro' | 'project-recurring' | 'spices-raw';
  code: string;
  title: string;
  shortActionLabel: string;
  rfqCategory: ProcurementCategoryOption;
  benefitHeadline: string;
  description: string;
  itemsCovered: string[];
  clientOutcome: string;
  imageUrl: string;
  imageAlt: string;
}

export const PROCUREMENT_CATEGORIES: ProcurementCategoryItem[] = [
  {
    id: 'it-office',
    code: '01',
    title: 'IT Equipment & Office Infrastructure',
    shortActionLabel: 'Request Quote for IT Equipment',
    rfqCategory: 'IT Equipment & Office Infrastructure',
    benefitHeadline: 'Keep your workforce productive and office infrastructure ready without disruption.',
    description:
      'Enterprise workplace hardware and corporate office infrastructure aligned with your IT specification and procurement standards.',
    itemsCovered: [
      'Enterprise laptops & workstations',
      'Office servers & enterprise networking',
      'Multifunction printers & conference gear',
      'Workspace hardware & office essentials',
    ],
    clientOutcome:
      'Standardized specifications, faster procurement cycles, and ready-to-deploy workplace equipment across departments.',
    imageUrl: catItOfficeImg,
    imageAlt: 'Enterprise IT workstation with dual monitors, laptop, multifunction printer, and server rack',
  },
  {
    id: 'industrial-mro',
    code: '02',
    title: 'Industrial Supplies & MRO',
    shortActionLabel: 'Request Quote for MRO Supplies',
    rfqCategory: 'Industrial Supplies & MRO',
    benefitHeadline: 'Support workplace K3 safety and uninterrupted plant maintenance.',
    description:
      'Routine Maintenance, Repair, and Operations (MRO) supplies alongside field safety gear delivered through one reliable channel.',
    itemsCovered: [
      'PPE / K3 safety equipment',
      'Maintenance & field technician tools',
      'Machine & facility spare parts',
      'Factory & warehouse utility supplies',
    ],
    clientOutcome:
      'Reduces operational downtime caused by delayed replacement parts or missing workplace safety gear.',
    imageUrl: catIndustrialMroImg,
    imageAlt: 'Industrial safety helmet, protective goggles, wrenches, gauges, and MRO spare parts on workbench',
  },
  {
    id: 'project-recurring',
    code: '03',
    title: 'Project Materials & Recurring Operations',
    shortActionLabel: 'Request Quote for Project Materials',
    rfqCategory: 'Project Materials & Recurring Operations',
    benefitHeadline: 'Ensure project timelines and recurring operational stock stay on schedule.',
    description:
      'Facility project materials alongside daily and periodic operational consumables replenished on structured schedules.',
    itemsCovered: [
      'Electrical & facility panel supplies',
      'Renovation & building materials',
      'Periodic operational consumables',
      'Multi-division scheduled deliveries',
    ],
    clientOutcome:
      'Consistent recurring supply across sites and business units without sourcing new vendors every purchasing cycle.',
    imageUrl: catProjectMaterialsImg,
    imageAlt: 'Industrial electrical switchgear distribution panels and organized copper cable spools',
  },
  {
    id: 'spices-raw',
    code: '04',
    title: 'Spices & Industrial Raw Materials',
    shortActionLabel: 'Request Quote for Spices',
    rfqCategory: 'Spices & Industrial Raw Materials',
    benefitHeadline: 'Supply consistent dried spices and spice powders for factory production lines.',
    description:
      'Sorted whole dried spices and milled spice powders prepared to match food-processing and industrial manufacturing formulations.',
    itemsCovered: [
      'Sorted whole & cut dried spices',
      'Fine spice powders to factory specs',
      'Industrial bulk receiving packaging',
      'Scheduled supply contracts for stock stability',
    ],
    clientOutcome:
      'Reliable raw material continuity with uniform sorting, moisture control, and milling specifications.',
    imageUrl: catSpicesRawImg,
    imageAlt: 'Stainless steel industrial bins filled with dried cloves, cinnamon sticks, turmeric powder, and white pepper',
  },
];

export interface CatalogStepItem {
  id: 'browse' | 'select' | 'export';
  stepNumber: string;
  title: string;
  shortLabel: string;
  description: string;
  practicalOutcome: string;
  highlights: { label: string; kind: 'it' | 'mro' | 'project' | 'spices' | 'check' }[];
}

export const ECATALOG_STEPS: CatalogStepItem[] = [
  {
    id: 'browse',
    stepNumber: 'Step 01',
    title: 'Browse Products by Category',
    shortLabel: '1. Browse',
    description:
      'Filter available items across IT Infrastructure, Industrial MRO, Project Materials, and Spices & Raw Materials without waiting for static price lists.',
    practicalOutcome:
      'Your procurement team can verify available supply categories immediately across divisions.',
    highlights: [
      { label: 'IT Equipment & Office', kind: 'it' },
      { label: 'Industrial & MRO', kind: 'mro' },
      { label: 'Project Materials', kind: 'project' },
      { label: 'Spices & Raw Materials', kind: 'spices' },
    ],
  },
  {
    id: 'select',
    stepNumber: 'Step 02',
    title: 'Shortlist Items Matching Your Specs',
    shortLabel: '2. Shortlist',
    description:
      'Review concise technical descriptions and mark the exact hardware, safety equipment, project items, or spice grades needed by your unit.',
    practicalOutcome:
      'Minimizes specification mismatches between technical users, purchasing teams, and suppliers.',
    highlights: [
      { label: '14" / 16" Enterprise Laptops', kind: 'it' },
      { label: 'K3 PPE Kits & Toolsets', kind: 'mro' },
      { label: 'Electrical Panels & Cables', kind: 'project' },
      { label: 'Bulk Dried & Powdered Spices', kind: 'spices' },
    ],
  },
  {
    id: 'export',
    stepNumber: 'Step 03',
    title: 'Export a Custom PDF Brochure',
    shortLabel: '3. Export PDF',
    description:
      'Automatically compile your shortlisted items into a clean, custom PDF brochure ready for internal budget sign-off or direct RFQ submission.',
    practicalOutcome:
      'Accelerates internal management review and formal quotation turnaround with PT DomestiQ Hub Indonesia.',
    highlights: [
      { label: 'Custom Itemized PDF Output', kind: 'check' },
      { label: 'Ready for Budget Approval', kind: 'check' },
      { label: 'Attach Directly to RFQ Form', kind: 'check' },
      { label: 'Instant WhatsApp / Email Handoff', kind: 'check' },
    ],
  },
];

export interface WhyChooseReason {
  id: string;
  number: string;
  title: string;
  description: string;
  benefitNote: string;
  iconName: 'handshake' | 'message' | 'bookopen' | 'repeat' | 'shield';
  spanClass: string;
}

export const WHY_CHOOSE_REASONS: WhyChooseReason[] = [
  {
    id: 'one-partner',
    number: '01',
    title: 'One Partner Across Four Categories',
    description:
      'From office IT equipment, PPE & MRO supplies, and project materials to dried spices and spice powders for factory production, consolidate purchasing through a single partner.',
    benefitNote: 'Reduces vendor fragmentation for corporate purchasing teams',
    iconName: 'handshake',
    spanClass: 'lg:col-span-6',
  },
  {
    id: 'easy-coordination',
    number: '02',
    title: 'Clear, Single-Point Coordination',
    description:
      'Work directly with one dedicated account team responsible from initial quotation and spec confirmation through final delivery at your site.',
    benefitNote: 'Streamlined follow-ups that save internal coordination time',
    iconName: 'message',
    spanClass: 'lg:col-span-6',
  },
  {
    id: 'ecatalog-support',
    number: '03',
    title: 'Interactive E-Catalog & Custom PDF Export',
    description:
      'Our B2B E-Catalog enables your team to browse categories, shortlist exact items, and export custom PDF brochures for faster internal approval.',
    benefitNote: 'Speeds up item selection before submitting an official RFQ',
    iconName: 'bookopen',
    spanClass: 'lg:col-span-4',
  },
  {
    id: 'routine-project',
    number: '04',
    title: 'Built for Routine & Project Schedules',
    description:
      'Structured to manage recurring operational replenishment contracts as well as multi-item project procurements with fixed delivery deadlines.',
    benefitNote: 'Adapts cleanly to factory and office operational timelines',
    iconName: 'repeat',
    spanClass: 'lg:col-span-4',
  },
  {
    id: 'b2b-compliance',
    number: '05',
    title: 'Verified Legal Entity & Complete Paperwork',
    description:
      'Registered Indonesian corporate entity delivering complete onboarding records, delivery notes, handover certificates (BAST), and formal invoicing.',
    benefitNote: 'Simplifies vendor onboarding and finance audit compliance',
    iconName: 'shield',
    spanClass: 'lg:col-span-4',
  },
];

export interface WorkflowStage {
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    step: '01',
    title: 'Quotation Request (RFQ)',
    description:
      'Send your required item list, factory specs, or exported E-Catalog PDF via WhatsApp Business or official email.',
    deliverable: 'Output: Scope confirmation',
  },
  {
    step: '02',
    title: 'Official Quotation',
    description:
      'Receive transparent pricing detailing stock availability, lead times, and scheduled delivery to your site.',
    deliverable: 'Output: Formal quote & timeline',
  },
  {
    step: '03',
    title: 'Prep & Quality Check',
    description:
      'Upon Purchase Order issuance, we prepare all items to agreed specs and run physical verification prior to dispatch.',
    deliverable: 'Output: Verified PO readiness',
  },
  {
    step: '04',
    title: 'Delivery & Handover',
    description:
      'Goods arrive on schedule at your office, warehouse, or plant with delivery notes, BAST, and complete billing set.',
    deliverable: 'Output: Goods + BAST & invoice',
  },
];

export const LEGALITY_RECORDS = [
  { label: 'Company Name', value: 'PT DomestiQ Hub Indonesia', copyable: false },
  {
    label: 'Legal Entity Form',
    value: 'Perseroan Perorangan (Individual LLC)',
    copyable: false,
  },
  {
    label: 'SK Kemenkumham RI',
    value: 'AHU-A125536.AH.01.30.Tahun 2026',
    copyable: true,
  },
  { label: 'Date of Establishment', value: '25 September 2026', copyable: false },
  {
    label: 'Tax ID (NPWP)',
    value: '1000 0000 1134 7794',
    copyable: true,
  },
  {
    label: 'Registered Office',
    value:
      'Perumahan The Magnolia Grande Blok B03 No.20 RT.001/008, Desa Karang Rahayu, Kec. Karang Bahagia, Kab. Bekasi, Jawa Barat 17535, Indonesia',
    copyable: false,
  },
] as const;
