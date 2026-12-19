import crypto from "node:crypto";
import { env } from "./env.js";

const secret = env.JWT_PRIVATE_KEY;
const APPLICATION_LINK_TTL_SECONDS = 90 * 24 * 60 * 60;
const encode = (value) => Buffer.from(JSON.stringify(value)).toString("base64url");
const signature = (payload) => crypto.createHmac("sha256", secret).update(payload).digest("base64url");

export const createApplicationLinkToken = ({ schoolId, type }) => {
  const normalizedType = type === "student" ? "student" : type === "teacher" ? "teacher" : null;
  const id = Number(schoolId);
  if (!normalizedType || !Number.isInteger(id) || id <= 0) throw new Error("Invalid application link context.");

  const issuedAt = Math.floor(Date.now() / 1000);
  const payload = encode({
    schoolId: id,
    type: normalizedType,
    version: 2,
    iat: issuedAt,
    exp: issuedAt + APPLICATION_LINK_TTL_SECONDS,
  });
  return `${payload}.${signature(payload)}`;
};

export const verifyApplicationLinkToken = (token, expectedType = null) => {
  try {
    if (typeof token !== "string" || token.length > 2048) return null;
    const [payload, suppliedSignature, extra] = token.split(".");
    if (!payload || !suppliedSignature || extra) return null;

    const expectedSignature = signature(payload);
    const left = Buffer.from(suppliedSignature, "base64url");
    const right = Buffer.from(expectedSignature, "base64url");
    if (left.length !== right.length || !crypto.timingSafeEqual(left, right)) return null;

    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    const now = Math.floor(Date.now() / 1000);
    if (data.version !== 2 || !Number.isInteger(data.schoolId) || data.schoolId <= 0) return null;
    if (!Number.isInteger(data.iat) || !Number.isInteger(data.exp)) return null;
    if (data.iat > now + 60 || data.exp <= now || data.exp <= data.iat) return null;
    if (data.exp - data.iat > APPLICATION_LINK_TTL_SECONDS) return null;
    if (!["student", "teacher"].includes(data.type)) return null;
    if (expectedType && data.type !== expectedType) return null;
    return data;
  } catch {
    return null;
  }
};
