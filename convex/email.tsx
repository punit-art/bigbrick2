import "./polyfills"
import { Resend } from "@convex-dev/resend"
import { render } from "@react-email/components"

import { components } from "./_generated/api"
import { type ActionCtx } from "./_generated/server"
import ResetPasswordEmail from "./emails/resetPassword"
import VerifyEmail from "./emails/verifyEmail"

export const resend = new Resend(components.resend, {
	testMode: false,
})

export const sendEmailVerification = async (
	ctx: ActionCtx,
	{
		to,
		url,
	}: {
		to: string
		url: string
	},
) => {
	await resend.sendEmail(ctx, {
		from: "Accounts <accounts@bigbrick.in>",
		to,
		subject: "Verify your email address",
		html: await render(<VerifyEmail url={url} />),
	})
}

export const sendResetPassword = async (
	ctx: ActionCtx,
	{
		to,
		url,
	}: {
		to: string
		url: string
	},
) => {
	await resend.sendEmail(ctx, {
		from: "Accounts <accounts@bigbrick.in>",
		to,
		subject: "Reset your password",
		html: await render(<ResetPasswordEmail url={url} />),
	})
}
