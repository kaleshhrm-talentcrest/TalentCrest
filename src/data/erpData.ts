export type AccentColor = 'cyan' | 'indigo' | 'emerald' | 'amber' | 'rose';

export interface SubModulePreviewMetric {
  label: string;
  value: string;
  context: string;
  tone?: AccentColor;
}

export interface SubModuleTableRow {
  id: string;
  primary: string;
  secondary: string;
  category: string;
  amountOrMetric: string;
  status: string;
  statusTone: AccentColor;
}

export interface ChartPoint {
  label: string;
  value: number;
  secondaryValue?: number;
}

export interface ErpSubModule {
  id: string;
  name: string;
  badge?: string;
  badgeTone?: AccentColor;
  headline: string;
  summary: string;
  isEmptyInitially?: boolean;
  emptyActionLabel?: string;
  metrics: SubModulePreviewMetric[];
  chartTitle: string;
  chartUnit: string;
  chartData: ChartPoint[];
  tableHeaders: [string, string, string, string];
  rows: SubModuleTableRow[];
}

export interface ErpModuleCategory {
  id: string;
  name: string;
  badge?: string;
  badgeTone?: AccentColor;
  accent: AccentColor;
  explorerGroup:
    | 'hr-payroll'
    | 'operations-fleet'
    | 'finance-procurement'
    | 'compliance-self-service'
    | 'commercial-projects';
  tagline: string;
  outcome: string;
  subModules: ErpSubModule[];
}

export interface VerticalSolution {
  id: string;
  index: string;
  name: string;
  sector: string;
  accent: AccentColor;
  tagline: string;
  description: string;
  capabilities: string[];
  workflowSteps: Array<{ step: string; detail: string }>;
  sampleMetrics: Array<{ label: string; value: string }>;
  sampleRecordTitle: string;
  sampleRows: Array<{ col1: string; col2: string; col3: string; status: string }>;
}

export const ACCENT_STYLES: Record<
  AccentColor,
  {
    text: string;
    darkText: string;
    bgSoft: string;
    darkBgSoft: string;
    borderSoft: string;
    solidBg: string;
    barColor: string;
    ring: string;
  }
> = {
  cyan: {
    text: 'text-cyan-700',
    darkText: 'text-cyan-300',
    bgSoft: 'bg-cyan-50',
    darkBgSoft: 'bg-cyan-500/15',
    borderSoft: 'border-cyan-200',
    solidBg: 'bg-cyan-600',
    barColor: '#06B6D4',
    ring: 'focus-visible:ring-cyan-500',
  },
  indigo: {
    text: 'text-indigo-700',
    darkText: 'text-indigo-300',
    bgSoft: 'bg-indigo-50',
    darkBgSoft: 'bg-indigo-500/15',
    borderSoft: 'border-indigo-200',
    solidBg: 'bg-indigo-600',
    barColor: '#4F46E5',
    ring: 'focus-visible:ring-indigo-500',
  },
  emerald: {
    text: 'text-emerald-700',
    darkText: 'text-emerald-300',
    bgSoft: 'bg-emerald-50',
    darkBgSoft: 'bg-emerald-500/15',
    borderSoft: 'border-emerald-200',
    solidBg: 'bg-emerald-600',
    barColor: '#10B981',
    ring: 'focus-visible:ring-emerald-500',
  },
  amber: {
    text: 'text-amber-700',
    darkText: 'text-amber-300',
    bgSoft: 'bg-amber-50',
    darkBgSoft: 'bg-amber-500/15',
    borderSoft: 'border-amber-200',
    solidBg: 'bg-amber-600',
    barColor: '#F59E0B',
    ring: 'focus-visible:ring-amber-500',
  },
  rose: {
    text: 'text-rose-700',
    darkText: 'text-rose-300',
    bgSoft: 'bg-rose-50',
    darkBgSoft: 'bg-rose-500/15',
    borderSoft: 'border-rose-200',
    solidBg: 'bg-rose-600',
    barColor: '#F43F5E',
    ring: 'focus-visible:ring-rose-500',
  },
};

