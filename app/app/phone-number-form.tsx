"use client"

import { useForm } from "@tanstack/react-form"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { authClient } from "@/lib/auth-client"

export function PhoneNumberForm() {
	const form = useForm({
		defaultValues: {
			phoneNumber: "",
		},
		onSubmit: async ({ value }) => {
			try {
				await authClient.updateUser({ phoneNumber: value.phoneNumber })
				window.location.href = "/app"
			} catch (err) {
				toast.error("Failed to update phone number. Please try again.")
				console.error("Error updating phone number:", err)
			}
		},
	})

	return (
		<section className="myc grid place-items-center py-40!">
			<Card className="w-full max-w-md">
				<CardHeader className="text-center">
					<CardTitle className="text-xl">Complete Your Profile</CardTitle>
					<CardDescription>Please provide your 10-digit phone number to continue</CardDescription>
				</CardHeader>

				<form
					onSubmit={(e) => {
						e.preventDefault()
						e.stopPropagation()
						form.handleSubmit()
					}}
				>
					<CardContent>
						<FieldGroup>
							<form.Field
								name="phoneNumber"
								validators={{
									onChange: ({ value }) => {
										const cleaned = value.replace(/\D/g, "")
										if (cleaned.length === 0) return "Phone number is required"
										if (cleaned.length !== 10) return "Phone number must be exactly 10 digits"
										return undefined
									},
								}}
							>
								{(field) => (
									<Field>
										<FieldLabel htmlFor="phone">Phone Number</FieldLabel>
										<Field>
											<Input
												id="phone"
												type="tel"
												placeholder="1234567890"
												value={field.state.value}
												onChange={(e) => {
													const value = e.target.value.replace(/\D/g, "")
													if (value.length <= 10) {
														field.handleChange(value)
													}
												}}
												maxLength={10}
											/>
										</Field>
										{field.state.meta.errors.length > 0 && (
											<p className="text-destructive text-sm">{field.state.meta.errors[0]}</p>
										)}
										<p className="text-muted-foreground text-xs">
											Enter 10 digits only (no spaces, dashes, or special characters)
										</p>
									</Field>
								)}
							</form.Field>

							<Field orientation="horizontal">
								<form.Subscribe selector={(state) => [state.canSubmit, state.isSubmitting]}>
									{([canSubmit, isSubmitting]) => (
										<Button type="submit" disabled={!canSubmit || isSubmitting} className="w-full">
											{isSubmitting ? "Updating..." : "Continue"}
										</Button>
									)}
								</form.Subscribe>
							</Field>
						</FieldGroup>
					</CardContent>
				</form>
			</Card>
		</section>
	)
}
