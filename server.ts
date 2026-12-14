import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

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

const inquiries: StoredInquiry[] = [];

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

function getNotificationRecipient(): string {
  const configured = cleanEnvSecret(process.env.DEMO_NOTIFICATION_EMAIL);
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(configured)) {
    return configured;
  }
  return 'talentcrestmanagement@gmail.com';
}

interface DeliveryResult {
  delivered: boolean;
  reason?: string;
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
  const resp = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    signal: AbortSignal.timeout(8000),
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
}

async function notifyDemoBooking(record: StoredInquiry): Promise<DeliveryResult> {
  const recipient = getNotificationRecipient();
  const resendApiKey = cleanEnvSecret(process.env.RESEND_API_KEY);
  const rawCustomFrom = cleanEnvSecret(process.env.RESEND_FROM_EMAIL);
  const customFrom = isValidFromAddress(rawCustomFrom) ? rawCustomFrom : '';
  const defaultSandboxFrom = 'TalentCrest Demo Desk <onboarding@resend.dev>';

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

  if (!resendApiKey) {
    console.info(
      `[Demo Booking Notification Skipped: RESEND_API_KEY not configured] ref=${record.referenceId} company=${record.companyName}`
    );
    return { delivered: false, reason: 'missing_api_key' };
  }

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
      console.info(
        `Custom RESEND_FROM_EMAIL rejected (${result.status}), falling back to default sender.`
      );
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
      if (result.status === 403) {
        console.error(
          `[Hint] Resend sandbox sender (onboarding@resend.dev) can only send to the Resend account owner's email. Verify a domain in Resend + set RESEND_FROM_EMAIL, or use a RESEND_API_KEY created under ${recipient}.`
        );
      }
      return {
        delivered: false,
        reason: result.status === 403 ? 'sender_domain_unverified' : `provider_error_${result.status}`,
      };
    }

    console.info(`[Demo Booking Notification Sent] ref=${record.referenceId} company=${record.companyName}`);
    return { delivered: true };
  } catch (err) {
    console.error('Demo notification network error:', err);
    return { delivered: false, reason: 'network_error' };
  }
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
  const hasCustom = verticalSolutions.includes('website-creation') || verticalSolutions.includes('customised');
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
        hasCompliance ? 'WPS payroll rules & Labour Law No. 14 EOSB setup' : 'Core workflow configuration',
        hasTally ? 'TallyPrime bidirectional ledger & voucher mapping' : 'Opening balances & vendor/asset registers',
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

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      status: 'ok',
      service: 'talentcrest-erp-showcase',
      emailConfigured: Boolean(cleanEnvSecret(process.env.RESEND_API_KEY)),
    });
  });

  app.post('/api/demo-requests', async (req: Request, res: Response) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      if (!body || typeof body !== 'object') {
        res.status(400).json({ error: 'Invalid request payload.' });
        return;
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
        res.status(400).json({ error: 'Please enter your company name.' });
        return;
      }
      if (contactName.length < 2) {
        res.status(400).json({ error: 'Please enter a contact name.' });
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail)) {
        res.status(400).json({ error: 'Please provide a valid work email address.' });
        return;
      }
      if (phone.length < 6) {
        res.status(400).json({ error: 'Please enter a valid phone or WhatsApp number.' });
        return;
      }
      if (coreModules.length === 0 && verticalSolutions.length === 0) {
        res.status(400).json({ error: 'Select at least one ERP module or specialized solution.' });
        return;
      }

      const country = ALLOWED_COUNTRIES.has(countryRaw) ? countryRaw : 'Qatar';
      const teamSize = ALLOWED_TEAM_SIZES.has(teamSizeRaw) ? teamSizeRaw : '51–200';
      const currency = ALLOWED_CURRENCIES.has(currencyRaw) ? currencyRaw : 'QAR';
      const deployment = ALLOWED_DEPLOYMENTS.has(deploymentRaw) ? deploymentRaw : 'Cloud SaaS';

      const plan = buildRolloutPlan(coreModules, verticalSolutions, teamSize, deployment);
      const referenceId = `TC-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

      const record: StoredInquiry = {
        referenceId,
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

      if (inquiries.length >= 200) {
        inquiries.shift();
      }
      inquiries.push(record);
      const delivery = await notifyDemoBooking(record);

      res.status(201).json({
        message: delivery.delivered
          ? 'Tailored ERP proposal brief generated and demo notification sent.'
          : 'Tailored ERP proposal brief generated.',
        emailDelivered: delivery.delivered,
        deliveryReason: delivery.delivered ? undefined : delivery.reason,
        receipt: record,
      });
    } catch (err) {
      console.error('Demo request processing error:', err);
      res.status(500).json({ error: 'Unable to process booking right now. Please retry.' });
    }
  });

  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'API route not found.' });
  });

  app.use((err: unknown, req: Request, res: Response, next: NextFunction) => {
    if (req.path.startsWith('/api')) {
      const isSyntaxErr = err instanceof SyntaxError && 'body' in err;
      res
        .status(isSyntaxErr ? 400 : 500)
        .json({ error: isSyntaxErr ? 'Invalid JSON payload.' : 'Internal server error.' });
      return;
    }
    next(err);
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`TalentCrest ERP Showcase server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
