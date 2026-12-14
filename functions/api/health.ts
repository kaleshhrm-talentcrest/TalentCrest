interface CloudflareEnv {
  RESEND_API_KEY?: string;
}

export const onRequestGet = async ({ env }: { env: CloudflareEnv }): Promise<Response> => {
  const apiKey = (env.RESEND_API_KEY || '').trim().replace(/^["']|["']$/g, '');
  return new Response(
    JSON.stringify({
      status: 'ok',
      service: 'talentcrest-erp-showcase',
      runtime: 'cloudflare-pages',
      emailConfigured: Boolean(apiKey),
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