export const ERP_CATEGORIES: ErpModuleCategory[] = [
  {
    id: 'hr',
    name: 'Human Resources',
    badge: '47',
    badgeTone: 'cyan',
    accent: 'cyan',
    explorerGroup: 'hr-payroll',
    tagline: 'Centralized workforce profiles, appraisals, DCF offboarding, and CTC analytics.',
    outcome: 'Eliminate scattered Excel trackers across active employees with full lifecycle traceability.',
    subModules: [
      {
        id: 'hr-directory',
        name: 'Employee Directory',
        badge: '47',
        badgeTone: 'cyan',
        headline: 'Active Workforce Directory (47 Profiles)',
        summary: 'Unified employee master records with QID/passport tracking, sponsor allocation, and cost-center mapping.',
        metrics: [
          { label: 'Active Headcount', value: '47', context: '6 departments', tone: 'cyan' },
          { label: 'On Probation', value: '4', context: 'Review in 14d', tone: 'amber' },
          { label: 'QID Verified', value: '45 / 47', context: '95.7% compliant', tone: 'emerald' },
          { label: 'Monthly Base CTC', value: 'QAR 418,500', context: 'Current cycle', tone: 'indigo' },
        ],
        chartTitle: 'Headcount Distribution by Department',
        chartUnit: 'Staff',
        chartData: [
          { label: 'Operations', value: 16 },
          { label: 'Engineering', value: 11 },
          { label: 'Fleet', value: 7 },
          { label: 'Finance', value: 5 },
          { label: 'Sales', value: 5 },
          { label: 'HR & Admin', value: 3 },
        ],
        tableHeaders: ['Employee & Role', 'Department', 'Monthly CTC', 'Profile Status'],
        rows: [
          { id: 'E-104', primary: 'Tariq Al-Mansoori', secondary: 'Operations Lead · QID #289041', category: 'Operations', amountOrMetric: 'QAR 16,400', status: 'Active', statusTone: 'emerald' },
          { id: 'E-109', primary: 'Priya Nair', secondary: 'Senior Cost Accountant · QID #294112', category: 'Finance', amountOrMetric: 'QAR 14,200', status: 'Active', statusTone: 'emerald' },
          { id: 'E-114', primary: 'Faisal Al-Kuwari', secondary: 'Site Supervisor · QID #281990', category: 'Engineering', amountOrMetric: 'QAR 11,800', status: 'Appraisal Due', statusTone: 'amber' },
          { id: 'E-121', primary: 'Rami Haddad', secondary: 'Procurement Officer · QID #301244', category: 'Operations', amountOrMetric: 'QAR 10,500', status: 'Probation', statusTone: 'cyan' },
        ],
      },
      {
        id: 'hr-separation',
        name: 'Separation & DCF',
        badge: '1',
        badgeTone: 'rose',
        headline: 'Separation & Departmental Clearance Form (DCF)',
        summary: 'Structured exit clearances across IT, Assets, Fleet, and Finance before triggering final settlement.',
        metrics: [
          { label: 'Active DCF Cases', value: '1', context: 'Awaiting IT sign-off', tone: 'rose' },
          { label: 'Clearance Steps', value: '4 / 5', context: '80% completed', tone: 'cyan' },
          { label: 'Assets Returned', value: '2 Items', context: 'Laptop + Access Card', tone: 'emerald' },
          { label: 'Notice Remaining', value: '9 Days', context: 'Last day Dec 13', tone: 'amber' },
        ],
        chartTitle: 'Clearance Gate Progress',
        chartUnit: '%',
        chartData: [
          { label: 'HR Intake', value: 100 },
          { label: 'Asset Return', value: 100 },
          { label: 'Fleet Check', value: 100 },
          { label: 'IT Revoke', value: 60 },
          { label: 'Finance Sign', value: 40 },
        ],
        tableHeaders: ['Exiting Staff', 'Clearance Stage', 'Pending Items', 'DCF Status'],
        rows: [
          { id: 'DCF-08', primary: 'Nabil Mansour', secondary: 'Resignation · 30d Notice', category: 'Engineering', amountOrMetric: '1 Asset Pending', status: 'In Clearance', statusTone: 'amber' },
          { id: 'DCF-07', primary: 'Sandeep Kulkarni', secondary: 'Contract End · Cleared', category: 'Operations', amountOrMetric: 'All Cleared', status: 'Ready for F&F', statusTone: 'emerald' },
        ],
      },
      {
        id: 'hr-leave',
        name: 'Leave Management',
        headline: 'Annual, Sick & Emergency Leave Governance',
        summary: 'Automated balance accruals under Labour Law No. 14 with multi-tier approval routing and air-ticket eligibility.',
        metrics: [
          { label: 'Pending Requests', value: '3', context: 'Avg SLA 6h', tone: 'amber' },
          { label: 'On Leave Today', value: '2', context: '4.2% absence rate', tone: 'cyan' },
          { label: 'Annual Balance Avg', value: '18.4 d', context: 'Accrued YTD', tone: 'emerald' },
          { label: 'Ticket Eligible', value: '11 Staff', context: 'Q1 2027 window', tone: 'indigo' },
        ],
        chartTitle: 'Monthly Leave Utilization (Days)',
        chartUnit: 'Days',
        chartData: [
          { label: 'Jul', value: 38 },
          { label: 'Aug', value: 52 },
          { label: 'Sep', value: 29 },
          { label: 'Oct', value: 24 },
          { label: 'Nov', value: 31 },
          { label: 'Dec', value: 19 },
        ],
        tableHeaders: ['Employee', 'Leave Type & Dates', 'Duration', 'Approval'],
        rows: [
          { id: 'LV-401', primary: 'Amina Al-Sulaiti', secondary: 'Annual Leave · Dec 18 – Dec 29', category: 'HR & Admin', amountOrMetric: '12 Days', status: 'Pending HR', statusTone: 'amber' },
          { id: 'LV-402', primary: 'Bilal Qureshi', secondary: 'Medical Leave · Dec 04 – Dec 05', category: 'Fleet', amountOrMetric: '2 Days', status: 'Approved', statusTone: 'emerald' },
          { id: 'LV-403', primary: 'Karim Benali', secondary: 'Emergency · Dec 08 – Dec 10', category: 'Operations', amountOrMetric: '3 Days', status: 'Manager Review', statusTone: 'cyan' },
        ],
      },
      {
        id: 'hr-performance',
        name: 'Performance & KPI',
        headline: 'Quarterly OKRs & Operational KPI Scorecards',
        summary: 'Departmental KPI weights mapped directly to supervisor reviews and annual bonus eligibility.',
        metrics: [
          { label: 'Cycle Completion', value: '89%', context: 'Q4 2026 review', tone: 'emerald' },
          { label: 'KPIs Tracked', value: '142', context: 'Across 6 teams', tone: 'cyan' },
          { label: 'Avg Attainment', value: '91.4%', context: '+3.8% vs Q3', tone: 'indigo' },
          { label: 'Reviews Overdue', value: '3', context: 'Escalated to leads', tone: 'amber' },
        ],
        chartTitle: 'Department KPI Attainment (%)',
        chartUnit: '%',
        chartData: [
          { label: 'Finance', value: 96 },
          { label: 'Engineering', value: 92 },
          { label: 'Operations', value: 89 },
          { label: 'Fleet', value: 94 },
          { label: 'Sales', value: 87 },
        ],
        tableHeaders: ['Team Lead', 'KPI Focus', 'Attainment', 'Cycle State'],
        rows: [
          { id: 'KPI-11', primary: 'Operations Unit A', secondary: 'SLA Turnaround & Zero Incident', category: 'Operations', amountOrMetric: '93.5%', status: 'Exceeding', statusTone: 'emerald' },
          { id: 'KPI-12', primary: 'Fleet Dispatch', secondary: 'Preventive Maintenance Adherence', category: 'Fleet', amountOrMetric: '96.0%', status: 'On Track', statusTone: 'cyan' },
          { id: 'KPI-13', primary: 'Procurement Desk', secondary: 'PR-to-LPO 48h Cycle Time', category: 'Procurement', amountOrMetric: '84.2%', status: 'Watch', statusTone: 'amber' },
        ],
      },
      {
        id: 'hr-appraisals',
        name: 'Appraisal Requests',
        badge: '3 Due',
        badgeTone: 'amber',
        headline: 'Salary & Grade Appraisal Queue (3 Due)',
        summary: 'Workflow-controlled increment proposals with automatic CTC matrix impact preview before CFO approval.',
        metrics: [
          { label: 'Due for Review', value: '3', context: 'Dec cycle deadline', tone: 'amber' },
          { label: 'Proposed Lift', value: '+6.4%', context: 'Avg increment ask', tone: 'indigo' },
          { label: 'Budget Headroom', value: 'QAR 14,200', context: 'Approved Q4 pool', tone: 'emerald' },
          { label: 'Approved YTD', value: '19', context: 'Synced to WPS', tone: 'cyan' },
        ],
        chartTitle: 'Appraisal Pipeline Breakdown',
        chartUnit: 'Staff',
        chartData: [
          { label: 'Line Mgr', value: 3 },
          { label: 'HR Audit', value: 2 },
          { label: 'Finance', value: 1 },
          { label: 'Completed', value: 19 },
        ],
        tableHeaders: ['Candidate', 'Current vs Proposed', 'Increment', 'Stage'],
        rows: [
          { id: 'AP-01', primary: 'Faisal Al-Kuwari', secondary: 'QAR 11,800 → QAR 12,700', category: 'Engineering', amountOrMetric: '+7.6%', status: 'Due Today', statusTone: 'rose' },
          { id: 'AP-02', primary: 'Yousuf Al-Thani', secondary: 'QAR 9,400 → QAR 10,000', category: 'Operations', amountOrMetric: '+6.4%', status: 'HR Review', statusTone: 'amber' },
          { id: 'AP-03', primary: 'Deepak Verma', secondary: 'QAR 8,200 → QAR 8,650', category: 'Fleet', amountOrMetric: '+5.5%', status: 'Manager Sign', statusTone: 'cyan' },
        ],
      },
      {
        id: 'hr-recruitment',
        name: 'Recruitment & Joining',
        headline: 'Onboarding Pipeline & Pre-Joining Checklists',
        summary: 'Convert signed offers into Day-1 employee files with visa requisition triggers and IT asset provisioning.',
        metrics: [
          { label: 'Active Joiners', value: '5', context: 'Arriving this month', tone: 'cyan' },
          { label: 'Offers Accepted', value: '4', context: '80% acceptance', tone: 'emerald' },
          { label: 'Visa Linked', value: '3', context: '2 in medical stage', tone: 'indigo' },
          { label: 'Avg Time to Fill', value: '19 Days', context: '-5d vs benchmark', tone: 'amber' },
        ],
        chartTitle: 'Hiring Funnel Conversion',
        chartUnit: 'Candidates',
        chartData: [
          { label: 'Screened', value: 44 },
          { label: 'Shortlisted', value: 18 },
          { label: 'Interviewed', value: 9 },
          { label: 'Offered', value: 5 },
          { label: 'Joining', value: 4 },
        ],
        tableHeaders: ['Candidate', 'Target Role & Join Date', 'Visa Link', 'Checklist'],
        rows: [
          { id: 'RJ-21', primary: 'Hassan Al-Dosari', secondary: 'MEP Coordinator · Dec 15', category: 'Engineering', amountOrMetric: 'VR-209 Ready', status: 'Day-1 Ready', statusTone: 'emerald' },
          { id: 'RJ-22', primary: 'Maryam Al-Jaber', secondary: 'Payroll Specialist · Dec 22', category: 'Finance', amountOrMetric: 'Local Transfer', status: 'Docs Verified', statusTone: 'cyan' },
        ],
      },
      {
        id: 'hr-ctc',
        name: 'CTC Report',
        badge: 'Matrix',
        badgeTone: 'indigo',
        headline: 'Cost-to-Company (CTC) Matrix Analytics',
        summary: 'Granular breakdown of Basic, Housing, Transport, Allowance, and EOSB accrual liabilities per employee.',
        metrics: [
          { label: 'Total Monthly CTC', value: 'QAR 418,500', context: '47 active staff', tone: 'indigo' },
          { label: 'Basic Ratio', value: '62.4%', context: 'EOSB base aligned', tone: 'cyan' },
          { label: 'Allowances Share', value: '28.9%', context: 'Housing + Transport', tone: 'amber' },
          { label: 'Monthly Gratuity Accrual', value: 'QAR 21,940', context: 'Provisioned', tone: 'emerald' },
        ],
        chartTitle: 'Monthly Cost-to-Company Allocation (QAR k)',
        chartUnit: 'QAR k',
        chartData: [
          { label: 'Basic', value: 261 },
          { label: 'Housing', value: 82 },
          { label: 'Transport', value: 39 },
          { label: 'EOSB Prov.', value: 22 },
          { label: 'Medical', value: 14.5 },
        ],
        tableHeaders: ['Department', 'Basic + Allowances', 'EOSB Accrual', 'Total CTC'],
        rows: [
          { id: 'CTC-1', primary: 'Operations (16)', secondary: 'Basic QAR 88,400 · Allow QAR 41,200', category: 'Cost Center 101', amountOrMetric: 'QAR 136,800', status: 'Reconciled', statusTone: 'emerald' },
          { id: 'CTC-2', primary: 'Engineering (11)', secondary: 'Basic QAR 76,200 · Allow QAR 33,100', category: 'Cost Center 102', amountOrMetric: 'QAR 115,400', status: 'Reconciled', statusTone: 'emerald' },
          { id: 'CTC-3', primary: 'Finance & Admin (8)', secondary: 'Basic QAR 54,100 · Allow QAR 22,500', category: 'Cost Center 104', amountOrMetric: 'QAR 81,200', status: 'Matrix Synced', statusTone: 'cyan' },
        ],
      },
    ],
  },
  {
    id: 'payroll',
    name: 'Payroll & Benefits',
    badge: 'WPS',
    badgeTone: 'indigo',
    accent: 'indigo',
    explorerGroup: 'hr-payroll',
    tagline: 'WPS-ready salary runs, live attendance sync, and instant Full & Final settlement.',
    outcome: 'Generate bank-ready WPS SIF files in minutes while automating overtime, deductions, and F&F.',
    subModules: [
      {
        id: 'payroll-dashboard',
        name: 'Payroll Dashboard',
        badge: 'Overview',
        badgeTone: 'cyan',
        headline: 'Payroll Run Overview — December Cycle',
        summary: 'Real-time visibility across gross pay, attendance deductions, salary advance recoveries, and net WPS transfer.',
        metrics: [
          { label: 'Gross Payroll', value: 'QAR 418,500', context: '47 employees', tone: 'indigo' },
          { label: 'Overtime Added', value: 'QAR 14,820', context: '312 verified hrs', tone: 'cyan' },
          { label: 'Advance Recovery', value: 'QAR 6,500', context: '4 installments', tone: 'amber' },
          { label: 'Net Payable', value: 'QAR 426,820', context: 'Lock date Dec 25', tone: 'emerald' },
        ],
        chartTitle: '6-Month Net Payroll Trend (QAR k)',
        chartUnit: 'QAR k',
        chartData: [
          { label: 'Jul', value: 394 },
          { label: 'Aug', value: 401 },
          { label: 'Sep', value: 408 },
          { label: 'Oct', value: 412 },
          { label: 'Nov', value: 419 },
          { label: 'Dec', value: 427 },
        ],
        tableHeaders: ['Pay Component', 'Employee Count', 'Cycle Amount', 'Verification'],
        rows: [
          { id: 'PR-1', primary: 'Fixed Monthly Salaries', secondary: 'Basic + Housing + Transport', category: 'Core Pay', amountOrMetric: 'QAR 418,500', status: 'Verified', statusTone: 'emerald' },
          { id: 'PR-2', primary: 'Approved Overtime (1.25x / 1.5x)', secondary: 'Synced from Attendance & Clock', category: 'Variable', amountOrMetric: 'QAR 14,820', status: 'Synced Live', statusTone: 'cyan' },
          { id: 'PR-3', primary: 'Salary Advance Deductions', secondary: 'Auto-scheduled QAR installments', category: 'Recovery', amountOrMetric: '-QAR 6,500', status: 'Matched', statusTone: 'indigo' },
        ],
      },
      {
        id: 'payroll-wps',
        name: 'Payroll & WPS',
        badge: 'WPS',
        badgeTone: 'emerald',
        headline: 'Wage Protection System (WPS) SIF Generator',
        summary: 'Zero-error SIF validation checking IBANs, QIDs, employer EID, and salary variance before bank submission.',
        metrics: [
          { label: 'SIF Validation', value: '47 / 47', context: '0 format errors', tone: 'emerald' },
          { label: 'Bank Channels', value: 'QNB · CBQ', context: 'Multi-bank ready', tone: 'cyan' },
          { label: 'Total WPS Batch', value: 'QAR 426,820', context: 'Batch #WPS-2026-12', tone: 'indigo' },
          { label: 'Variance Alerts', value: '0', context: 'Within threshold', tone: 'emerald' },
        ],
        chartTitle: 'WPS Bank Distribution (Employees)',
        chartUnit: 'Staff',
        chartData: [
          { label: 'QNB', value: 24 },
          { label: 'CBQ', value: 13 },
          { label: 'Doha Bank', value: 6 },
          { label: 'Masraf', value: 4 },
        ],
        tableHeaders: ['Batch / Bank', 'Records & IBAN Check', 'Batch Total', 'SIF Status'],
        rows: [
          { id: 'WPS-01', primary: 'QNB Corporate SIF', secondary: '24 QID & IBAN validated', category: 'Primary Bank', amountOrMetric: 'QAR 238,400', status: 'SIF Ready', statusTone: 'emerald' },
          { id: 'WPS-02', primary: 'Commercial Bank SIF', secondary: '13 QID & IBAN validated', category: 'Secondary Bank', amountOrMetric: 'QAR 114,920', status: 'SIF Ready', statusTone: 'emerald' },
          { id: 'WPS-03', primary: 'Doha & Masraf Batch', secondary: '10 QID & IBAN validated', category: 'Partner Banks', amountOrMetric: 'QAR 73,500', status: 'Queued', statusTone: 'cyan' },
        ],
      },
      {
        id: 'payroll-attendance',
        name: 'Attendance & Clock',
        badge: 'LIVE',
        badgeTone: 'emerald',
        headline: 'Live Biometric & Geo-Fenced Attendance Feed',
        summary: 'Real-time shift check-ins across offices and project sites feeding overtime and absence rosters automatically.',
        metrics: [
          { label: 'Clocked In Now', value: '43 / 47', context: '91.5% on duty', tone: 'emerald' },
          { label: 'Approved Leave', value: '2', context: 'Roster synced', tone: 'cyan' },
          { label: 'Late Punches', value: '2', context: 'Grace period 15m', tone: 'amber' },
          { label: 'Active Sites', value: '4 Zones', context: 'Doha HQ + 3 Sites', tone: 'indigo' },
        ],
        chartTitle: 'Hourly Shift Check-In Velocity',
        chartUnit: 'Punches',
        chartData: [
          { label: '06:30', value: 9 },
          { label: '07:00', value: 16 },
          { label: '07:30', value: 12 },
          { label: '08:00', value: 4 },
          { label: '08:30', value: 2 },
        ],
        tableHeaders: ['Employee & Location', 'Clock-In / Shift', 'Hours Logged', 'Live State'],
        rows: [
          { id: 'ATT-01', primary: 'Tariq Al-Mansoori', secondary: 'HQ West Bay · Biometric Gate 1', category: '07:02 AM', amountOrMetric: '3h 25m', status: 'On Duty', statusTone: 'emerald' },
          { id: 'ATT-02', primary: 'Faisal Al-Kuwari', secondary: 'Lusail Site B · Geo-Fence App', category: '06:48 AM', amountOrMetric: '3h 39m', status: 'On Site', statusTone: 'cyan' },
          { id: 'ATT-03', primary: 'Rami Haddad', secondary: 'HQ West Bay · Mobile Punch', category: '08:19 AM', amountOrMetric: '2h 08m', status: 'Late (19m)', statusTone: 'amber' },
        ],
      },
      {
        id: 'payroll-fnf',
        name: 'Full & Final Settlement',
        badge: '6 Due',
        badgeTone: 'rose',
        headline: 'Full & Final Settlement Queue (6 Due)',
        summary: 'Automates notice pay, accrued leave encashment, EOSB gratuity, and DCF deductions into one auditable voucher.',
        metrics: [
          { label: 'Settlements Due', value: '6', context: '4 ready · 2 in DCF', tone: 'rose' },
          { label: 'Total Liability', value: 'QAR 148,900', context: 'EOSB + Leave + Pay', tone: 'indigo' },
          { label: 'EOSB Component', value: 'QAR 112,400', context: 'Law 14 formula', tone: 'cyan' },
          { label: 'Avg Turnaround', value: '2.4 Days', context: 'After DCF sign-off', tone: 'emerald' },
        ],
        chartTitle: 'Settlement Payout Composition (QAR k)',
        chartUnit: 'QAR k',
        chartData: [
          { label: 'EOSB Gratuity', value: 112.4 },
          { label: 'Unpaid Salary', value: 21.8 },
          { label: 'Leave Encash', value: 19.2 },
          { label: 'Deductions', value: -4.5 },
        ],
        tableHeaders: ['Employee', 'Service Tenure', 'Net F&F Payout', 'Settlement State'],
        rows: [
          { id: 'FF-601', primary: 'Sandeep Kulkarni', secondary: '4 yrs 3 mos · DCF Cleared', category: 'Operations', amountOrMetric: 'QAR 32,450', status: 'Ready to Pay', statusTone: 'emerald' },
          { id: 'FF-602', primary: 'Nabil Mansour', secondary: '3 yrs 8 mos · IT Pending', category: 'Engineering', amountOrMetric: 'QAR 28,120', status: 'Awaiting DCF', statusTone: 'amber' },
          { id: 'FF-603', primary: 'Imran Shaikh', secondary: '5 yrs 1 mo · Visa Cancel', category: 'Fleet', amountOrMetric: 'QAR 36,800', status: 'Review Due', statusTone: 'rose' },
        ],
      },
    ],
  },
  {
    id: 'assets',
    name: 'Assets and Inventory',
    badge: '4',
    badgeTone: 'emerald',
    accent: 'emerald',
    explorerGroup: 'operations-fleet',
    tagline: 'Track company equipment, stock levels, custody protocols, and depreciation reports.',
    outcome: 'Know exactly who holds every laptop, tool, and stock SKU with handover audit trails.',
    subModules: [
      {
        id: 'assets-dashboard',
        name: 'Asset Dashboard',
        headline: 'Enterprise Asset & Inventory Control',
        summary: 'Lifecycle overview across IT hardware, site machinery, custody assignments, and scheduled audits.',
        metrics: [
          { label: 'Registered Assets', value: '4', context: '100% tagged', tone: 'emerald' },
          { label: 'Total Book Value', value: 'QAR 68,400', context: 'Net of depreciation', tone: 'indigo' },
          { label: 'Stock SKUs', value: '0', context: 'Ready for intake', tone: 'amber' },
          { label: 'Custody Compliance', value: '100%', context: 'Signed handovers', tone: 'cyan' },
        ],
        chartTitle: 'Asset Value by Class (QAR k)',
        chartUnit: 'QAR k',
        chartData: [
          { label: 'Workstations', value: 24.5 },
          { label: 'Survey Gear', value: 28.0 },
          { label: 'Power Tools', value: 9.4 },
          { label: 'Servers', value: 6.5 },
        ],
        tableHeaders: ['Asset Class', 'Active Units', 'Net Value', 'Audit State'],
        rows: [
          { id: 'AC-1', primary: 'Precision Survey Equipment', secondary: '1 Unit · Lusail Site B', category: 'Field Gear', amountOrMetric: 'QAR 28,000', status: 'Assigned', statusTone: 'emerald' },
          { id: 'AC-2', primary: 'Enterprise Workstations', secondary: '2 Units · HQ Finance & Eng', category: 'IT Hardware', amountOrMetric: 'QAR 24,500', status: 'Active', statusTone: 'cyan' },
          { id: 'AC-3', primary: 'Industrial Diagnostic Kit', secondary: '1 Unit · Workshop Bay 2', category: 'Workshop', amountOrMetric: 'QAR 15,900', status: 'Calibrated', statusTone: 'indigo' },
        ],
      },
      {
        id: 'assets-equipment',
        name: 'Company Assets & Equipment',
        badge: '4',
        badgeTone: 'cyan',
        headline: 'Company Assets & Equipment Register (4)',
        summary: 'Serial-tracked equipment register linked directly to employee DCF clearance workflows.',
        metrics: [
          { label: 'Active Equipment', value: '4', context: 'Serial tracked', tone: 'cyan' },
          { label: 'Assigned to Staff', value: '4', context: '0 unassigned', tone: 'emerald' },
          { label: 'Warranty Active', value: '3 / 4', context: '1 expires Q2 2027', tone: 'amber' },
          { label: 'Replacement Cost', value: 'QAR 74,200', context: 'Insured value', tone: 'indigo' },
        ],
        chartTitle: 'Equipment Age & Depreciation (%)',
        chartUnit: '%',
        chartData: [
          { label: 'Trimble GPS', value: 88 },
          { label: 'MacBook Pro', value: 92 },
          { label: 'ThinkPad P16', value: 79 },
          { label: 'Bosch Scanner', value: 85 },
        ],
        tableHeaders: ['Asset & Serial', 'Custodian', 'Book Value', 'Condition'],
        rows: [
          { id: 'AST-001', primary: 'Trimble R12i Survey Kit', secondary: 'SN #TRM-88219 · Site B', category: 'Faisal Al-Kuwari', amountOrMetric: 'QAR 28,000', status: 'In Field', statusTone: 'emerald' },
          { id: 'AST-002', primary: 'MacBook Pro 16 M4 Max', secondary: 'SN #APL-44102 · HQ', category: 'Priya Nair', amountOrMetric: 'QAR 14,200', status: 'Assigned', statusTone: 'cyan' },
          { id: 'AST-003', primary: 'Lenovo ThinkPad P16', secondary: 'SN #LNV-90311 · HQ', category: 'Tariq Al-Mansoori', amountOrMetric: 'QAR 10,300', status: 'Assigned', statusTone: 'cyan' },
          { id: 'AST-004', primary: 'Bosch KTS Fleet Diagnostic', secondary: 'SN #BSH-11820 · Bay 2', category: 'Deepak Verma', amountOrMetric: 'QAR 15,900', status: 'Calibrated', statusTone: 'indigo' },
        ],
      },
      {
        id: 'assets-stock',
        name: 'Stock & Inventory',
        badge: '0',
        badgeTone: 'amber',
        headline: 'Warehouse Stock & Inventory (0 SKUs)',
        summary: 'Bin-level stock valuation, reorder thresholds, and GRN stock-in updates from Purchase Orders.',
        isEmptyInitially: true,
        emptyActionLabel: 'Simulate Initial Stock Receipt (GRN)',
        metrics: [
          { label: 'Active SKUs', value: '0', context: 'Clean warehouse state', tone: 'amber' },
          { label: 'Reorder Alerts', value: '0', context: 'Configure thresholds', tone: 'cyan' },
          { label: 'Pending GRNs', value: '2 PRs', context: 'Linked to Procurement', tone: 'indigo' },
          { label: 'Valuation Method', value: 'Weighted Avg', context: 'QAR Ledger Synced', tone: 'emerald' },
        ],
        chartTitle: 'Warehouse Capacity Readiness (%)',
        chartUnit: '%',
        chartData: [
          { label: 'Zone A', value: 100 },
          { label: 'Zone B', value: 100 },
          { label: 'Cold Bay', value: 100 },
          { label: 'Consumables', value: 100 },
        ],
        tableHeaders: ['SKU & Description', 'Warehouse Bin', 'Quantity', 'Stock State'],
        rows: [],
      },
      {
        id: 'assets-protocol',
        name: 'Asset Protocol & Workflows',
        headline: 'Custody Handover & Transfer Protocols',
        summary: 'Standardize issue acknowledgements, damage incident logs, and cross-site transfer approvals.',
        metrics: [
          { label: 'Active Protocols', value: '5', context: 'ISO-aligned rules', tone: 'emerald' },
          { label: 'Handover Forms', value: '4 Signed', context: 'Digital signature', tone: 'cyan' },
          { label: 'DCF Linked', value: 'Enabled', context: 'Blocks exit if unreturned', tone: 'indigo' },
          { label: 'Open Transfers', value: '0', context: 'No pending moves', tone: 'amber' },
        ],
        chartTitle: 'Protocol Compliance Rate (%)',
        chartUnit: '%',
        chartData: [
          { label: 'Issue Sign', value: 100 },
          { label: 'Calibration', value: 95 },
          { label: 'Transfer', value: 100 },
          { label: 'Exit DCF', value: 100 },
        ],
        tableHeaders: ['Protocol Rule', 'Trigger Event', 'Approver Chain', 'Enforcement'],
        rows: [
          { id: 'PRO-1', primary: 'IT Hardware Issue Policy', secondary: 'New Hire / Replacement', category: 'HR + IT Lead', amountOrMetric: 'Mandatory Sign', status: 'Active', statusTone: 'emerald' },
          { id: 'PRO-2', primary: 'Exit Clearance Asset Lock', secondary: 'Separation & DCF Initiated', category: 'Asset Admin', amountOrMetric: 'Blocks F&F', status: 'Enforced', statusTone: 'rose' },
        ],
      },
      {
        id: 'assets-reports',
        name: 'Asset Reports',
        headline: 'Depreciation, Custody & Audit Schedules',
        summary: 'Export straight-line depreciation schedules and custodian audit packs in CSV or PDF.',
        metrics: [
          { label: 'Scheduled Audits', value: 'Quarterly', context: 'Next: Dec 31', tone: 'cyan' },
          { label: 'YTD Depreciation', value: 'QAR 5,800', context: 'Straight-line 20%', tone: 'indigo' },
          { label: 'Export Formats', value: 'PDF / CSV', context: 'TallyPrime ready', tone: 'emerald' },
          { label: 'Discrepancies', value: '0', context: 'Last physical count', tone: 'emerald' },
        ],
        chartTitle: 'Quarterly Depreciation Curve (QAR)',
        chartUnit: 'QAR',
        chartData: [
          { label: 'Q1', value: 1450 },
          { label: 'Q2', value: 1450 },
          { label: 'Q3', value: 1450 },
          { label: 'Q4', value: 1450 },
        ],
        tableHeaders: ['Report Pack', 'Schedule', 'Coverage', 'Export Status'],
        rows: [
          { id: 'AR-01', primary: 'Fixed Asset Depreciation Ledger', secondary: 'Monthly Financial Closure', category: 'Finance Pack', amountOrMetric: 'QAR 68,400', status: 'Ready', statusTone: 'emerald' },
          { id: 'AR-02', primary: 'Employee Custody Verification', secondary: '47 Staff · 4 Assets', category: 'HR Audit', amountOrMetric: '100% Matched', status: 'Ready', statusTone: 'cyan' },
        ],
      },
    ],
  },
  {
    id: 'procurement',
    name: 'Procurement',
    badge: '2',
    badgeTone: 'cyan',
    accent: 'emerald',
    explorerGroup: 'finance-procurement',
    tagline: 'Controlled PR-to-LPO approvals, budget verification, and supplier directory.',
    outcome: 'Prevent unauthorized spend with 2-click Purchase Requisition to Local Purchase Order conversion.',
    subModules: [
      {
        id: 'proc-pr',
        name: 'Purchase Requisitions (PR)',
        badge: '2',
        badgeTone: 'cyan',
        headline: 'Pending Purchase Requisitions (2 Open)',
        summary: 'Departmental requisitions queued for budget check and conversion into approved LPOs.',
        metrics: [
          { label: 'Open PRs', value: '2', context: 'Awaiting approval', tone: 'cyan' },
          { label: 'Requested Value', value: 'QAR 29,600', context: 'Within Q4 budget', tone: 'indigo' },
          { label: 'Avg Approval Time', value: '4.5 hrs', context: 'Mobile sign-off', tone: 'emerald' },
          { label: 'Urgent Priority', value: '1 PR', context: 'Site safety gear', tone: 'amber' },
        ],
        chartTitle: 'PR Volume by Department (QAR k)',
        chartUnit: 'QAR k',
        chartData: [
          { label: 'Site Ops', value: 18.4 },
          { label: 'IT Infra', value: 11.2 },
          { label: 'Fleet', value: 7.8 },
          { label: 'Admin', value: 3.1 },
        ],
        tableHeaders: ['Requisition ID & Item', 'Requested By', 'Est. Amount', 'PR State'],
        rows: [
          { id: 'PR-2026-041', primary: 'PPE & Scaffolding Couplers (Lot)', secondary: 'Site Operations · Urgent', category: 'Faisal Al-Kuwari', amountOrMetric: 'QAR 18,400', status: 'Pending CFO', statusTone: 'amber' },
          { id: 'PR-2026-042', primary: 'Biometric Terminal + Backup UPS', secondary: 'IT Infrastructure · Standard', category: 'Tariq Al-Mansoori', amountOrMetric: 'QAR 11,200', status: 'Budget Checked', statusTone: 'cyan' },
        ],
      },
      {
        id: 'proc-lpo',
        name: 'Purchase Orders (LPO)',
        headline: 'Local Purchase Orders & GRN Matching',
        summary: 'Issue branded LPOs directly from approved PRs with 3-way matching against delivery notes and vendor bills.',
        metrics: [
          { label: 'Issued This Month', value: '14', context: 'QAR 94,200 total', tone: 'emerald' },
          { label: '3-Way Matched', value: '12', context: 'Posted to Finance', tone: 'indigo' },
          { label: 'Open Deliveries', value: '2', context: 'Expected this week', tone: 'cyan' },
          { label: 'Budget Variance', value: '-1.8%', context: 'Under estimate', tone: 'emerald' },
        ],
        chartTitle: 'Monthly LPO Spend Trend (QAR k)',
        chartUnit: 'QAR k',
        chartData: [
          { label: 'Aug', value: 72 },
          { label: 'Sep', value: 84 },
          { label: 'Oct', value: 68 },
          { label: 'Nov', value: 91 },
          { label: 'Dec', value: 94.2 },
        ],
        tableHeaders: ['LPO Reference', 'Supplier & Scope', 'Order Total', 'Delivery State'],
        rows: [
          { id: 'LPO-884', primary: 'Al-Binaa Industrial Trading', secondary: 'Site Safety Consumables · Net 30', category: 'From PR-039', amountOrMetric: 'QAR 24,500', status: 'GRN Verified', statusTone: 'emerald' },
          { id: 'LPO-885', primary: 'Gulf Fleet Spares W.L.L.', secondary: 'Brake & Filter Service Pack', category: 'From PR-040', amountOrMetric: 'QAR 13,800', status: 'In Transit', statusTone: 'cyan' },
        ],
      },
      {
        id: 'proc-vendors',
        name: 'Vendor Directory',
        badge: '0',
        badgeTone: 'amber',
        headline: 'Approved Vendor Directory (0 Onboarded)',
        summary: 'Centralized supplier profiles with CR/Tax IDs, payment terms, IBAN verification, and price-list history.',
        isEmptyInitially: true,
        emptyActionLabel: 'Simulate Onboarding First Approved Vendor',
        metrics: [
          { label: 'Onboarded Vendors', value: '0', context: 'Directory ready', tone: 'amber' },
          { label: 'CR / Tax Checks', value: 'Configured', context: 'Mandatory gate', tone: 'cyan' },
          { label: 'Payment Terms', value: 'Net 15 / 30 / 60', context: 'Templates ready', tone: 'indigo' },
          { label: 'Tally Sync', value: 'Enabled', context: 'Auto-creates ledger', tone: 'emerald' },
        ],
        chartTitle: 'Vendor Onboarding Checklist Readiness',
        chartUnit: '%',
        chartData: [
          { label: 'CR Doc', value: 100 },
          { label: 'IBAN', value: 100 },
          { label: 'Tax Card', value: 100 },
          { label: 'Category', value: 100 },
        ],
        tableHeaders: ['Supplier Name', 'CR & Payment Terms', 'Credit Limit', 'Directory State'],
        rows: [],
      },
    ],
  },
  {
    id: 'finance',
    name: 'Finance',
    badge: 'QAR 832',
    badgeTone: 'cyan',
    accent: 'indigo',
    explorerGroup: 'finance-procurement',
    tagline: 'Active petty cash custody, visa requisition costs, and multi-currency financial closures.',
    outcome: 'Reconcile QAR petty cash floats, visa fees, and period-end closures in real time.',
    subModules: [
      {
        id: 'fin-petty-cash',
        name: 'Petty Cash Statements',
        badge: 'Active',
        badgeTone: 'emerald',
        headline: 'Petty Cash Custody & Active Float (QAR 832)',
        summary: 'Receipt-backed petty cash ledger tracking site expenses, fuel top-ups, and automated replenishment.',
        metrics: [
          { label: 'Available Float', value: 'QAR 832', context: 'Active HQ box', tone: 'emerald' },
          { label: 'MTD Disbursed', value: 'QAR 4,168', context: '19 receipts logged', tone: 'cyan' },
          { label: 'Original Imprest', value: 'QAR 5,000', context: 'Replenish @ QAR 500', tone: 'indigo' },
          { label: 'Unreconciled', value: '0', context: 'All bills scanned', tone: 'emerald' },
        ],
        chartTitle: 'Weekly Petty Cash Outflow (QAR)',
        chartUnit: 'QAR',
        chartData: [
          { label: 'Week 1', value: 1120 },
          { label: 'Week 2', value: 980 },
          { label: 'Week 3', value: 1240 },
          { label: 'Week 4', value: 828 },
        ],
        tableHeaders: ['Voucher & Description', 'Custodian', 'Amount (QAR)', 'Ledger State'],
        rows: [
          { id: 'PC-118', primary: 'Courier & Document Attestation', secondary: 'MOFA Stamp · Receipt #992', category: 'HR Admin', amountOrMetric: '-QAR 240', status: 'Posted', statusTone: 'emerald' },
          { id: 'PC-119', primary: 'Site Generator Diesel Refill', secondary: 'Lusail Gate 2 · Receipt #994', category: 'Site Ops', amountOrMetric: '-QAR 385', status: 'Posted', statusTone: 'emerald' },
          { id: 'PC-120', primary: 'Office Pantry & Stationery', secondary: 'HQ West Bay · Receipt #997', category: 'Admin', amountOrMetric: '-QAR 195', status: 'Active Float', statusTone: 'cyan' },
        ],
      },
      {
        id: 'fin-visa',
        name: 'Visa Requisitions',
        badge: '2',
        badgeTone: 'amber',
        headline: 'Visa & Immigration Requisitions (2 Active)',
        summary: 'Track visa quota slots, government fee disbursements, medical/biometric stages, and cost allocation.',
        metrics: [
          { label: 'Active Requisitions', value: '2', context: 'In processing', tone: 'amber' },
          { label: 'Approved Budget', value: 'QAR 6,800', context: 'Govt & PRO fees', tone: 'indigo' },
          { label: 'Avg Processing', value: '11 Days', context: 'From quota issue', tone: 'cyan' },
          { label: 'Completed YTD', value: '18', context: 'Zero rejections', tone: 'emerald' },
        ],
        chartTitle: 'Visa Stage Breakdown',
        chartUnit: 'Cases',
        chartData: [
          { label: 'Quota', value: 1 },
          { label: 'Medical', value: 1 },
          { label: 'QID Print', value: 0 },
          { label: 'Issued YTD', value: 18 },
        ],
        tableHeaders: ['Applicant & Role', 'Visa Type & Stage', 'Fee Allocation', 'Status'],
        rows: [
          { id: 'VR-209', primary: 'Hassan Al-Dosari', secondary: 'Work Visa · Medical Scheduled', category: 'Engineering', amountOrMetric: 'QAR 3,400', status: 'In Progress', statusTone: 'amber' },
          { id: 'VR-210', primary: 'Tariq Mahmood', secondary: 'Family Sponsorship · PRO Desk', category: 'Operations', amountOrMetric: 'QAR 3,400', status: 'Quota Approved', statusTone: 'cyan' },
        ],
      },
      {
        id: 'fin-closures',
        name: 'Financial Closures',
        headline: 'Multi-Currency Period Closures (QAR Base)',
        summary: 'Lock monthly sub-ledgers across Payroll, Petty Cash, LPOs, and FX revaluations with full audit trail.',
        metrics: [
          { label: 'Base Currency', value: 'QAR', context: 'AED / SAR / USD FX', tone: 'indigo' },
          { label: 'Last Closed Period', value: 'Nov 2026', context: 'Signed Dec 02', tone: 'emerald' },
          { label: 'Open Sub-Ledgers', value: 'Dec 2026', context: '4 / 5 reconciled', tone: 'cyan' },
          { label: 'Audit Readiness', value: '100%', context: 'TallyPrime matched', tone: 'emerald' },
        ],
        chartTitle: 'Monthly Operating Cashflow (QAR k)',
        chartUnit: 'QAR k',
        chartData: [
          { label: 'Aug', value: 640 },
          { label: 'Sep', value: 685 },
          { label: 'Oct', value: 710 },
          { label: 'Nov', value: 742 },
          { label: 'Dec', value: 768 },
        ],
        tableHeaders: ['Closing Period', 'Modules Locked', 'Net Balance (QAR)', 'Closure Status'],
        rows: [
          { id: 'CL-2026-11', primary: 'November 2026 Close', secondary: 'Payroll + LPO + Petty Cash + FX', category: 'Locked', amountOrMetric: 'QAR 742,180', status: 'Closed & Audited', statusTone: 'emerald' },
          { id: 'CL-2026-12', primary: 'December 2026 Close', secondary: 'Pending WPS Final Run', category: 'In Progress', amountOrMetric: 'QAR 768,400', status: 'Open Period', statusTone: 'cyan' },
        ],
      },
    ],
  },
  {
    id: 'vehicles',
    name: 'Vehicle Management',
    badge: '2',
    badgeTone: 'amber',
    accent: 'amber',
    explorerGroup: 'operations-fleet',
    tagline: 'Fleet register, Istimara & insurance renewals, driver custody, and mileage logs.',
    outcome: 'Keep every company vehicle road-legal, insured, and maintenance-tracked without spreadsheets.',
    subModules: [
      {
        id: 'fleet-register',
        name: 'Vehicles & Fleet Register',
        badge: '2',
        badgeTone: 'cyan',
        headline: 'Active Vehicles & Fleet Register (2 Units)',
        summary: 'Monitor registration (Istimara), comprehensive insurance, assigned drivers, and preventive service intervals.',
        metrics: [
          { label: 'Active Fleet', value: '2 Units', context: '100% operational', tone: 'amber' },
          { label: 'Istimara Valid', value: '2 / 2', context: 'Next renewal Feb 2027', tone: 'emerald' },
          { label: 'MTD Fuel Spend', value: 'QAR 1,420', context: 'Within cap', tone: 'cyan' },
          { label: 'Service Due', value: '1,200 km', context: 'Toyota Hilux #02', tone: 'indigo' },
        ],
        chartTitle: 'Monthly Fleet Operating Cost (QAR)',
        chartUnit: 'QAR',
        chartData: [
          { label: 'Sep', value: 1840 },
          { label: 'Oct', value: 1620 },
          { label: 'Nov', value: 2150 },
          { label: 'Dec', value: 1420 },
        ],
        tableHeaders: ['Vehicle & Plate', 'Assigned Driver', 'Odometer / Renewal', 'Fleet State'],
        rows: [
          { id: 'VH-01', primary: 'Toyota Hilux 4x4 (2025)', secondary: 'Plate #448210 · Site Operations', category: 'Bilal Qureshi', amountOrMetric: '34,820 km', status: 'Operational', statusTone: 'emerald' },
          { id: 'VH-02', primary: 'Nissan Urvan Cargo (2024)', secondary: 'Plate #392014 · Logistics', category: 'Imran Shaikh', amountOrMetric: '58,410 km', status: 'Service in 1.2k km', statusTone: 'amber' },
        ],
      },
    ],
  },
  {
    id: 'compliance',
    name: 'Compliance',
    badge: 'Law 14',
    badgeTone: 'rose',
    accent: 'rose',
    explorerGroup: 'compliance-self-service',
    tagline: 'Labour Law No. 14 guardrails, expiring document radar, AI HR letters, and EOSB Gratuity Engine.',
    outcome: 'Eliminate regulatory fines and manual gratuity errors with automated Law 14 compliance alerts.',
    subModules: [
      {
        id: 'comp-law14',
        name: 'Labour Law No. 14',
        badge: 'Law 14',
        badgeTone: 'cyan',
        headline: 'Labour Law No. 14 Policy & Audit Engine',
        summary: 'Continuous verification of working hours, rest days, overtime multipliers, leave accruals, and contract clauses.',
        metrics: [
          { label: 'Policy Rules Active', value: '28 Rules', context: 'Law No. 14 aligned', tone: 'cyan' },
          { label: 'Contract Coverage', value: '47 / 47', context: 'Bilingual EN/AR', tone: 'emerald' },
          { label: 'Overtime Cap Alerts', value: '0', context: 'Max 2h/day respected', tone: 'indigo' },
          { label: 'Audit Score', value: '98.4%', context: '16 doc renewals active', tone: 'amber' },
        ],
        chartTitle: 'Compliance Pillar Coverage (%)',
        chartUnit: '%',
        chartData: [
          { label: 'Contracts', value: 100 },
          { label: 'WPS', value: 100 },
          { label: 'Working Hrs', value: 98 },
          { label: 'EOSB', value: 100 },
          { label: 'ID/Docs', value: 94 },
        ],
        tableHeaders: ['Statutory Clause', 'Automated Check', 'Scope', 'Compliance'],
        rows: [
          { id: 'L14-01', primary: 'Art. 73 — Overtime Multipliers', secondary: '1.25x Normal · 1.50x Night/Holiday', category: 'Payroll Sync', amountOrMetric: '47 Staff', status: 'Enforced', statusTone: 'emerald' },
          { id: 'L14-02', primary: 'Art. 79 — Annual Leave Entitlement', secondary: '21 Days (<5 yrs) · 28 Days (5+ yrs)', category: 'Leave Engine', amountOrMetric: 'Auto-Accrued', status: 'Enforced', statusTone: 'emerald' },
          { id: 'L14-03', primary: 'Art. 54 — End of Service Benefit', secondary: 'Minimum 3 weeks basic per service year', category: 'EOSB Engine', amountOrMetric: 'QAR Provisioned', status: 'Active', statusTone: 'cyan' },
        ],
      },
      {
        id: 'comp-expiring',
        name: 'Expiring Documents',
        badge: '16',
        badgeTone: 'rose',
        headline: 'Document Expiry Radar (16 Expiring)',
        summary: 'Automated 90 / 60 / 30-day alerts for QIDs, Passports, Health Cards, Company CR, and Vehicle Istimara.',
        metrics: [
          { label: 'Expiring <= 90d', value: '16', context: 'Actionable queue', tone: 'rose' },
          { label: 'Critical <= 15d', value: '3', context: 'PRO assigned', tone: 'amber' },
          { label: '30–60 Days', value: '7', context: 'Renewal queued', tone: 'cyan' },
          { label: '60–90 Days', value: '6', context: 'Scheduled', tone: 'indigo' },
        ],
        chartTitle: 'Expiring Documents by Window',
        chartUnit: 'Docs',
        chartData: [
          { label: '0–15 Days', value: 3 },
          { label: '16–30 Days', value: 4 },
          { label: '31–60 Days', value: 5 },
          { label: '61–90 Days', value: 4 },
        ],
        tableHeaders: ['Document & Holder', 'Category', 'Days Left', 'Urgency'],
        rows: [
          { id: 'DOC-01', primary: 'QID #281990 — Faisal Al-Kuwari', secondary: 'Residency Permit · Dec 14', category: 'Employee ID', amountOrMetric: '10 Days', status: 'Critical', statusTone: 'rose' },
          { id: 'DOC-02', primary: 'Medical Health Card — Bilal Qureshi', secondary: 'Baladiya Renewal · Dec 19', category: 'Health Cert', amountOrMetric: '15 Days', status: 'Critical', statusTone: 'rose' },
          { id: 'DOC-03', primary: 'Trade License Renewal', secondary: 'HQ Entity CR-90122 · Jan 12', category: 'Corporate', amountOrMetric: '39 Days', status: 'PRO Queued', statusTone: 'amber' },
          { id: 'DOC-04', primary: 'Passport — Deepak Verma', secondary: 'Embassy Renewal · Feb 02', category: 'Passport', amountOrMetric: '60 Days', status: 'Scheduled', statusTone: 'cyan' },
        ],
      },
      {
        id: 'comp-letters',
        name: 'Issue HR Letters',
        badge: 'AI',
        badgeTone: 'indigo',
        headline: 'Automated Bilingual HR Letter Studio',
        summary: 'Generate verified Salary Certificates, Bank NOCs, Embassy Letters, and Experience Certificates in seconds.',
        metrics: [
          { label: 'Templates Ready', value: '14', context: 'EN + AR letterhead', tone: 'indigo' },
          { label: 'Issued This Month', value: '23', context: 'QR-verified PDF', tone: 'cyan' },
          { label: 'Avg Generation', value: '12 sec', context: 'Pulls live HR data', tone: 'emerald' },
          { label: 'Pending Sign-Off', value: '1', context: 'Bank NOC request', tone: 'amber' },
        ],
        chartTitle: 'Letters Issued by Category (MTD)',
        chartUnit: 'Letters',
        chartData: [
          { label: 'Salary Cert', value: 9 },
          { label: 'Bank NOC', value: 6 },
          { label: 'Embassy', value: 4 },
          { label: 'Experience', value: 4 },
        ],
        tableHeaders: ['Letter Reference', 'Employee & Purpose', 'Language', 'Issuance'],
        rows: [
          { id: 'LTR-91', primary: 'Salary Certificate — QNB Loan', secondary: 'Tariq Al-Mansoori · Live Basic+Allow', category: 'EN / AR PDF', amountOrMetric: 'QR Verified', status: 'Issued', statusTone: 'emerald' },
          { id: 'LTR-92', primary: 'Travel NOC — Schengen Visa', secondary: 'Priya Nair · Leave Dates Linked', category: 'English PDF', amountOrMetric: 'Signed', status: 'Ready', statusTone: 'cyan' },
        ],
      },
      {
        id: 'comp-eosb',
        name: 'EOSB Gratuity Engine',
        headline: 'End-of-Service Benefit (EOSB) Calculator & Ledger',
        summary: 'Exact statutory gratuity calculation using basic salary, service days, unpaid leave exclusions, and Law 14 tiers.',
        metrics: [
          { label: 'Accrued Liability', value: 'QAR 482,900', context: 'All 47 employees', tone: 'indigo' },
          { label: 'Monthly Provision', value: 'QAR 21,940', context: 'Auto-journaled', tone: 'cyan' },
          { label: 'Formula Accuracy', value: '100%', context: 'Law 14 Art. 54', tone: 'emerald' },
          { label: 'F&F Linked', value: '6 Cases', context: 'Live settlement sync', tone: 'amber' },
        ],
        chartTitle: 'EOSB Liability by Tenure Band (QAR k)',
        chartUnit: 'QAR k',
        chartData: [
          { label: '1–2 Yrs', value: 78 },
          { label: '2–5 Yrs', value: 214 },
          { label: '5+ Yrs', value: 190.9 },
        ],
        tableHeaders: ['Employee', 'Service Tenure & Base', 'Accrued EOSB', 'Ledger State'],
        rows: [
          { id: 'EOS-1', primary: 'Tariq Al-Mansoori', secondary: '6 yrs 4 mos · Basic QAR 10,800', category: '28d / yr tier', amountOrMetric: 'QAR 56,280', status: 'Provisioned', statusTone: 'emerald' },
          { id: 'EOS-2', primary: 'Priya Nair', secondary: '3 yrs 11 mos · Basic QAR 9,200', category: '21d / yr tier', amountOrMetric: 'QAR 24,910', status: 'Provisioned', statusTone: 'cyan' },
          { id: 'EOS-3', primary: 'Imran Shaikh', secondary: '5 yrs 1 mo · Basic QAR 6,400', category: 'F&F Active', amountOrMetric: 'QAR 27,110', status: 'Settlement Ready', statusTone: 'amber' },
        ],
      },
    ],
  },
  {
    id: 'reports',
    name: 'Reports',
    accent: 'amber',
    explorerGroup: 'compliance-self-service',
    tagline: 'Cross-module HR, WPS payroll, asset, procurement, and compliance analytics.',
    outcome: 'Give leadership one-click board packs and audit-ready CSV/PDF exports across every module.',
    subModules: [
      {
        id: 'rep-analytics',
        name: 'Operational & Compliance Reports',
        headline: 'Executive Analytics & Export Hub',
        summary: 'Scheduled and ad-hoc intelligence blending workforce cost, procurement spend, fleet upkeep, and Law 14 compliance.',
        metrics: [
          { label: 'Report Templates', value: '32', context: 'Across 8 domains', tone: 'amber' },
          { label: 'Scheduled Digests', value: 'Weekly', context: 'CFO + HR Director', tone: 'cyan' },
          { label: 'Export Formats', value: 'XLSX · PDF', context: 'Tally & WPS compatible', tone: 'emerald' },
          { label: 'Data Freshness', value: 'Real-Time', context: 'Zero batch lag', tone: 'indigo' },
        ],
        chartTitle: 'Cross-Module Monthly Expenditure (QAR k)',
        chartUnit: 'QAR k',
        chartData: [
          { label: 'Payroll', value: 426.8 },
          { label: 'Procurement', value: 94.2 },
          { label: 'EOSB Prov', value: 21.9 },
          { label: 'Visa/Gov', value: 6.8 },
          { label: 'Petty Cash', value: 4.2 },
        ],
        tableHeaders: ['Report Name', 'Source Modules', 'Last Run', 'Format'],
        rows: [
          { id: 'RPT-01', primary: 'Monthly Executive Cost & CTC Pack', secondary: 'HR + Payroll + EOSB', category: 'Today 09:15', amountOrMetric: '47 Staff', status: 'Export Ready', statusTone: 'emerald' },
          { id: 'RPT-02', primary: 'QID, Passport & Istimara Expiry Audit', secondary: 'Compliance + Fleet', category: 'Today 08:00', amountOrMetric: '16 Alerts', status: 'Export Ready', statusTone: 'amber' },
          { id: 'RPT-03', primary: 'PR-to-LPO & Petty Cash Reconciliation', secondary: 'Procurement + Finance', category: 'Dec 03', amountOrMetric: 'QAR 98,368', status: 'Verified', statusTone: 'cyan' },
        ],
      },
    ],
  },
  {
    id: 'self-service',
    name: 'Self-Service Portal',
    badge: 'My Data',
    badgeTone: 'cyan',
    accent: 'cyan',
    explorerGroup: 'compliance-self-service',
    tagline: 'Empower every employee with live punches, leave balances, duty rosters, QAR advances, payslips, and notices.',
    outcome: 'Cut HR walk-in requests by 70% by giving staff instant access to payslips, rosters, notices, petty cash, and advances.',
    subModules: [
      {
        id: 'ssp-overview',
        name: 'My Overview & Profile',
        headline: 'Employee Self-Service Workspace (My Data)',
        summary: 'Personal dashboard for payslips, QID validity, assigned company assets, and direct manager approvals.',
        metrics: [
          { label: 'Annual Leave Left', value: '16.5 Days', context: 'Eligible Dec 2026', tone: 'cyan' },
          { label: 'Latest Payslip', value: 'QAR 16,400', context: 'Nov WPS Credited', tone: 'emerald' },
          { label: 'Assigned Assets', value: '1 Item', context: 'ThinkPad P16', tone: 'indigo' },
          { label: 'QID Validity', value: '248 Days', context: 'Verified green', tone: 'emerald' },
        ],
        chartTitle: 'My Annual Attendance & Leave Mix (%)',
        chartUnit: '%',
        chartData: [
          { label: 'On Time', value: 96 },
          { label: 'Remote/Site', value: 3 },
          { label: 'Leave', value: 1 },
        ],
        tableHeaders: ['My Record', 'Detail', 'Value', 'State'],
        rows: [
          { id: 'MY-1', primary: 'November 2026 Payslip', secondary: 'WPS Transfer · QNB ****8841', category: 'Payroll', amountOrMetric: 'QAR 16,400', status: 'Credited', statusTone: 'emerald' },
          { id: 'MY-2', primary: 'Assigned Workstation', secondary: 'Lenovo ThinkPad P16 · SN #LNV-90311', category: 'Assets', amountOrMetric: '1 Unit', status: 'Active Custody', statusTone: 'cyan' },
        ],
      },
      {
        id: 'ssp-punches',
        name: 'Attendance & Punches',
        badge: 'Live',
        badgeTone: 'emerald',
        headline: 'My Live Attendance & Biometric Punches',
        summary: 'Geo-verified mobile punch log and shift regularization requests synced straight to Payroll.',
        metrics: [
          { label: 'Today Check-In', value: '07:02 AM', context: 'HQ West Bay', tone: 'emerald' },
          { label: 'MTD Hours', value: '36h 40m', context: '4.5 shifts logged', tone: 'cyan' },
          { label: 'Overtime Credited', value: '4.5 hrs', context: 'Approved by lead', tone: 'indigo' },
          { label: 'Regularizations', value: '0 Pending', context: 'Clean record', tone: 'emerald' },
        ],
        chartTitle: 'This Week Daily Hours Logged',
        chartUnit: 'Hrs',
        chartData: [
          { label: 'Sun', value: 8.5 },
          { label: 'Mon', value: 8.2 },
          { label: 'Tue', value: 9.0 },
          { label: 'Wed', value: 8.0 },
          { label: 'Thu', value: 3.4 },
        ],
        tableHeaders: ['Shift Date', 'Punch Window', 'Duration', 'Verification'],
        rows: [
          { id: 'PN-1', primary: 'Thu, Dec 04', secondary: '07:02 AM → Active Shift', category: 'Biometric Gate 1', amountOrMetric: '3h 25m', status: 'Live', statusTone: 'emerald' },
          { id: 'PN-2', primary: 'Wed, Dec 03', secondary: '06:58 AM → 03:05 PM', category: 'Biometric Gate 1', amountOrMetric: '8h 07m', status: 'Verified', statusTone: 'cyan' },
          { id: 'PN-3', primary: 'Tue, Dec 02', secondary: '07:00 AM → 04:00 PM', category: 'Site B +1h OT', amountOrMetric: '9h 00m', status: 'OT Approved', statusTone: 'indigo' },
        ],
      },
      {
        id: 'ssp-leave',
        name: 'Leave & Eligibility',
        headline: 'Live Leave Accrual & Air-Ticket Eligibility',
        summary: 'Transparent accrual ledger showing earned days, carry-forward caps, and instant leave application.',
        metrics: [
          { label: 'Available Annual', value: '16.5 Days', context: 'Accrues 2.33/mo', tone: 'cyan' },
          { label: 'Sick Leave Used', value: '1 / 14 d', context: 'Full pay tier', tone: 'emerald' },
          { label: 'Air Ticket Status', value: 'Eligible', context: 'Next cycle Jan 2027', tone: 'indigo' },
          { label: 'Pending Requests', value: '0', context: 'Ready to apply', tone: 'amber' },
        ],
        chartTitle: 'Leave Entitlement Balances (Days)',
        chartUnit: 'Days',
        chartData: [
          { label: 'Annual', value: 16.5 },
          { label: 'Sick', value: 13 },
          { label: 'Compassionate', value: 5 },
          { label: 'Study', value: 3 },
        ],
        tableHeaders: ['Leave Entitlement', 'Policy Rule', 'Remaining', 'Eligibility'],
        rows: [
          { id: 'EL-1', primary: 'Annual Paid Leave', secondary: 'Law 14 Art. 79 (28d tier)', category: 'Accruing', amountOrMetric: '16.5 Days', status: 'Eligible Now', statusTone: 'emerald' },
          { id: 'EL-2', primary: 'Annual Return Air Ticket', secondary: 'Bi-annual / Annual Contract', category: 'Benefit', amountOrMetric: 'QAR 2,800 Cap', status: 'Eligible Jan 27', statusTone: 'cyan' },
        ],
      },
      {
        id: 'ssp-calendar',
        name: 'Absent & Duty Calendar',
        badge: 'Roster',
        badgeTone: 'indigo',
        headline: 'Team Shift & Duty Roster Calendar',
        summary: 'Shared departmental visibility on active shifts, public holidays, and approved colleague absences.',
        metrics: [
          { label: 'My Current Shift', value: '07:00–15:00', context: 'Sun–Thu HQ', tone: 'indigo' },
          { label: 'Next Holiday', value: 'Dec 18', context: 'Qatar National Day', tone: 'cyan' },
          { label: 'Team Coverage', value: '94%', context: '15 / 16 active', tone: 'emerald' },
          { label: 'Swap Requests', value: '0', context: 'Roster locked', tone: 'amber' },
        ],
        chartTitle: 'Weekly Shift Coverage (%)',
        chartUnit: '%',
        chartData: [
          { label: 'Sun', value: 96 },
          { label: 'Mon', value: 94 },
          { label: 'Tue', value: 96 },
          { label: 'Wed', value: 92 },
          { label: 'Thu', value: 94 },
        ],
        tableHeaders: ['Roster Window', 'Site / Shift Assignment', 'Coverage', 'Roster State'],
        rows: [
          { id: 'RS-1', primary: 'Dec 01 – Dec 07', secondary: 'Morning Shift (07:00–15:00) · HQ', category: 'Operations', amountOrMetric: '40 hrs', status: 'Active Roster', statusTone: 'emerald' },
          { id: 'RS-2', primary: 'Dec 18 National Day', secondary: 'Statutory Paid Holiday', category: 'All Staff', amountOrMetric: '1 Day Off', status: 'Holiday', statusTone: 'cyan' },
        ],
      },
      {
        id: 'ssp-advance',
        name: 'Request Salary Advance',
        badge: 'QAR',
        badgeTone: 'emerald',
        headline: 'Salary Advance Request & Repayment Schedule (QAR)',
        summary: 'Policy-capped QAR salary advance requests with automated monthly WPS deduction scheduling.',
        metrics: [
          { label: 'Max Eligible Advance', value: 'QAR 5,400', context: '50% of basic pay', tone: 'emerald' },
          { label: 'Active Balance', value: 'QAR 0', context: 'No open loans', tone: 'cyan' },
          { label: 'Repayment Window', value: '1–4 Mos', context: '0% interest', tone: 'indigo' },
          { label: 'Payroll Sync', value: 'Automatic', context: 'Deducted via WPS', tone: 'amber' },
        ],
        chartTitle: 'Sample 3-Month QAR Repayment Plan',
        chartUnit: 'QAR',
        chartData: [
          { label: 'Jan 27', value: 1500 },
          { label: 'Feb 27', value: 1500 },
          { label: 'Mar 27', value: 1500 },
        ],
        tableHeaders: ['Advance Request', 'Repayment Terms', 'Amount (QAR)', 'Policy Check'],
        rows: [
          { id: 'ADV-1', primary: 'Eligible Quick Advance', secondary: 'Auto-deducted QAR 1,500 × 3 mos', category: '0% Interest', amountOrMetric: 'QAR 4,500', status: 'Pre-Approved', statusTone: 'emerald' },
          { id: 'ADV-2', primary: 'Prior Settled Advance', secondary: 'Cleared Aug–Oct 2026 via WPS', category: 'Closed', amountOrMetric: 'QAR 3,000', status: 'Settled', statusTone: 'cyan' },
        ],
      },
      {
        id: 'ssp-payslips',
        name: 'My Wages & Payslips',
        badge: 'WPS',
        badgeTone: 'cyan',
        headline: 'My Monthly Wages & WPS Payslips',
        summary: 'Download WPS-verified monthly salary slips, allowance breakdowns, overtime credits, and annual earnings summaries.',
        metrics: [
          { label: 'Latest Net Pay', value: 'QAR 16,400', context: 'Nov 2026 WPS Batch', tone: 'emerald' },
          { label: 'Basic + Housing', value: 'QAR 14,800', context: 'Contracted fixed pay', tone: 'cyan' },
          { label: 'OT & Allowances', value: 'QAR 1,600', context: 'Transport + 4.5h OT', tone: 'indigo' },
          { label: 'YTD Net Paid', value: 'QAR 180,400', context: '11 WPS transfers', tone: 'amber' },
        ],
        chartTitle: 'Recent Monthly Net Salary Credits (QAR)',
        chartUnit: 'QAR',
        chartData: [
          { label: 'Aug', value: 15900 },
          { label: 'Sep', value: 16200 },
          { label: 'Oct', value: 16150 },
          { label: 'Nov', value: 16400 },
        ],
        tableHeaders: ['Pay Period', 'Earnings & Bank Breakdown', 'Net Paid (QAR)', 'WPS Status'],
        rows: [
          { id: 'PAY-11', primary: 'November 2026 Payslip', secondary: 'QNB ****8841 · Basic + Housing + OT', category: 'WPS SIF', amountOrMetric: 'QAR 16,400', status: 'Credited', statusTone: 'emerald' },
          { id: 'PAY-10', primary: 'October 2026 Payslip', secondary: 'QNB ****8841 · Basic + Housing + Allowance', category: 'WPS SIF', amountOrMetric: 'QAR 16,150', status: 'Credited', statusTone: 'cyan' },
          { id: 'PAY-09', primary: 'September 2026 Payslip', secondary: 'QNB ****8841 · Regular Monthly Run', category: 'WPS SIF', amountOrMetric: 'QAR 16,200', status: 'Credited', statusTone: 'cyan' },
        ],
      },
      {
        id: 'ssp-notices',
        name: 'Disciplinary & Notices',
        headline: 'Company Notices, Circulars & Conduct Records',
        summary: 'Review official HR circulars, policy acknowledgements, commendations, and conduct standing in one transparent log.',
        metrics: [
          { label: 'Conduct Standing', value: 'Clean', context: 'Zero active warnings', tone: 'emerald' },
          { label: 'Unread Circulars', value: '1 Notice', context: 'National Day schedule', tone: 'cyan' },
          { label: 'Signed Policies', value: '6 / 6', context: '100% acknowledged', tone: 'indigo' },
          { label: 'Appreciation Notes', value: '2', context: 'Q3 Safety & Delivery', tone: 'amber' },
        ],
        chartTitle: 'Policy & Circular Acknowledgement Rate (%)',
        chartUnit: '%',
        chartData: [
          { label: 'Safety HSE', value: 100 },
          { label: 'IT Security', value: 100 },
          { label: 'HR Handbook', value: 100 },
          { label: 'Leave Circular', value: 92 },
        ],
        tableHeaders: ['Notice / Circular', 'Department & Reference', 'Issued On', 'Acknowledgement'],
        rows: [
          { id: 'NOT-1', primary: 'Qatar National Day Holiday Circular', secondary: 'HR & Admin · Official Schedule', category: 'Dec 03, 2026', amountOrMetric: 'Mandatory Read', status: 'New Notice', statusTone: 'cyan' },
          { id: 'NOT-2', primary: 'Q4 HSE Site Compliance & PPE Briefing', secondary: 'HSE Operations · Policy #HSE-19', category: 'Nov 14, 2026', amountOrMetric: 'Signed Digitally', status: 'Acknowledged', statusTone: 'emerald' },
          { id: 'NOT-3', primary: 'Employee Conduct & Standing Audit', secondary: 'HR Governance · Annual Review', category: 'Oct 01, 2026', amountOrMetric: '0 Warnings', status: 'Good Standing', statusTone: 'emerald' },
        ],
      },
      {
        id: 'ssp-petty-cash',
        name: 'Petty Cash Statements',
        badge: 'Dept',
        badgeTone: 'cyan',
        headline: 'Departmental Petty Cash Statements & Claims',
        summary: 'Track departmental cash float statements, upload itemized expense receipts, and monitor Finance approval status.',
        metrics: [
          { label: 'Dept Float Limit', value: 'QAR 2,500', context: 'Operations Custody', tone: 'cyan' },
          { label: 'Submitted Claims', value: 'QAR 1,140', context: '3 receipts attached', tone: 'indigo' },
          { label: 'Available Float', value: 'QAR 1,360', context: 'Ready for expenses', tone: 'emerald' },
          { label: 'Finance Audit', value: 'Synced', context: 'Auto-posted to GL', tone: 'amber' },
        ],
        chartTitle: 'Department Petty Cash Spend Breakdown (QAR)',
        chartUnit: 'QAR',
        chartData: [
          { label: 'Site Supplies', value: 520 },
          { label: 'Fuel & Tolls', value: 380 },
          { label: 'Courier', value: 240 },
        ],
        tableHeaders: ['Voucher / Statement', 'Expense Detail & Receipt', 'Amount (QAR)', 'Approval State'],
        rows: [
          { id: 'SPC-1', primary: 'Site Hardware & Consumables', secondary: 'Receipt #OP-412 · West Bay Site', category: 'Operations', amountOrMetric: 'QAR 520', status: 'Approved', statusTone: 'emerald' },
          { id: 'SPC-2', primary: 'Fleet Fuel & Parking Top-Up', secondary: 'Receipt #OP-409 · Vehicle #02', category: 'Transport', amountOrMetric: 'QAR 380', status: 'Approved', statusTone: 'emerald' },
          { id: 'SPC-3', primary: 'Courier & Document Dispatch', secondary: 'Receipt #OP-405 · Ministry Filing', category: 'Admin', amountOrMetric: 'QAR 240', status: 'Pending Review', statusTone: 'amber' },
        ],
      },
    ],
  },
  {
    id: 'projects-clients',
    name: 'Projects & Clients',
    badge: '5',
    badgeTone: 'cyan',
    accent: 'cyan',
    explorerGroup: 'commercial-projects',
    tagline: 'Track active client accounts, project milestones, BOQ budgets, and delivery health.',
    outcome: 'Connect every client engagement directly to quotations, purchase orders, and invoicing.',
    subModules: [
      {
        id: 'pc-projects',
        name: 'Projects',
        badge: '5',
        badgeTone: 'emerald',
        headline: 'Active Projects Register (5 Active)',
        summary: 'Monitor delivery timelines, committed PO costs, and client billing milestones across active projects.',
        metrics: [
          { label: 'Active Projects', value: '5', context: '4 on schedule', tone: 'emerald' },
          { label: 'Contract Value', value: 'QAR 1.48M', context: 'Q4 active portfolio', tone: 'indigo' },
          { label: 'Avg Margin', value: '21.4%', context: 'Live PO vs invoice', tone: 'cyan' },
          { label: 'Milestones Due', value: '3', context: 'Next 14 days', tone: 'amber' },
        ],
        chartTitle: 'Project Completion Progress (%)',
        chartUnit: '%',
        chartData: [
          { label: 'PRJ-01', value: 84 },
          { label: 'PRJ-02', value: 68 },
          { label: 'PRJ-03', value: 52 },
          { label: 'PRJ-04', value: 91 },
          { label: 'PRJ-05', value: 35 },
        ],
        tableHeaders: ['Project & Client', 'Scope', 'Contract Value', 'Delivery State'],
        rows: [
          { id: 'PRJ-01', primary: 'West Bay Tower Fitout', secondary: 'Al-Jameh Holdings · Milestone 4/5', category: 'MEP & Civil', amountOrMetric: 'QAR 480,000', status: 'On Track', statusTone: 'emerald' },
          { id: 'PRJ-02', primary: 'Lusail Logistics Yard', secondary: 'Gulf Freight W.L.L. · Phase 2', category: 'Infrastructure', amountOrMetric: 'QAR 390,000', status: 'Active', statusTone: 'cyan' },
          { id: 'PRJ-03', primary: 'Doha Port Electrical Upgrade', secondary: 'Maritime Services · BOQ Rev 2', category: 'Electrical', amountOrMetric: 'QAR 310,000', status: 'Review Due', statusTone: 'amber' },
        ],
      },
      {
        id: 'pc-clients',
        name: 'Clients',
        badge: '5',
        badgeTone: 'cyan',
        headline: 'Enterprise Client Directory (5 Accounts)',
        summary: 'Centralized client profiles with credit terms, open quotations, and receivable balances.',
        metrics: [
          { label: 'Active Clients', value: '5', context: '100% verified CR', tone: 'cyan' },
          { label: 'Open Quotations', value: '4', context: 'QAR 218,500 pipeline', tone: 'indigo' },
          { label: 'Receivables Current', value: 'QAR 142,000', context: '3 open invoices', tone: 'emerald' },
          { label: 'Retention Rate', value: '96%', context: 'Repeat accounts', tone: 'amber' },
        ],
        chartTitle: 'Revenue Contribution by Client (QAR k)',
        chartUnit: 'QAR k',
        chartData: [
          { label: 'Al-Jameh', value: 480 },
          { label: 'Gulf Freight', value: 390 },
          { label: 'Maritime', value: 310 },
          { label: 'Oryx Group', value: 185 },
          { label: 'Pearl Dev', value: 115 },
        ],
        tableHeaders: ['Client Account', 'Active Projects & Terms', 'YTD Billed', 'Account Status'],
        rows: [
          { id: 'CL-01', primary: 'Al-Jameh Holdings W.L.L.', secondary: '2 Active Projects · Net 30', category: 'Enterprise', amountOrMetric: 'QAR 480,000', status: 'Active', statusTone: 'emerald' },
          { id: 'CL-02', primary: 'Gulf Freight & Logistics', secondary: '1 Active Project · Net 45', category: 'Logistics', amountOrMetric: 'QAR 390,000', status: 'Active', statusTone: 'cyan' },
        ],
      },
    ],
  },
  {
    id: 'sales-finance',
    name: 'Sales & Finance',
    badge: '4 · 3',
    badgeTone: 'indigo',
    accent: 'indigo',
    explorerGroup: 'commercial-projects',
    tagline: 'Customer quotations, commercial invoices, and proforma billing tied to project delivery.',
    outcome: 'Convert approved customer quotations into proforma and tax invoices in one click.',
    subModules: [
      {
        id: 'sf-quotations',
        name: 'Customer Quotations',
        badge: '4',
        badgeTone: 'indigo',
        headline: 'Customer Quotations Pipeline (4 Active)',
        summary: 'Prepare itemized commercial quotations with margin checks and 1-click conversion to Proforma or Invoice.',
        metrics: [
          { label: 'Open Quotations', value: '4', context: 'Sent to clients', tone: 'indigo' },
          { label: 'Pipeline Value', value: 'QAR 218,500', context: 'Weighted 72%', tone: 'cyan' },
          { label: 'Avg Turnaround', value: '1.8 Days', context: 'Quote to approval', tone: 'emerald' },
          { label: 'Expiring Soon', value: '1 Quote', context: 'Valid until Dec 12', tone: 'amber' },
        ],
        chartTitle: 'Quotation Value by Stage (QAR k)',
        chartUnit: 'QAR k',
        chartData: [
          { label: 'Drafted', value: 42 },
          { label: 'Sent', value: 94 },
          { label: 'Negotiation', value: 82.5 },
          { label: 'Won MTD', value: 165 },
        ],
        tableHeaders: ['Quote & Client', 'Validity & Terms', 'Quote Total', 'Stage'],
        rows: [
          { id: 'QT-401', primary: 'QT-2026-401 · Oryx Facilities', secondary: 'Annual MEP Maintenance · 14 Lines', category: 'Valid Dec 18', amountOrMetric: 'QAR 82,500', status: 'Client Review', statusTone: 'indigo' },
          { id: 'QT-402', primary: 'QT-2026-402 · Pearl Developers', secondary: 'HVAC Chiller Overhaul · Net 30', category: 'Valid Dec 12', amountOrMetric: 'QAR 64,000', status: 'Follow-Up', statusTone: 'amber' },
          { id: 'QT-403', primary: 'QT-2026-403 · Al-Jameh Holdings', secondary: 'Phase 2 Cabling Add-On', category: 'Valid Dec 24', amountOrMetric: 'QAR 48,000', status: 'Approved', statusTone: 'emerald' },
        ],
      },
      {
        id: 'sf-invoices',
        name: 'Invoices',
        badge: '3',
        badgeTone: 'emerald',
        headline: 'Commercial Invoices & Collections (3 Open)',
        summary: 'Track issued commercial invoices, partial milestone receipts, and aging schedules.',
        metrics: [
          { label: 'Open Invoices', value: '3', context: 'QAR 142,000 due', tone: 'emerald' },
          { label: 'Collected MTD', value: 'QAR 294,000', context: '94% on schedule', tone: 'cyan' },
          { label: 'Avg DSO', value: '24 Days', context: 'Net 30 terms', tone: 'indigo' },
          { label: 'Overdue > 30d', value: '0', context: 'Clean receivables', tone: 'emerald' },
        ],
        chartTitle: 'Monthly Invoiced Revenue (QAR k)',
        chartUnit: 'QAR k',
        chartData: [
          { label: 'Sep', value: 240 },
          { label: 'Oct', value: 278 },
          { label: 'Nov', value: 312 },
          { label: 'Dec', value: 336 },
        ],
        tableHeaders: ['Invoice & Client', 'Project Link', 'Amount (QAR)', 'Collection'],
        rows: [
          { id: 'INV-901', primary: 'INV-2026-901 · Al-Jameh Holdings', secondary: 'West Bay Fitout · Milestone 4', category: 'Due Dec 19', amountOrMetric: 'QAR 72,000', status: 'Issued', statusTone: 'emerald' },
          { id: 'INV-902', primary: 'INV-2026-902 · Gulf Freight', secondary: 'Lusail Logistics · Progress Bill', category: 'Due Dec 26', amountOrMetric: 'QAR 45,000', status: 'Issued', statusTone: 'cyan' },
          { id: 'INV-903', primary: 'INV-2026-903 · Maritime Services', secondary: 'Electrical Switchgear Supply', category: 'Due Dec 30', amountOrMetric: 'QAR 25,000', status: 'Sent', statusTone: 'indigo' },
        ],
      },
      {
        id: 'sf-proforma',
        name: 'Proforma Invoices',
        headline: 'Proforma Invoices & Advance Requests',
        summary: 'Issue mobilization and advance proforma bills prior to final commercial tax invoice generation.',
        metrics: [
          { label: 'Issued Proformas', value: '6', context: 'YTD mobilization', tone: 'cyan' },
          { label: 'Converted to INV', value: '5 / 6', context: '83% conversion', tone: 'emerald' },
          { label: 'Pending Advance', value: 'QAR 36,000', context: '1 awaiting deposit', tone: 'amber' },
          { label: 'Ledger Impact', value: 'Non-Posting', context: 'Posts on final INV', tone: 'indigo' },
        ],
        chartTitle: 'Proforma Conversion Funnel',
        chartUnit: 'Docs',
        chartData: [
          { label: 'Issued', value: 6 },
          { label: 'Deposit Paid', value: 5 },
          { label: 'Invoiced', value: 5 },
        ],
        tableHeaders: ['Proforma Ref', 'Client & Purpose', 'Deposit Amount', 'Conversion'],
        rows: [
          { id: 'PF-211', primary: 'PF-2026-211 · Pearl Developers', secondary: '30% Mobilization Advance', category: 'Pending Wire', amountOrMetric: 'QAR 36,000', status: 'Awaiting Deposit', statusTone: 'amber' },
          { id: 'PF-210', primary: 'PF-2026-210 · Al-Jameh Holdings', secondary: '40% Equipment Procurement', category: 'Converted INV-901', amountOrMetric: 'QAR 72,000', status: 'Converted', statusTone: 'emerald' },
        ],
      },
    ],
  },
  {
    id: 'purchase-mgmt',
    name: 'Purchase Management',
    badge: '11 low',
    badgeTone: 'amber',
    accent: 'emerald',
    explorerGroup: 'commercial-projects',
    tagline: 'Purchase requests, PO approvals, low-stock inventory alerts, vendor bills, and 3-way matching.',
    outcome: 'Catch low inventory across 11 SKUs early and enforce 3-way PO-to-Invoice matching.',
    subModules: [
      {
        id: 'pm-requests',
        name: 'Purchase Requests',
        headline: 'Purchase Requests Queue',
        summary: 'Site and warehouse purchase requests routed by cost threshold before issuing formal POs.',
        metrics: [
          { label: 'Open Requests', value: '4', context: 'Linked to 11 low SKUs', tone: 'cyan' },
          { label: 'Est. Total', value: 'QAR 38,400', context: 'Within project BOQ', tone: 'indigo' },
          { label: 'Auto-Triggered', value: '2', context: 'From min-stock rules', tone: 'amber' },
          { label: 'Approval SLA', value: '3.2 hrs', context: 'Average turnaround', tone: 'emerald' },
        ],
        chartTitle: 'Requests by Cost Center (QAR k)',
        chartUnit: 'QAR k',
        chartData: [
          { label: 'West Bay', value: 16.5 },
          { label: 'Lusail', value: 12.4 },
          { label: 'Workshop', value: 9.5 },
        ],
        tableHeaders: ['Request & Scope', 'Linked Project', 'Estimated Cost', 'Approval'],
        rows: [
          { id: 'PRQ-108', primary: 'Circuit Breakers & Distribution Boards', secondary: 'Restock Low Inventory Batch', category: 'West Bay Fitout', amountOrMetric: 'QAR 16,500', status: 'Approved for PO', statusTone: 'emerald' },
          { id: 'PRQ-109', primary: 'Industrial Conduit & Cable Trays', secondary: 'Site Material Call-Off', category: 'Lusail Yard', amountOrMetric: 'QAR 12,400', status: 'Pending Manager', statusTone: 'amber' },
        ],
      },
      {
        id: 'pm-orders',
        name: 'Purchase Orders',
        badge: 'PO',
        badgeTone: 'emerald',
        headline: 'Approved Purchase Orders (PO)',
        summary: 'Issue formal Purchase Orders with supplier delivery schedules and direct GRN receipt tracking.',
        metrics: [
          { label: 'Active POs', value: '9', context: 'QAR 118,600 committed', tone: 'emerald' },
          { label: 'On-Time Delivery', value: '94%', context: 'Vendor scorecard', tone: 'cyan' },
          { label: 'Pending GRN', value: '3 POs', context: 'Arriving this week', tone: 'amber' },
          { label: 'Matched to Bill', value: '6 POs', context: '3-way verified', tone: 'indigo' },
        ],
        chartTitle: 'Weekly PO Issuance (QAR k)',
        chartUnit: 'QAR k',
        chartData: [
          { label: 'Wk 1', value: 28 },
          { label: 'Wk 2', value: 34 },
          { label: 'Wk 3', value: 24 },
          { label: 'Wk 4', value: 32.6 },
        ],
        tableHeaders: ['PO Number & Vendor', 'Delivery Window', 'PO Value', 'Fulfillment'],
        rows: [
          { id: 'PO-552', primary: 'PO-2026-552 · Doha Cables W.L.L.', secondary: 'Armored LV Feeder Reels', category: 'Dec 06 ETA', amountOrMetric: 'QAR 32,600', status: 'In Transit', statusTone: 'cyan' },
          { id: 'PO-551', primary: 'PO-2026-551 · Al-Binaa Industrial', secondary: 'Safety & Site Hardware', category: 'Delivered', amountOrMetric: 'QAR 24,500', status: 'GRN Complete', statusTone: 'emerald' },
        ],
      },
      {
        id: 'pm-inventory',
        name: 'Inventory',
        badge: '11 low',
        badgeTone: 'amber',
        headline: 'Stock Inventory & Low-Stock Radar (11 Low)',
        summary: 'Real-time warehouse stock levels flagging 11 SKUs below minimum reorder thresholds.',
        metrics: [
          { label: 'Low-Stock Alerts', value: '11 SKUs', context: 'Below reorder point', tone: 'amber' },
          { label: 'Total Active SKUs', value: '148', context: 'Across 2 warehouses', tone: 'cyan' },
          { label: 'Stock Valuation', value: 'QAR 264,900', context: 'Weighted average', tone: 'indigo' },
          { label: 'Auto-PR Ready', value: '11', context: '1-click replenish', tone: 'emerald' },
        ],
        chartTitle: 'Stock Health Distribution (SKUs)',
        chartUnit: 'SKUs',
        chartData: [
          { label: 'Optimal', value: 121 },
          { label: 'Low Stock', value: 11 },
          { label: 'On Order', value: 16 },
        ],
        tableHeaders: ['SKU & Material', 'Available vs Min', 'Unit Value', 'Stock Alert'],
        rows: [
          { id: 'INV-SKU-1', primary: 'Schneider 63A 3-Phase Breaker', secondary: '4 pcs left · Min threshold: 15 pcs', category: 'Warehouse A', amountOrMetric: 'QAR 320 / pc', status: 'Low Stock', statusTone: 'rose' },
          { id: 'INV-SKU-2', primary: 'Cat6A Shielded Patch Box (305m)', secondary: '2 boxes left · Min threshold: 8', category: 'Warehouse A', amountOrMetric: 'QAR 680 / box', status: 'Low Stock', statusTone: 'amber' },
          { id: 'INV-SKU-3', primary: 'Galvanized Unistrut Channel 3m', secondary: '9 lengths left · Min threshold: 25', category: 'Yard B', amountOrMetric: 'QAR 54 / len', status: 'Low Stock', statusTone: 'amber' },
        ],
      },
      {
        id: 'pm-vendors',
        name: 'Vendors & Suppliers',
        headline: 'Approved Vendors & Suppliers Ledger',
        summary: 'Manage supplier contracts, delivery lead times, credit limits, and price comparison history.',
        metrics: [
          { label: 'Approved Suppliers', value: '24', context: 'CR & Tax verified', tone: 'emerald' },
          { label: 'Payables Current', value: 'QAR 84,200', context: 'Within Net 30', tone: 'indigo' },
          { label: 'Top On-Time Rate', value: '97.2%', context: 'Doha Cables W.L.L.', tone: 'cyan' },
          { label: 'Avg Lead Time', value: '3.4 Days', context: 'Local Qatar stock', tone: 'amber' },
        ],
        chartTitle: 'Top Vendor Spend Share (QAR k)',
        chartUnit: 'QAR k',
        chartData: [
          { label: 'Doha Cables', value: 48 },
          { label: 'Al-Binaa', value: 39 },
          { label: 'Gulf Spares', value: 26 },
          { label: 'Oryx Tools', value: 19 },
        ],
        tableHeaders: ['Supplier & Specialty', 'Payment Terms', 'MTD Spend', 'Rating'],
        rows: [
          { id: 'VS-01', primary: 'Doha Cables & Switchgear W.L.L.', secondary: 'Electrical · 97% On-Time', category: 'Net 30', amountOrMetric: 'QAR 48,200', status: 'Preferred', statusTone: 'emerald' },
          { id: 'VS-02', primary: 'Al-Binaa Industrial Trading', secondary: 'Civil & Hardware · 94% On-Time', category: 'Net 30', amountOrMetric: 'QAR 39,400', status: 'Verified', statusTone: 'cyan' },
        ],
      },
      {
        id: 'pm-matching',
        name: 'Invoices & Matching',
        badge: '1',
        badgeTone: 'rose',
        headline: 'Supplier Invoices & 3-Way Matching (1 Variance)',
        summary: 'Verify vendor bills against PO pricing and GRN quantities before releasing finance payment.',
        metrics: [
          { label: 'Pending Match', value: '1', context: 'Price variance check', tone: 'rose' },
          { label: '3-Way Matched MTD', value: '18', context: 'Zero overbilling', tone: 'emerald' },
          { label: 'Blocked Variance', value: 'QAR 1,240', context: 'Flagged automatically', tone: 'amber' },
          { label: 'TallyPrime Ready', value: '100%', context: 'Auto-voucher queue', tone: 'indigo' },
        ],
        chartTitle: '3-Way Matching Outcomes (MTD)',
        chartUnit: 'Bills',
        chartData: [
          { label: 'Exact Match', value: 18 },
          { label: 'Variance Held', value: 1 },
          { label: 'Scheduled Pay', value: 14 },
        ],
        tableHeaders: ['Vendor Invoice & PO', 'Discrepancy Check', 'Billed Amount', 'Match State'],
        rows: [
          { id: 'VM-01', primary: 'BILL-7741 vs PO-2026-548', secondary: 'Gulf Fleet Spares · +QAR 1,240 unit rate diff', category: 'Qty Matched', amountOrMetric: 'QAR 14,940', status: '1 Review Held', statusTone: 'rose' },
          { id: 'VM-02', primary: 'BILL-7739 vs PO-2026-551', secondary: 'Al-Binaa Industrial · Exact PO & GRN match', category: '100% Match', amountOrMetric: 'QAR 24,500', status: 'Approved to Pay', statusTone: 'emerald' },
        ],
      },
    ],
  },
];

