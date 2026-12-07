import type { ProcurementCategoryOption } from '../utils/rfq';

export interface ProcurementCategoryItem {
  id: 'it-office' | 'industrial-mro' | 'project-recurring' | 'spices-raw';
  code: string;
  title: string;
  rfqCategory: ProcurementCategoryOption;
  benefitHeadline: string;
  description: string;
  itemsCovered: string[];
  clientOutcome: string;
}

export const PROCUREMENT_CATEGORIES: ProcurementCategoryItem[] = [
  {
    id: 'it-office',
    code: '01',
    title: 'IT Equipment & Office Infrastructure',
    rfqCategory: 'IT Equipment & Office Infrastructure',
    benefitHeadline: 'Keep your workforce productive and office infrastructure ready without disruption.',
    description:
      'We supply workplace hardware and corporate office infrastructure aligned with your IT and procurement specification standards.',
    itemsCovered: [
      'Enterprise laptops & operational workstations',
      'Office servers & enterprise networking hardware',
      'Multifunction printers & conference room devices',
      'Office equipment and workspace essentials',
    ],
    clientOutcome:
      'Client Benefit: Standardized specifications, faster procurement cycles, and ready-to-deploy workplace equipment.',
  },
  {
    id: 'industrial-mro',
    code: '02',
    title: 'Industrial Supplies & MRO',
    rfqCategory: 'Industrial Supplies & MRO',
    benefitHeadline: 'Support workplace safety and uninterrupted plant maintenance.',
    description:
      'Routine Maintenance, Repair, and Operations (MRO) supplies as well as field safety gear delivered through one dependable ordering channel.',
    itemsCovered: [
      'Personal Protective Equipment (PPE / K3 safety gear)',
      'Maintenance tools & field technician equipment',
      'Operational machine and facility spare parts',
      'Factory utilities and warehouse operational supplies',
    ],
    clientOutcome:
      'Client Benefit: Reduces operational downtime caused by delayed spare parts or safety equipment.',
  },
  {
    id: 'project-recurring',
    code: '03',
    title: 'Project Materials & Recurring Operations',
    rfqCategory: 'Project Materials & Recurring Operations',
    benefitHeadline: 'Ensure project timelines and daily operational stock remain on schedule.',
    description:
      'Covering material requirements for facility projects alongside recurring consumables replenished on a structured schedule across business units.',
    itemsCovered: [
      'Electrical components & facility panel supplies',
      'Renovation and building infrastructure materials',
      'Daily and periodic operational consumables',
      'Scheduled multi-division deliveries tailored to demand',
    ],
    clientOutcome:
      'Client Benefit: Consistent recurring procurement without sourcing new vendors every cycle.',
  },
  {
    id: 'spices-raw',
    code: '04',
    title: 'Spices & Industrial Raw Materials',
    rfqCategory: 'Spices & Industrial Raw Materials',
    benefitHeadline: 'Deliver consistent dried spices and spice powders for factory production lines.',
    description:
      'We supply sorted dried spices and processed spice powders prepared to meet industrial manufacturing and food-processing raw material requirements.',
    itemsCovered: [
      'Sorted whole & cut dried spices for industrial use',
      'Fine spice powders milled to factory formulation specs',
      'Industrial bulk packaging ready for factory receiving',
      'Scheduled supply contracts to maintain raw material stock stability',
    ],
    clientOutcome:
      'Client Benefit: Reliable raw material continuity with uniform quality and specification standards.',
  },
];

export interface CatalogStepItem {
  id: 'browse' | 'select' | 'export';
  stepNumber: string;
  title: string;
  shortLabel: string;
  description: string;
  practicalOutcome: string;
  sampleItems: string[];
}

