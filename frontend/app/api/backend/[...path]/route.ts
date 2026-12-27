import { ApiError } from '@/lib/api/core/api-error';
import { jsonError } from '@/lib/api/core/http-error-response';
import { proxyBackendRequest } from '@/lib/api/server/backend-proxy';

export const runtime = 'nodejs';

type RouteContext = {
  params: Promise<{ path: string[] }>;
};

async function handler(request: Request, context: RouteContext): Promise<Response> {
  try {
    const { path } = await context.params;
    return await proxyBackendRequest(request, path);
  } catch (error) {
    if (error instanceof ApiError) {
      const status =
        error.kind === 'timeout' ? 504 :
        error.kind === 'configuration' ? 500 :
        error.kind === 'network' ? 502 :
        error.status ?? 502;

      return jsonError(status, {
        code: error.code,
        message: error.message,
        fieldErrors: error.fieldErrors,
      });
    }

    if (error instanceof Error && error.name === 'TimeoutError') {
      return jsonError(504, { code: 'GATEWAY_TIMEOUT' });
    }

    return jsonError(502, { code: 'BAD_GATEWAY' });
  }
}

export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const PATCH = handler;
export const DELETE = handler;