export const VERTICAL_SOLUTIONS: VerticalSolution[] = [
  {
    id: 'procurement-sales',
    index: '01',
    name: 'Procurement & Sales Management Software',
    sector: 'Trading, Distribution & Supply Chain',
    accent: 'cyan',
    tagline: 'End-to-end PR-to-LPO purchasing paired with multi-channel sales orders and live stock sync.',
    description:
      'Unify vendor RFQ comparisons, purchase approvals, sales quotations, delivery notes, and real-time warehouse stock across branches.',
    capabilities: [
      'PR-to-LPO approval lifecycle with budget gates',
      'Vendor bidding & comparative quotation matrix',
      'Sales orders, proforma & commercial invoicing',
      'Real-time multi-warehouse stock synchronization',
    ],
    workflowSteps: [
      { step: 'Purchase Requisition', detail: 'Site or sales team raises PR with budget check' },
      { step: 'Vendor Bidding & LPO', detail: 'Compare 3 supplier quotes and issue signed LPO' },
      { step: 'GRN & Stock Sync', detail: 'Receive goods and update available warehouse SKUs' },
      { step: 'Sales Order & Invoice', detail: 'Convert customer quote to delivery note & invoice' },
    ],
    sampleMetrics: [
      { label: 'Quote-to-Order Speed', value: '3.2× faster' },
      { label: 'Stock Sync Latency', value: 'Real-time' },
    ],
    sampleRecordTitle: 'Sample Trading Pipeline',
    sampleRows: [
      { col1: 'RFQ-412 · Steel Valves', col2: '3 Vendor Bids', col3: 'QAR 42,800', status: 'LPO Issued' },
      { col1: 'SO-908 · Gulf Build Co.', col2: '18 Line Items', col3: 'QAR 67,400', status: 'Dispatched' },
    ],
  },
  {
    id: 'tallyprime',
    index: '02',
    name: 'TallyPrime Accounting Solution',
    sector: 'Finance & Statutory Accounting Integration',
    accent: 'indigo',
    tagline: 'Bidirectional TallyPrime ledger and voucher synchronization with audit-ready statements.',
    description:
      'Eliminate double-entry bookkeeping by syncing ERP payroll, petty cash, LPO bills, and sales invoices directly into TallyPrime.',
    capabilities: [
      'Seamless TallyPrime XML / API voucher synchronization',
      'Auto-mapped Cost Centers, Ledgers & Tax Groups',
      'P&L, Balance Sheet & Trial Balance alignment',
      'Audit-ready voucher trails & reconciliation logs',
    ],
    workflowSteps: [
      { step: 'ERP Transaction', detail: 'Approve Payroll, LPO bill, or Sales Invoice' },
      { step: 'Ledger Mapping', detail: 'Auto-match Cost Center, Bank, and Payable ledgers' },
      { step: 'TallyPrime Sync', detail: 'Push verified Payment, Receipt & Journal vouchers' },
      { step: 'Audit Statements', detail: 'Reconcile Trial Balance and tax schedules instantly' },
    ],
    sampleMetrics: [
      { label: 'Manual Re-Entry', value: '0 vouchers' },
      { label: 'Ledger Reconciliation', value: '100% matched' },
    ],
    sampleRecordTitle: 'Sample TallyPrime Sync Queue',
    sampleRows: [
      { col1: 'JV-2026-12 · Dec Payroll', col2: '47 Cost Lines', col3: 'QAR 426,820', status: 'Synced' },
      { col1: 'PV-884 · Al-Binaa LPO', col2: 'Creditors Ledger', col3: 'QAR 24,500', status: 'Verified' },
    ],
  },
  {
    id: 'garage',
    index: '03',
    name: 'Garage Business Management',
    sector: 'Automotive Workshops & Fleet Service Centers',
    accent: 'amber',
    tagline: 'Digital job cards, service bay scheduling, mechanic assignment, and spare parts billing.',
    description:
      'Run high-throughput automotive workshops with VIN/plate intake, estimator approvals, technician time tracking, and parts inventory.',
    capabilities: [
      'Digital job cards with photo inspection & VIN lookup',
      'Live service bay scheduling & mechanic assignment',
      'Spare parts stock deduction & OEM part lookup',
      'Customer estimates, WhatsApp approvals & billing',
    ],
    workflowSteps: [
      { step: 'Vehicle Check-In', detail: 'Capture plate, odometer, and 18-point inspection' },
      { step: 'Bay & Mechanic', detail: 'Assign Bay 1–8 and certified technician shift' },
      { step: 'Parts & Estimate', detail: 'Reserve spare parts and send customer quote' },
      { step: 'QA & Gate Pass', detail: 'Collect invoice payment and release vehicle' },
    ],
    sampleMetrics: [
      { label: 'Bay Utilization', value: '92% peak' },
      { label: 'Estimate Approval', value: '18 min avg' },
    ],
    sampleRecordTitle: 'Sample Workshop Floor',
    sampleRows: [
      { col1: 'JC-3104 · Land Cruiser', col2: 'Bay 02 · Brakes', col3: 'QAR 3,450', status: 'In Service' },
      { col1: 'JC-3105 · Hilux Fleet', col2: 'Bay 04 · 40k PM', col3: 'QAR 1,680', status: 'Ready' },
    ],
  },
  {
    id: 'recruitment',
    index: '04',
    name: 'Recruitment Management',
    sector: 'Talent Acquisition & Staffing Agencies',
    accent: 'rose',
    tagline: 'Structured applicant tracking, interview scorecards, offer approvals, and Day-1 onboarding.',
    description:
      'Move candidates seamlessly from job requisition to signed offer and automatic Employee Directory + Visa Requisition creation.',
    capabilities: [
      'Kanban applicant tracking & CV parsing pipeline',
      'Multi-panel interview scheduling & scorecards',
      'Salary band-checked offer approval workflows',
      '1-click handover into HR & Visa Requisitions',
    ],
    workflowSteps: [
      { step: 'Job Requisition', detail: 'Approve headcount budget and CTC grade band' },
      { step: 'ATS Pipeline', detail: 'Screen CVs and track technical shortlist stages' },
      { step: 'Panel Scorecards', detail: 'Standardized rating rubrics across interviewers' },
      { step: 'Offer & Onboarding', detail: 'Issue offer letter and trigger Visa + HR profile' },
    ],
    sampleMetrics: [
      { label: 'Time-to-Offer', value: '14 days' },
      { label: 'Onboarding Handoff', value: '1-click sync' },
    ],
    sampleRecordTitle: 'Sample Active Hiring Requisitions',
    sampleRows: [
      { col1: 'REQ-19 · Civil QC Eng', col2: '14 Applicants', col3: '3 Finalists', status: 'Interviews' },
      { col1: 'REQ-22 · Fleet Tech', col2: '9 Applicants', col3: '1 Offer Out', status: 'Offer Sent' },
    ],
  },
  {
    id: 'manpower',
    index: '05',
    name: 'Manpower Supply & Client Management Software',
    sector: 'Contract Staffing, MEP & Facility Contractors',
    accent: 'emerald',
    tagline: 'Manage client contracts, worker deployment rosters, timesheets, and margin-accurate billing.',
    description:
      'Track deployed trade workers across client sites, capture hourly/daily timesheets, and generate client invoices alongside worker WPS payroll.',
    capabilities: [
      'Client master contracts & rate-card matrices',
      'Site deployment rosters & trade allocation',
      'Site-approved timesheets (regular + OT hours)',
      'Automated client billing vs worker cost margins',
    ],
    workflowSteps: [
      { step: 'Client Contract', detail: 'Define hourly/monthly bill rates by trade category' },
      { step: 'Worker Deployment', detail: 'Assign certified crew to client site roster' },
      { step: 'Timesheet Capture', detail: 'Verify daily attendance and client sign-off' },
      { step: 'Billing & WPS', detail: 'Issue client invoice and run worker payroll together' },
    ],
    sampleMetrics: [
      { label: 'Billing Leakage', value: '0% missed hrs' },
      { label: 'Margin Visibility', value: 'Per site / client' },
    ],
    sampleRecordTitle: 'Sample Client Deployment Roster',
    sampleRows: [
      { col1: 'CL-04 · Lusail Infra', col2: '28 Electricians', col3: 'QAR 112,000', status: 'Billed MTD' },
      { col1: 'CL-07 · Port Logistics', col2: '14 Riggers', col3: 'QAR 54,600', status: 'Roster Live' },
    ],
  },
  {
    id: 'contracts',
    index: '06',
    name: 'Contract & Project Management',
    sector: 'Construction, Engineering & EPC Firms',
    accent: 'indigo',
    tagline: 'BOQ budget controls, project milestones, variation orders, and real-time margin health.',
    description:
      'Connect site procurement, manpower costs, and milestone progress claims to safeguard profitability across every contract.',
    capabilities: [
      'BOQ line-item budgets vs actual committed cost',
      'Milestone tracking & progress payment certificates',
      'Variation Order (VO) approvals & scope logs',
      'Live project profitability & timeline health alerts',
    ],
    workflowSteps: [
      { step: 'BOQ & Baseline', detail: 'Import Bill of Quantities and milestone schedule' },
      { step: 'Cost Commitment', detail: 'Link LPOs, petty cash, and labor hours to job codes' },
      { step: 'Variation Orders', detail: 'Track client-approved scope changes & pricing' },
      { step: 'IPC & Margin', detail: 'Generate Interim Payment Certificates and P&L' },
    ],
    sampleMetrics: [
      { label: 'Cost Variance Alert', value: 'Real-time' },
      { label: 'VO Traceability', value: '100% logged' },
    ],
    sampleRecordTitle: 'Sample Contract Cost Ledger',
    sampleRows: [
      { col1: 'PRJ-102 · MEP Fitout', col2: '68% Complete', col3: '+18.4% Margin', status: 'On Schedule' },
      { col1: 'PRJ-105 · Warehouse B', col2: 'VO #03 Pending', col3: 'QAR 184,000', status: 'VO Review' },
    ],
  },
  {
    id: 'real-estate',
    index: '07',
    name: 'Real Estate Management Software',
    sector: 'Property Portfolios, Towers & Compound Operators',
    accent: 'cyan',
    tagline: 'Unit inventory, bilingual lease agreements, rent/cheque schedules, and maintenance tickets.',
    description:
      'Automate residential and commercial portfolio operations from lease renewal alerts and PDC cheque tracking to tenant maintenance SLAs.',
    capabilities: [
      'Building, floor & unit occupancy visual register',
      'Lease agreements with expiry & escalation rules',
      'Rent schedules, PDC cheque & payment tracking',
      'Tenant self-service portal & maintenance dispatch',
    ],
    workflowSteps: [
      { step: 'Unit & Lease', detail: 'Onboard property unit and generate lease contract' },
      { step: 'Rent & PDCs', detail: 'Schedule monthly rent, cheques, and VAT/service fees' },
      { step: 'Tenant Portal', detail: 'Tenants view receipts and log maintenance requests' },
      { step: 'Facility Dispatch', detail: 'Assign technician and track resolution costs' },
    ],
    sampleMetrics: [
      { label: 'Rent Collection Rate', value: '98.6% on time' },
      { label: 'Ticket SLA', value: '< 4 hrs dispatch' },
    ],
    sampleRecordTitle: 'Sample Property Portfolio',
    sampleRows: [
      { col1: 'Pearl Tower B · #1402', col2: 'Lease -> Nov 27', col3: 'QAR 11,500/mo', status: 'Paid Dec' },
      { col1: 'Al Sadd Villa #08', col2: 'HVAC Ticket #91', col3: 'QAR 18,000/mo', status: 'Tech Assigned' },
    ],
  },
  {
    id: 'customised',
    index: '08',
    name: 'Customised Software',
    sector: 'Enterprise Tailored Workflows & Integrations',
    accent: 'rose',
    tagline: 'Bespoke business logic, external API integrations, legacy migrations, and custom permissions.',
    description:
      'When off-the-shelf software falls short, our engineering team extends TalentCrest with custom modules, biometric/ERP connectors, and bespoke reports.',
    capabilities: [
      'Tailor-made approval engines & industry workflows',
      'REST/Webhook integrations (Bank, GPS, Biometrics)',
      'Legacy Excel/Access/ERP data migration & cleanup',
      'Granular role-based access & custom executive BI',
    ],
    workflowSteps: [
      { step: 'Discovery Blueprint', detail: 'Map bespoke rules, user roles, and external APIs' },
      { step: 'Rapid Prototyping', detail: 'Validate interactive screens with your operations team' },
      { step: 'Legacy Migration', detail: 'Cleanse and import historical records safely' },
      { step: 'Dedicated Rollout', detail: 'Deploy on cloud or private server with SLA support' },
    ],
    sampleMetrics: [
      { label: 'Custom Module SLA', value: '2–4 wks' },
      { label: 'Code Ownership', value: 'Enterprise grade' },
    ],
    sampleRecordTitle: 'Sample Bespoke Integrations',
    sampleRows: [
      { col1: 'Hikvision / ZKTeco Sync', col2: 'Live Attendance API', col3: '4 Sites', status: 'Production' },
      { col1: 'Custom Weighbridge ERP', col2: 'Truck Scale -> LPO', col3: '120 logs/day', status: 'Live Bridge' },
    ],
  },
  {
    id: 'website-creation',
    index: '09',
    name: 'Customised Website Creation',
    sector: 'Corporate Portals, Client Hubs & Web Apps',
    accent: 'cyan',
    tagline: 'High-definition brand websites, career portals, bilingual Arabic/English UX, and live ERP-connected lead funnels.',
    description:
      'Design and engineer bespoke company websites, recruitment career portals, real estate property showcases, and customer ordering sites integrated directly with your TalentCrest ERP.',
    capabilities: [
      'Custom responsive UI/UX & bilingual English/Arabic layouts',
      'Live ERP integration (Recruitment jobs, Real Estate units, Sales quotes)',
      'SEO architecture, analytics & high-speed cloud deployment',
      'Lead capture forms routed straight into CRM & email notifications',
    ],
    workflowSteps: [
      { step: 'Brand & Wireframe', detail: 'Design tailored visual identity, sitemap, and page UX' },
      { step: 'Custom Engineering', detail: 'Build responsive frontend with interactive modules & animations' },
      { step: 'ERP API Bridge', detail: 'Sync live vacancies, unit availability, or inquiry forms with ERP' },
      { step: 'Launch & SEO', detail: 'Deploy custom domain, SSL, speed optimization & analytics' },
    ],
    sampleMetrics: [
      { label: 'Delivery Timeline', value: '2–3 wks' },
      { label: 'ERP Lead Sync', value: 'Real-time' },
    ],
    sampleRecordTitle: 'Sample Web Delivery Milestones',
    sampleRows: [
      { col1: 'Corporate + Career Portal', col2: 'Linked to Recruitment ATS', col3: 'EN / AR', status: 'Live Domain' },
      { col1: 'Property & Inquiry Showcase', col2: 'Real Estate Unit Feed', col3: '99/100 Perf', status: 'Production' },
    ],
  },
];