export const ECATALOG_STEPS: CatalogStepItem[] = [
  {
    id: 'browse',
    stepNumber: 'Step 01',
    title: 'Browse Products by Category',
    shortLabel: 'Browse Categories',
    description:
      'Open our interactive B2B E-Catalog and filter available items across IT Equipment, Industrial Supplies & MRO, Project Materials, and Spices & Factory Raw Materials.',
    practicalOutcome:
      'Your procurement team can review available product categories immediately without waiting for static price lists.',
    sampleItems: [
      'IT Equipment & Office Infrastructure',
      'Industrial Supplies & MRO',
      'Project Materials & Recurring Operations',
      'Spices & Industrial Raw Materials',
    ],
  },
  {
    id: 'select',
    stepNumber: 'Step 02',
    title: 'Select Items Matching Your Specifications',
    shortLabel: 'Select Items',
    description:
      'Review concise specifications for each item and select the products required by your operational teams or manufacturing unit prior to requesting a quote.',
    practicalOutcome:
      'Minimizes specification mismatches between technical users, purchasing teams, and supply partners.',
    sampleItems: [
      '14" / 16" Enterprise Business Laptops',
      'Project PPE Kits & Facility Utility Components',
      'Bulk Dried Spices & Spice Powders for Factory Production',
    ],
  },
  {
    id: 'export',
    stepNumber: 'Step 03',
    title: 'Export a Custom PDF Brochure Automatically',
    shortLabel: 'Export Custom PDF',
    description:
      'Download a clean, custom PDF brochure containing only your selected items—ready to circulate for internal budget approval or attach directly to an RFQ.',
    practicalOutcome:
      'Accelerates internal management review and formal quotation requests with PT DomestiQ Hub Indonesia.',
    sampleItems: [
      'Selected items compiled into 1 structured PDF file',
      'Ready to share with finance or executive reviewers',
      'Direct reference document for official Request Quotation',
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
    title: 'One Partner Across Multiple Categories',
    description:
      'From office IT equipment, PPE & MRO supplies, and project materials to dried spices and spice powders for factory production, consolidate your purchasing through a single partner.',
    benefitNote: 'Reduces the number of separate vendors your purchasing team has to manage',
    iconName: 'handshake',
    spanClass: 'lg:col-span-6',
  },
  {
    id: 'easy-coordination',
    number: '02',
    title: 'Clear, Single-Point Coordination',
    description:
      'Communicate with one dedicated team responsible from initial quotation and specification confirmation through delivery at your site.',
    benefitNote: 'Streamlined follow-ups that save internal coordination time',
    iconName: 'message',
    spanClass: 'lg:col-span-6',
  },
  {
    id: 'ecatalog-support',
    number: '03',
    title: 'Interactive E-Catalog & Custom PDF Export',
    description:
      'Our B2B E-Catalog enables your team to browse categories, shortlist exact items, and export custom PDF brochures for faster internal approvals.',
    benefitNote: 'Speeds up item selection before submitting an official RFQ',
    iconName: 'bookopen',
    spanClass: 'lg:col-span-4',
  },
  {
    id: 'routine-project',
    number: '04',
    title: 'Built for Both Routine & Project Needs',
    description:
      'Structured to handle recurring operational replenishment schedules as well as multi-item project procurements with fixed delivery deadlines.',
    benefitNote: 'Adapts cleanly to your operational pace and site timelines',
    iconName: 'repeat',
    spanClass: 'lg:col-span-4',
  },
  {
    id: 'b2b-compliance',
    number: '05',
    title: 'Verified Legal Entity & Complete Documentation',
    description:
      'Officially registered Indonesian corporate entity providing complete vendor onboarding records, delivery notes, handover certificates (BAST), and formal billing documents.',
    benefitNote: 'Simplifies vendor registration and corporate finance verification',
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
      'Send your required item list, technical specifications, or exported E-Catalog PDF selection to our team via business WhatsApp or email.',
    deliverable: 'Output: Specification & scope confirmation',
  },
  {
    step: '02',
    title: 'Official Quotation & Supply Schedule',
    description:
      'We prepare a transparent price quotation detailing product availability, lead times, and estimated delivery to your destination.',
    deliverable: 'Output: Formal quotation & delivery timeline',
  },
  {
    step: '03',
    title: 'Order Preparation & Quality Check',
    description:
      'Once your Purchase Order is issued, we prepare all items to the agreed specifications and conduct physical verification prior to dispatch.',
    deliverable: 'Output: Verified readiness matching PO specs',
  },
  {
    step: '04',
    title: 'Delivery & Document Handover',
    description:
      'Goods arrive on schedule at your office, warehouse, or factory accompanied by delivery notes, handover certificates (BAST), and complete invoicing documents.',
    deliverable: 'Output: Goods delivered + BAST & formal billing set',
  },
];

export const LEGALITY_RECORDS = [
  { label: 'Company Name', value: 'PT DomestiQ Hub Indonesia', copyable: false },
  { label: 'Official Website', value: 'www.domestiqhub.com', copyable: false },
  {
    label: 'Legal Entity Form',
    value: 'Perseroan Perorangan (Individual Limited Liability Company)',
    copyable: false,
  },
  {
    label: 'Ministry of Law Decree (SK Kemenkumham RI)',
    value: 'AHU-A125536.AH.01.30.Tahun 2026',
    copyable: true,
  },
  { label: 'Date of Establishment', value: '25 September 2026', copyable: false },
  {
    label: 'Tax Identification Number (NPWP)',
    value: '1000 0000 1134 7794',
    copyable: true,
  },
  {
    label: 'Registered Address',
    value:
      'Perumahan The Magnolia Grande Blok B03 No.20 RT.001/008, Desa Karang Rahayu, Kec. Karang Bahagia, Kab. Bekasi, Jawa Barat 17535, Indonesia',
    copyable: false,
  },
] as const;
