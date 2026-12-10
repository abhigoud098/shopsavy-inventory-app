import type { NextRequest } from "next/server";
import { getAuthSession } from "@/backend/auth/require-auth";
import type { AuthTokenPayload } from "@/backend/auth/jwt.service";
import { fail } from "@/backend/common/response";

export interface GuardContext<TParams = Record<string, string>> {
  params?: Promise<TParams>;
  user: AuthTokenPayload;
}

export interface AuthGuardOptions {
  roles?: string[];
}

export function withAuthGuard<TParams = Record<string, string>>(
  handler: (
    request: NextRequest,
    context: GuardContext<TParams>
  ) => Promise<Response> | Response,
  options?: AuthGuardOptions
) {
  return async (
    request: NextRequest,
    routeContext?: { params?: Promise<TParams> }
  ) => {
    const session = await getAuthSession();
    if (!session) {
      return fail("Unauthorized", 401);
    }

    if (options?.roles && !options.roles.includes(session.role)) {
      return fail("Forbidden: insufficient role permissions", 403);
    }

    return handler(request, {
      params: routeContext?.params,
      user: session,
    });
  };
}