export interface ComparisonRow {
  capability: string;
  spreadsheets: string;
  coreSuite: string;
  enterpriseBundle: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    capability: 'Employee Directory, DCF & Leave',
    spreadsheets: 'Manual Excel sheets; delayed exit sign-offs',
    coreSuite: 'Unified staff directory, DCF locks & auto leave accruals',
    enterpriseBundle: 'Full HR + Recruitment ATS + Multi-Entity Org Charts',
  },
  {
    capability: 'Payroll, WPS & EOSB Gratuity',
    spreadsheets: 'Error-prone bank CSV edits & manual gratuity math',
    coreSuite: '1-click WPS SIF validation & Law 14 EOSB engine',
    enterpriseBundle: 'Multi-entity WPS + Biometric live clock + TallyPrime sync',
  },
  {
    capability: 'Compliance & Expiring Documents',
    spreadsheets: 'Missed QID / Istimara renewals & penalty risk',
    coreSuite: '90/60/30-day radar (16 active alerts) & AI HR letters',
    enterpriseBundle: 'Custom PRO workflows + automated bilingual letter packs',
  },
  {
    capability: 'Finance, Petty Cash & Procurement',
    spreadsheets: 'Paper receipts & disconnected LPO trackers',
    coreSuite: 'PR-to-LPO lifecycle, QAR petty cash & period closures',
    enterpriseBundle: 'Full Procurement & Sales + TallyPrime 2-way voucher sync',
  },
  {
    capability: 'Industry Vertical Operations',
    spreadsheets: 'Separate disconnected apps per department',
    coreSuite: 'Fleet register & company asset custody tracking',
    enterpriseBundle: 'Garage, Manpower, Real Estate, Contracts or Customised builds',
  },
];
