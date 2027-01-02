import { Router } from "express";
import crypto from "node:crypto";
import { z } from "zod";
import { Prisma } from "@prisma/client";
import {
  loginSchema,
  signupSchema,
  type AuthDTO,
} from "@eleos/shared";
import { prisma } from "../lib/prisma";
import { AppError } from "../lib/errors";
import {
  clearSessionCookie,
  hashPassword,
  setSessionCookie,
  signSession,
  verifyPassword,
} from "../lib/auth";
import { asyncH, parse } from "../middleware/validate";
import { requireAuth } from "../middleware/requireAuth";
import { toBusinessDTO, toUserDTO } from "../mappers";
import { sendPasswordResetEmail } from "../lib/mailer";
import { env } from "../lib/env";

export const authRouter = Router();

async function loadAuthContext(userId: string, businessId: string): Promise<AuthDTO> {
  const [user, business] = await Promise.all([
    prisma.user.findFirst({ where: { id: userId, business_id: businessId } }),
    prisma.business.findFirst({ where: { id: businessId } }),
  ]);

  if (!user || !business) {
    throw new AppError("Your account is no longer available.", 401, "UNAUTHORIZED");
  }

  return { user: toUserDTO(user), business: await toBusinessDTO(business) };
}

/**
 * Signup creates the Business and its owner User in a single transaction —
 * a half-registered account (business without owner, or the reverse) is
 * never observable.
 */
