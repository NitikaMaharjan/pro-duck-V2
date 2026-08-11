import { fetchUserDetails } from "@server/controllers/auth.controller";
import { withErrorHandling } from "@server/utils/withErrorHandling";

export const GET = withErrorHandling(fetchUserDetails);
