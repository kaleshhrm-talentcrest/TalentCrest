interface CloudflareEnv {
  RESEND_API_KEY?: string;
  RESEND_FROM_EMAIL?: string;
  DEMO_NOTIFICATION_EMAIL?: string;
}

interface DemoRequestInput {
  companyName: string;
  contactName: string;
  workEmail: string;
  phone: string;
  country: string;
  industry: string;
  teamSize: string;
  currency: string;
  deployment: string;
  coreModules: string[];
  verticalSolutions: string[];
  notes: string;
}

interface StoredInquiry extends DemoRequestInput {
  referenceId: string;
  submittedAt: string;
  recommendedEdition: string;
  estimatedRolloutWeeks: number;
  phases: Array<{ phase: string; window: string; focus: string }>;
}

const ALLOWED_COUNTRIES = new Set(['Qatar', 'UAE', 'Kuwait', 'Oman', 'India', 'Other']);
const ALLOWED_TEAM_SIZES = new Set(['1–50', '51–200', '201–500', '500+']);
const ALLOWED_CURRENCIES = new Set(['QAR', 'AED', 'KWD', 'OMR', 'INR', 'SAR', 'USD']);
const ALLOWED_DEPLOYMENTS = new Set(['Cloud SaaS', 'Private Cloud / On-Premise']);
const ALLOWED_CORE_MODULES = new Set([
  'hr',
  'payroll',
  'assets',
  'procurement',
  'finance',
  'accounting',
  'vehicles',
  'compliance',
  'reports',
  'self-service',
  'projects-clients',
  'sales-finance',
  'purchase-mgmt',
]);
const ALLOWED_VERTICALS = new Set([
  'hr-payroll',
  'accounting-finance',
  'procurement-sales',
  'crm',
  'real-estate',
  'garage',
  'manpower',
  'fleet-management',
  'website-creation',
  'tallyprime',
  'recruitment',
  'contracts',
  'customised',
]);

function jsonResponse(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    },
  });
}

function cleanEnvSecret(value: string | undefined): string {
  return (value || '').trim().replace(/^["']|["']$/g, '');
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isValidFromAddress(value: string): boolean {
  if (!value) return false;
  const plainEmail = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
  const namedEmail = /^[^<>]+\s*<[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+>$/;
  return plainEmail.test(value) || namedEmail.test(value);
}

function getNotificationRecipient(env: CloudflareEnv): string {
  const configured = cleanEnvSecret(env.DEMO_NOTIFICATION_EMAIL);
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(configured)) {
    return configured;
  }
  return 'talentcrestmanagement@gmail.com';
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function sanitizeList(value: unknown, allowlist: Set<string>): string[] {
  if (!Array.isArray(value)) return [];
  const unique = new Set<string>();
  for (const item of value) {
    if (typeof item === 'string' && allowlist.has(item)) {
      unique.add(item);
    }
  }
  return Array.from(unique);
}

function generateReferenceId(): string {
  const bytes = new Uint8Array(3);
  crypto.getRandomValues(bytes);
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();
  return `TC-${hex}`;
}

function buildRolloutPlan(
  coreModules: string[],
  verticalSolutions: string[],
  teamSize: string,
  deployment: string
): {
  recommendedEdition: string;
  estimatedRolloutWeeks: number;
  phases: Array<{ phase: string; window: string; focus: string }>;
} {
  const totalScope = coreModules.length + verticalSolutions.length;
  const hasCustom =
    verticalSolutions.includes('website-creation') || verticalSolutions.includes('customised');
  const hasTally =
    verticalSolutions.includes('accounting-finance') ||
    verticalSolutions.includes('tallyprime') ||
    coreModules.includes('accounting');
  const hasCompliance =
    coreModules.includes('compliance') ||
    coreModules.includes('payroll') ||
    verticalSolutions.includes('hr-payroll');

  let baseWeeks = 2;
  if (totalScope >= 5) baseWeeks += 1;
  if (totalScope >= 9) baseWeeks += 1;
  if (teamSize === '201–500' || teamSize === '500+') baseWeeks += 1;
  if (hasCustom) baseWeeks += 2;
  if (deployment === 'Private Cloud / On-Premise') baseWeeks += 1;

  const recommendedEdition =
    hasCustom || verticalSolutions.length >= 2 || teamSize === '500+'
      ? 'Enterprise Suite + Tailored Vertical Bundle'
      : verticalSolutions.length === 1 || coreModules.length >= 5
        ? 'Growth Unified ERP Edition'
        : 'Core Operations Starter';

  const phases = [
    {
      phase: 'Phase 01',
      window: 'Week 1',
      focus: `Tenant provisioning (${deployment}), role permissions, and organization chart import`,
    },
    {
      phase: 'Phase 02',
      window: baseWeeks <= 3 ? 'Week 2' : 'Weeks 2–3',
      focus: [
        hasCompliance
          ? 'WPS payroll rules & Labour Law No. 14 EOSB setup'
          : 'Core workflow configuration',
        hasTally
          ? 'TallyPrime bidirectional ledger & voucher mapping'
          : 'Opening balances & vendor/asset registers',
      ].join(' · '),
    },
    {
      phase: 'Phase 03',
      window: `Week ${baseWeeks}`,
      focus: `${verticalSolutions.length > 0 ? 'Vertical solution UAT, ' : ''}team onboarding, and production go-live`,
    },
  ];

  return {
    recommendedEdition,
    estimatedRolloutWeeks: baseWeeks,
    phases,
  };
}

async function sendViaResend(
  apiKey: string,
  from: string,
  to: string,
  replyTo: string,
  subject: string,
  text: string,
  html: string
): Promise<{ ok: boolean; status: number; bodyText: string }> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const resp = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      signal: controller.signal,
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: replyTo,
        subject,
        text,
        html,
      }),
    });
    const bodyText = await resp.text();
    return { ok: resp.ok, status: resp.status, bodyText };
  } finally {
    clearTimeout(timer);
  }
}

