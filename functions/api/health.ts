interface CloudflareEnv {
  RESEND_API_KEY?: string;
  RESEND_FROM_EMAIL?: string;
  DEMO_NOTIFICATION_EMAIL?: string;
}

export const onRequestGet = async ({ env }: { env: CloudflareEnv }): Promise<Response> => {
  const apiKey = (env.RESEND_API_KEY || '').trim().replace(/^["']|["']$/g, '');
  const recipient = (env.DEMO_NOTIFICATION_EMAIL || '').trim().replace(/^["']|["']$/g, '');
  const customFrom = (env.RESEND_FROM_EMAIL || '').trim().replace(/^["']|["']$/g, '');

  return new Response(
    JSON.stringify({
      status: 'ok',
      service: 'talentcrest-erp-showcase',
      runtime: 'cloudflare-pages',
      emailConfigured: Boolean(apiKey),
      recipientConfigured: Boolean(recipient),
      customFromConfigured: Boolean(customFrom),
    }),
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store',
      },
    }
  );
};
