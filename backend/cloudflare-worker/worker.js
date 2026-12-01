function jsonResponse(payload, status, origin) {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Vary': 'Origin'
  };
  if (origin) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Access-Control-Allow-Methods'] = 'POST, OPTIONS';
    headers['Access-Control-Allow-Headers'] = 'Content-Type';
  }
  return new Response(JSON.stringify(payload), { status, headers });
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const allowedOrigins = (env.ALLOWED_ORIGINS || '')
      .split(',')
      .map((value) => value.trim())
      .filter(Boolean);

    if (!allowedOrigins.includes(origin)) {
      return jsonResponse({ ok: false, error: 'origin_not_allowed' }, 403, '');
    }

    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: {
          'Access-Control-Allow-Origin': origin,
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
          'Vary': 'Origin'
        }
      });
    }
    if (new URL(request.url).pathname !== '/send-wish' || request.method !== 'POST') {
      return jsonResponse({ ok: false, error: 'not_found' }, 404, origin);
    }
    if (!env.APPS_SCRIPT_URL || !env.WISH_API_SECRET) {
      return jsonResponse({ ok: false, error: 'server_not_configured' }, 500, origin);
    }

    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).length > 1500000) {
      return jsonResponse({ ok: false, error: 'request_too_large' }, 413, origin);
    }

    let wish;
    try {
      wish = JSON.parse(rawBody);
    } catch {
      return jsonResponse({ ok: false, error: 'invalid_request' }, 400, origin);
    }

    const name = typeof wish.name === 'string' ? wish.name.trim() : '';
    const message = typeof wish.message === 'string' ? wish.message.trim() : '';
    const photo = typeof wish.photo === 'string' ? wish.photo : '';
    if (!name || name.length > 80 || !message || message.length > 4000) {
      return jsonResponse({ ok: false, error: 'invalid_request' }, 400, origin);
    }

    const form = new URLSearchParams({
      secret: env.WISH_API_SECRET,
      name,
      message,
      photo,
      clientIp: request.headers.get('CF-Connecting-IP') || ''
    });

    let upstream;
    try {
      upstream = await fetch(env.APPS_SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: form.toString()
      });
    } catch (error) {
      console.error('Apps Script request failed:', error);
      return jsonResponse({ ok: false, error: 'upstream_unavailable' }, 502, origin);
    }

    let result;
    try {
      result = await upstream.json();
    } catch {
      return jsonResponse({ ok: false, error: 'invalid_upstream_response' }, 502, origin);
    }
    if (!result.ok) {
      const status = result.error === 'rate_limited' ? 429
        : result.error === 'invalid_request' ? 400
          : result.error === 'server_not_configured' ? 500 : 502;
      return jsonResponse({ ok: false, error: result.error }, status, origin);
    }
    return jsonResponse({ ok: true }, 200, origin);
  }
};
