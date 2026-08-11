import { signup } from "@server/controllers/auth.controller";
import { withErrorHandling } from "@server/utils/withErrorHandling";

export const POST = withErrorHandling(signup);
