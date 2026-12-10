import { NextRequest } from "next/server";
import { withAuthGuard } from "@/backend/guards/auth.guard";
import { ok, fail } from "@/backend/common/response";
import { getSummaryReport } from "@/backend/reports/reports.service";
import { listActivityLogs } from "@/backend/audit/audit.service";

export const dynamic = "force-dynamic";

export const GET = withAuthGuard(async (request: NextRequest) => {
  try {
    const storeId = request.nextUrl.searchParams.get("storeId") || undefined;
    const [summary, activityLogs] = await Promise.all([
      getSummaryReport({ storeId }),
      listActivityLogs(50),
    ]);
    return ok({ summary, activityLogs });
  } catch (error) {
    return fail(error, 500);
  }
});
