import {
  CurrentUserResponseSchema,
  ObtainTokenRequestSchema,
  TokenPairResponseSchema,
} from '@/contracts';
import { setAuthCookies } from '@/lib/api/server/auth-cookies';
import { jsonError } from '@/lib/api/core/http-error-response';
import {
  isSameOriginMutation,
  readJsonBody,
  relayResponse,
} from '@/lib/api/server/auth-route-utils';
import { getBackendBaseUrl } from '@/lib/api/server/server-config';

export const runtime = 'nodejs';

export async function POST(request: Request): Promise<Response> {
  if (!isSameOriginMutation(request)) {
    return jsonError(403, { code: 'FORBIDDEN' });
  }

  const input = ObtainTokenRequestSchema.safeParse(await readJsonBody(request));
  if (!input.success) {
    return jsonError(400, {
      code: 'AUTH_INVALID_LOGIN_PAYLOAD',
      fieldErrors: input.error.flatten().fieldErrors,
    });
  }

  try {
    const tokenResponse = await fetch(`${getBackendBaseUrl()}/api/auth/token/`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(input.data),
      cache: 'no-store',
      signal: AbortSignal.timeout(15_000),
    });

    if (!tokenResponse.ok) return relayResponse(tokenResponse);

    const tokens = TokenPairResponseSchema.safeParse(await tokenResponse.json());
    if (!tokens.success) return jsonError(502, { code: 'AUTH_INVALID_TOKEN_RESPONSE' });

    // Retrieve the current user before committing cookies. Access/refresh tokens
    // are never included in the response sent to browser JavaScript.
    const userResponse = await fetch(`${getBackendBaseUrl()}/api/accounts/me/`, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${tokens.data.access}`,
      },
      cache: 'no-store',
      signal: AbortSignal.timeout(15_000),
    });

    if (!userResponse.ok) return relayResponse(userResponse);

    const user = CurrentUserResponseSchema.safeParse(await userResponse.json());
    if (!user.success) return jsonError(502, { code: 'AUTH_INVALID_USER_RESPONSE' });

    await setAuthCookies(tokens.data);

    return Response.json(
      { user: user.data },
      { headers: { 'Cache-Control': 'no-store' } },
    );
  } catch (error) {
    if (error instanceof Error && error.name === 'TimeoutError') {
      return jsonError(504, { code: 'AUTH_SERVICE_TIMEOUT' });
    }
    return jsonError(502, { code: 'AUTH_SERVICE_UNAVAILABLE' });
  }
}
