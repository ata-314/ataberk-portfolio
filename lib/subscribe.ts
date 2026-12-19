import { createHash, randomBytes } from "node:crypto";

// Tokens of the sign-up links: the mail carries the token, the table its hash.
export const newToken = () => randomBytes(24).toString("base64url");
export const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");
export const TOKEN = /^[A-Za-z0-9_-]{20,64}$/;

// The sign-up works only where a database and a mailbox are configured.
export const subscribeOn = () => Boolean(process.env.DATABASE_URL && process.env.SMTP_USER && process.env.SMTP_PASS);
