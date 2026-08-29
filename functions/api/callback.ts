interface Env {
  GITHUB_CLIENT_ID?: string;
  GITHUB_CLIENT_SECRET?: string;
}

export const onRequestGet: PagesFunction<Env> = async (context) => {
  const { request, env } = context;
  const url = new URL(request.url);

  const code = url.searchParams.get('code');
  const clientId = env.GITHUB_CLIENT_ID;
  const clientSecret = env.GITHUB_CLIENT_SECRET;

  if (!code) {
    return createErrorHtml('Authorization code was not provided.');
  }

  if (!clientId || !clientSecret) {
    return createErrorHtml('Missing GITHUB_CLIENT_ID or GITHUB_CLIENT_SECRET in environment.');
  }

  try {
    // Exchange code for access token with GitHub
    const tokenResponse = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'User-Agent': 'Modern-Blog-Cloudflare-DecapCMS',
      },
      body: JSON.stringify({
        client_id: clientId,
        client_secret: clientSecret,
        code,
      }),
    });

    const tokenData = (await tokenResponse.json()) as {
      access_token?: string;
      error?: string;
      error_description?: string;
    };

    if (tokenData.error || !tokenData.access_token) {
      return createErrorHtml(
        tokenData.error_description || tokenData.error || 'Failed to obtain access token from GitHub.'
      );
    }

    // Success response for Decap CMS popup handshake
    const successPayload = JSON.stringify({
      token: tokenData.access_token,
      provider: 'github',
    });

    const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Authorizing...</title>
    <style>
      body {
        font-family: system-ui, -apple-system, sans-serif;
        display: flex;
        align-items: center;
        justify-content: center;
        height: 100vh;
        margin: 0;
        background-color: #0f172a;
        color: #f8fafc;
      }
      .card {
        text-align: center;
        padding: 2rem;
        border-radius: 1rem;
        background: #1e293b;
        box-shadow: 0 10px 25px rgba(0,0,0,0.3);
      }
      .spinner {
        width: 36px;
        height: 36px;
        border: 3px solid rgba(255,255,255,0.2);
        border-top-color: #6366f1;
        border-radius: 50%;
        animation: spin 1s linear infinite;
        margin: 0 auto 1rem;
      }
      @keyframes spin { to { transform: rotate(360deg); } }
    </style>
  </head>
  <body>
    <div class="card">
      <div class="spinner"></div>
      <p>Authorization successful! Connecting to Decap CMS...</p>
    </div>
    <script>
      (function () {
        function sendMessage(message) {
          if (window.opener) {
            window.opener.postMessage(message, '*');
          }
        }

        const authPayload = ${successPayload};

        function receiveMessage(event) {
          sendMessage('authorization:github:success:' + JSON.stringify(authPayload));
          window.removeEventListener('message', receiveMessage, false);
          setTimeout(function() { window.close(); }, 500);
        }

        window.addEventListener('message', receiveMessage, false);
        sendMessage('authorizing:github');
      })();
    </script>
  </body>
</html>`;

    return new Response(html, {
      status: 200,
      headers: { 'Content-Type': 'text/html; charset=utf-8' },
    });
  } catch (err) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown server error during OAuth exchange';
    return createErrorHtml(errorMsg);
  }
};

function createErrorHtml(message: string): Response {
  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Authorization Failed</title>
    <style>
      body {
        font-family: system-ui, -apple-system, sans-serif;
        display: flex;
        align-items: center;
        justify-content: center;
        height: 100vh;
        margin: 0;
        background-color: #0f172a;
        color: #f8fafc;
      }
      .card {
        text-align: center;
        padding: 2rem;
        border-radius: 1rem;
        background: #1e293b;
        border: 1px solid #ef4444;
        max-width: 400px;
      }
    </style>
  </head>
  <body>
    <div class="card">
      <h2 style="color: #ef4444; margin-top: 0;">Authorization Error</h2>
      <p style="font-size: 0.9rem; color: #cbd5e1;">${escapeHtml(message)}</p>
    </div>
    <script>
      (function () {
        if (window.opener) {
          window.opener.postMessage('authorization:github:error:${escapeJs(message)}', '*');
        }
        setTimeout(function() { window.close(); }, 3000);
      })();
    </script>
  </body>
</html>`;

  return new Response(html, {
    status: 400,
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function escapeJs(str: string): string {
  return str.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '\\"');
}