authRouter.post(
  "/signup",
  asyncH(async (req, res) => {
    const gatewayBody = (
      req as unknown as { apiGateway?: { event?: { body?: unknown } } }
    ).apiGateway?.event?.body;
    const body = req.body as Record<string, unknown> | undefined;
    const hasSignupShape =
      body !== null &&
      typeof body === "object" &&
      "business" in body &&
      "user" in body;
    const input = parse(
      signupSchema,
      hasSignupShape ? body : gatewayBody ?? req.body,
    );

    const existing = await prisma.user.findUnique({
      where: { email: input.user.email },
      select: { id: true },
    });
    if (existing) {
      throw new AppError(
        "An account with that email already exists. Try signing in instead.",
        409,
        "EMAIL_TAKEN",
        { field: "user.email" },
      );
    }

    const passwordHash = await hashPassword(input.user.password);

    try {
      const result = await prisma.$transaction(async (tx) => {
        const business = await tx.business.create({
          data: {
            name: input.business.name,
            email: input.business.email ?? input.user.email,
            phone: input.business.phone ?? null,
            address: input.business.address ?? null,
            currency: input.business.currency ?? "NGN",
            number_prefix: input.business.number_prefix || "ES",
          },
        });

        const user = await tx.user.create({
          data: {
            business_id: business.id,
            full_name: input.user.full_name,
            email: input.user.email,
            password_hash: passwordHash,
            phone: input.user.phone ?? null,
            role: "owner",
          },
        });

        return { user, business };
      });

      setSessionCookie(
        res,
        signSession({
          userId: result.user.id,
          businessId: result.business.id,
          role: "owner",
          email: result.user.email,
        }),
      );

      res.status(201).json({
        user: toUserDTO(result.user),
        business: await toBusinessDTO(result.business),
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2002"
      ) {
        throw new AppError(
          "An account with that email already exists.",
          409,
          "EMAIL_TAKEN",
        );
      }
      throw error;
    }
  }),
);

authRouter.post(
  "/login",
  asyncH(async (req, res) => {
    const gatewayBody = (
      req as unknown as { apiGateway?: { event?: { body?: unknown } } }
    ).apiGateway?.event?.body;
    const body = req.body as Record<string, unknown> | undefined;
    const hasLoginShape =
      body !== null &&
      typeof body === "object" &&
      "email" in body &&
      "password" in body;
    const input = parse(
      loginSchema,
      hasLoginShape ? body : gatewayBody ?? req.body,
    );

    const user = await prisma.user.findUnique({ where: { email: input.email } });
    // Same error for unknown email and wrong password: never reveal which.
    const valid = user ? await verifyPassword(input.password, user.password_hash) : false;
    if (!user || !valid) {
      throw new AppError("Incorrect email or password.", 401, "INVALID_CREDENTIALS");
    }

    setSessionCookie(
      res,
      signSession({
        userId: user.id,
        businessId: user.business_id,
        role: user.role,
        email: user.email,
      }),
    );

    res.json(await loadAuthContext(user.id, user.business_id));
  }),
);

const forgotPasswordSchema = z.object({
  email: z.string().trim().email().max(254).transform((value) => value.toLowerCase()),
});

const resetPasswordSchema = z.object({
  token: z.string().trim().min(32).max(200),
  password: z.string().min(8, "Password must be at least 8 characters").max(200),
});

/**
 * Password recovery never reveals whether an email is registered. The token
 * is random, stored only as a SHA-256 hash, expires after 30 minutes and is
 * consumed atomically when used.
 */
authRouter.post(
  "/forgot-password",
  asyncH(async (req, res) => {
    const input = parse(forgotPasswordSchema, req.body);
    const user = await prisma.user.findUnique({
      where: { email: input.email },
      select: { id: true, email: true },
    });

    if (user) {
      const token = crypto.randomBytes(32).toString("base64url");
      const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
      const expiresAt = new Date(Date.now() + 30 * 60 * 1000);

      await prisma.user.update({
        where: { id: user.id },
        data: {
          password_reset_token_hash: tokenHash,
          password_reset_expires_at: expiresAt,
        },
      });

      const resetUrl = `${env.appUrl}/reset-password?token=${encodeURIComponent(token)}`;
      try {
        await sendPasswordResetEmail(user.email, resetUrl);
      } catch (error) {
        await prisma.user.update({
          where: { id: user.id },
          data: {
            password_reset_token_hash: null,
            password_reset_expires_at: null,
          },
        });
        // eslint-disable-next-line no-console
        console.error("[auth] password reset email delivery failed:", error);
        throw new AppError(
          "Password recovery email is temporarily unavailable. Please try again later.",
          503,
          "EMAIL_UNAVAILABLE",
        );
      }
    }

    res.json({
      message: "If an account exists for that email, a password reset link has been sent.",
    });
  }),
);

authRouter.post(
  "/reset-password",
  asyncH(async (req, res) => {
    const input = parse(resetPasswordSchema, req.body);
    const tokenHash = crypto.createHash("sha256").update(input.token).digest("hex");
    const user = await prisma.user.findFirst({
      where: {
        password_reset_token_hash: tokenHash,
        password_reset_expires_at: { gt: new Date() },
      },
      select: { id: true },
    });

    if (!user) {
      throw new AppError(
        "This password reset link is invalid or has expired. Request a new one.",
        400,
        "RESET_TOKEN_INVALID",
      );
    }

    const passwordHash = await hashPassword(input.password);
    await prisma.$transaction(async (tx) => {
      const claimed = await tx.user.updateMany({
        where: {
          id: user.id,
          password_reset_token_hash: tokenHash,
          password_reset_expires_at: { gt: new Date() },
        },
        data: {
          password_hash: passwordHash,
          password_reset_token_hash: null,
          password_reset_expires_at: null,
        },
      });
      if (claimed.count !== 1) {
        throw new AppError(
          "This password reset link is invalid or has expired. Request a new one.",
          400,
          "RESET_TOKEN_INVALID",
        );
      }
    });

    res.json({ message: "Your password has been reset. You can now sign in." });
  }),
);

authRouter.post(
  "/logout",
  asyncH(async (_req, res) => {
    clearSessionCookie(res);
    res.json({ ok: true });
  }),
);

authRouter.get(
  "/me",
  requireAuth,
  asyncH(async (req, res) => {
    const auth = req.auth!;
    res.json(await loadAuthContext(auth.userId, auth.businessId));
  }),
);
