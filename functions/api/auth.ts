interface Env {
  GITHUB_CLIENT_ID?: string;
  GITHUB_CLIENT_SECRET?: string;
}

export const onRequestGet: PagesFunction<Env> = async (context) => {
  const { request, env } = context;
  const url = new URL(request.url);

  const clientId = env.GITHUB_CLIENT_ID;
  if (!clientId) {
    return new Response(
      JSON.stringify({
        error: 'Missing GITHUB_CLIENT_ID environment variable in Cloudflare Pages settings.',
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }

  const scope = url.searchParams.get('scope') || 'repo,user';
  const state = crypto.randomUUID();

  // Redirect to GitHub OAuth authorize URL
  const githubAuthUrl = new URL('https://github.com/login/oauth/authorize');
  githubAuthUrl.searchParams.set('client_id', clientId);
  githubAuthUrl.searchParams.set('scope', scope);
  githubAuthUrl.searchParams.set('state', state);

  return Response.redirect(githubAuthUrl.toString(), 302);
};
