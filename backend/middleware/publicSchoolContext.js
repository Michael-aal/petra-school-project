import { prisma, runWithSchoolContext } from "../config/db.js";
import { verifyApplicationLinkToken } from "../utils/applicationLinkToken.js";

const parseSchoolId = (value) => {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : null;
};

// Public application submissions use signed school links. Authenticated
// school-scoped users may also submit on behalf of their selected school.
export const requirePublicSchoolContext = (source = "body", expectedType = null) => async (req, res, next) => {
  const token = req[source]?.applicationToken || req.params?.token || req.query?.token;
  const tokenContext = token ? verifyApplicationLinkToken(token, expectedType) : null;
  if (token && !tokenContext) {
    return res.status(403).json({ success: false, message: "This application link is invalid or has the wrong application type." });
  }

  const authenticatedSchoolId = req.user
    ? parseSchoolId(req.schoolId ?? req.user.schoolId ?? req.user.selectedSchoolId)
    : null;

  // For typed public application routes, never trust a caller-supplied body
  // schoolId as a substitute for the signed link or trusted auth context.
  if (expectedType && !tokenContext && !authenticatedSchoolId) {
    return res.status(403).json({ success: false, message: "Open this form using the school's official application link." });
  }

  const requestedSchoolId = tokenContext?.schoolId
    || authenticatedSchoolId
    || (!expectedType ? parseSchoolId(req[source]?.schoolId) : null);

  if (!requestedSchoolId) {
    return res.status(400).json({ success: false, message: "A valid school context is required." });
  }

  if (!tokenContext && authenticatedSchoolId && Number(authenticatedSchoolId) !== requestedSchoolId) {
    return res.status(403).json({ success: false, message: "The requested school does not match your account." });
  }

  const school = await prisma.school.findFirst({
    where: { id: requestedSchoolId, isActive: true },
    select: { id: true },
  });
  if (!school) {
    return res.status(404).json({ success: false, message: "The selected school is not available." });
  }

  req.schoolId = school.id;
  req.applicationType = tokenContext?.type || null;
  return runWithSchoolContext(school.id, next);
};