async function notifyDemoBooking(
  record: StoredInquiry,
  env: CloudflareEnv
): Promise<{ delivered: boolean; reason?: string }> {
  const recipient = getNotificationRecipient(env);
  const resendApiKey = cleanEnvSecret(env.RESEND_API_KEY);
  const rawCustomFrom = cleanEnvSecret(env.RESEND_FROM_EMAIL);
  const customFrom = isValidFromAddress(rawCustomFrom) ? rawCustomFrom : '';
  const defaultSandboxFrom = 'TalentCrest Demo Desk <onboarding@resend.dev>';

  if (!resendApiKey) {
    return { delivered: false, reason: 'missing_api_key' };
  }

  const summaryLines = [
    `Reference: ${record.referenceId}`,
    `Company: ${record.companyName} (${record.country} | ${record.industry})`,
    `Contact: ${record.contactName} | ${record.workEmail} | ${record.phone}`,
    `Team Size: ${record.teamSize} | Currency: ${record.currency} | Deployment: ${record.deployment}`,
    `Recommended Edition: ${record.recommendedEdition} (${record.estimatedRolloutWeeks} weeks)`,
    `Core Suites (${record.coreModules.length}): ${record.coreModules.join(', ') || 'None'}`,
    `Vertical Solutions (${record.verticalSolutions.length}): ${record.verticalSolutions.join(', ') || 'None'}`,
    record.notes ? `Notes: ${record.notes}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;color:#0f172a;">
      <h2 style="margin:0 0 12px;color:#0891b2;">New TalentCrest Live Demo Booking (${escapeHtml(record.referenceId)})</h2>
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        <tr><td style="padding:6px 0;font-weight:bold;width:160px;">Company</td><td>${escapeHtml(record.companyName)}</td></tr>
        <tr><td style="padding:6px 0;font-weight:bold;">Country &amp; Industry</td><td>${escapeHtml(record.country)} · ${escapeHtml(record.industry)}</td></tr>
        <tr><td style="padding:6px 0;font-weight:bold;">Contact Person</td><td>${escapeHtml(record.contactName)}</td></tr>
        <tr><td style="padding:6px 0;font-weight:bold;">Work Email</td><td>${escapeHtml(record.workEmail)}</td></tr>
        <tr><td style="padding:6px 0;font-weight:bold;">Phone / WhatsApp</td><td>${escapeHtml(record.phone)}</td></tr>
        <tr><td style="padding:6px 0;font-weight:bold;">Scope</td><td>${escapeHtml(record.teamSize)} Staff · ${escapeHtml(record.currency)} · ${escapeHtml(record.deployment)}</td></tr>
        <tr><td style="padding:6px 0;font-weight:bold;">Core Suites (${record.coreModules.length})</td><td>${escapeHtml(record.coreModules.join(', ') || 'None')}</td></tr>
        <tr><td style="padding:6px 0;font-weight:bold;">Vertical Apps (${record.verticalSolutions.length})</td><td>${escapeHtml(record.verticalSolutions.join(', ') || 'None')}</td></tr>
        <tr><td style="padding:6px 0;font-weight:bold;">Edition &amp; Rollout</td><td>${escapeHtml(record.recommendedEdition)} (${record.estimatedRolloutWeeks} weeks)</td></tr>
        ${record.notes ? `<tr><td style="padding:6px 0;font-weight:bold;">Notes</td><td>${escapeHtml(record.notes)}</td></tr>` : ''}
      </table>
    </div>
  `.trim();

  const subject = `New TalentCrest Live Demo Booking — ${record.companyName} (${record.referenceId})`;
  const primaryFrom = customFrom || defaultSandboxFrom;

  try {
    let result = await sendViaResend(
      resendApiKey,
      primaryFrom,
      recipient,
      record.workEmail,
      subject,
      summaryLines,
      html
    );

    if (!result.ok && customFrom && customFrom !== defaultSandboxFrom) {
      result = await sendViaResend(
        resendApiKey,
        defaultSandboxFrom,
        recipient,
        record.workEmail,
        subject,
        summaryLines,
        html
      );
    }

    if (!result.ok) {
      console.error(`Resend API error (${result.status}):`, result.bodyText);
      return {
        delivered: false,
        reason: result.status === 403 ? 'sender_domain_unverified' : `provider_error_${result.status}`,
      };
    }

    return { delivered: true };
  } catch (err) {
    console.error('Demo notification network error:', err);
    return { delivered: false, reason: 'network_error' };
  }
}

export const onRequestOptions = async (): Promise<Response> => {
  return new Response(null, { status: 204 });
};

export const onRequestPost = async ({
  request,
  env,
}: {
  request: Request;
  env: CloudflareEnv;
}): Promise<Response> => {
  try {
    let body: Record<string, unknown> | undefined;
    try {
      body = (await request.json()) as Record<string, unknown>;
    } catch {
      return jsonResponse({ error: 'Invalid JSON payload.' }, 400);
    }

    if (!body || typeof body !== 'object') {
      return jsonResponse({ error: 'Invalid request payload.' }, 400);
    }

    const companyName = sanitizeText(body.companyName, 120);
    const contactName = sanitizeText(body.contactName, 100);
    const workEmail = sanitizeText(body.workEmail, 160).toLowerCase();
    const phone = sanitizeText(body.phone, 40);
    const countryRaw = sanitizeText(body.country, 40);
    const industry = sanitizeText(body.industry, 80) || 'General Enterprise';
    const teamSizeRaw = sanitizeText(body.teamSize, 20);
    const currencyRaw = sanitizeText(body.currency, 10);
    const deploymentRaw = sanitizeText(body.deployment, 40);
    const notes = sanitizeText(body.notes, 800);

    const coreModules = sanitizeList(body.coreModules, ALLOWED_CORE_MODULES);
    const verticalSolutions = sanitizeList(body.verticalSolutions, ALLOWED_VERTICALS);

    if (companyName.length < 2) {
      return jsonResponse({ error: 'Please enter your company name.' }, 400);
    }
    if (contactName.length < 2) {
      return jsonResponse({ error: 'Please enter a contact name.' }, 400);
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail)) {
      return jsonResponse({ error: 'Please provide a valid work email address.' }, 400);
    }
    if (phone.length < 6) {
      return jsonResponse({ error: 'Please enter a valid phone or WhatsApp number.' }, 400);
    }
    if (coreModules.length === 0 && verticalSolutions.length === 0) {
      return jsonResponse(
        { error: 'Select at least one ERP module or specialized solution.' },
        400
      );
    }

    const country = ALLOWED_COUNTRIES.has(countryRaw) ? countryRaw : 'Qatar';
    const teamSize = ALLOWED_TEAM_SIZES.has(teamSizeRaw) ? teamSizeRaw : '51–200';
    const currency = ALLOWED_CURRENCIES.has(currencyRaw) ? currencyRaw : 'QAR';
    const deployment = ALLOWED_DEPLOYMENTS.has(deploymentRaw) ? deploymentRaw : 'Cloud SaaS';

    const plan = buildRolloutPlan(coreModules, verticalSolutions, teamSize, deployment);
    const record: StoredInquiry = {
      referenceId: generateReferenceId(),
      submittedAt: new Date().toISOString(),
      companyName,
      contactName,
      workEmail,
      phone,
      country,
      industry,
      teamSize,
      currency,
      deployment,
      coreModules,
      verticalSolutions,
      notes,
      ...plan,
    };

    const delivery = await notifyDemoBooking(record, env);

    return jsonResponse(
      {
        message: delivery.delivered
          ? 'Tailored ERP proposal brief generated and demo notification sent.'
          : 'Tailored ERP proposal brief generated.',
        emailDelivered: delivery.delivered,
        deliveryReason: delivery.delivered ? undefined : delivery.reason,
        receipt: record,
      },
      201
    );
  } catch (err) {
    console.error('Demo request processing error:', err);
    return jsonResponse({ error: 'Unable to process booking right now. Please retry.' }, 500);
  }
};
