"use client"

import { useForm } from "@tanstack/react-form"
import { useMutation } from "convex/react"
import { HandshakeIcon } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
	Credenza,
	CredenzaBody,
	CredenzaContent,
	CredenzaHeader,
	CredenzaTitle,
	CredenzaTrigger,
} from "@/components/ui/credenza"
import { Field, FieldGroup, FieldLabel, FieldSeparator } from "@/components/ui/field"
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select"
import { api } from "@/convex/_generated/api"
import { addresses_array, professions_array } from "@/convex/schema"
import { toTitleCase } from "@/lib/utils"

type Profession = (typeof professions_array)[number]
type Address = (typeof addresses_array)[number]

export function PartnerApplicationForm() {
	const apply = useMutation(api.partner.apply)
	const [open, setOpen] = useState(false)

	const form = useForm({
		defaultValues: {
			profession: "" as Profession | "",
			address: "" as Address | "",
		},
		onSubmit: async ({ value }) => {
			try {
				await apply({
					profession: value.profession as Profession,
					address: value.address as Address,
				})
				toast.success("Partner application submitted successfully")
				setOpen(false)
				form.reset()
			} catch (error) {
				toast.error(`Error applying for partner: ${error}`)
				console.error("Error applying for partner:", error)
			}
		},
	})

	return (
		<Credenza open={open} onOpenChange={setOpen}>
			<CredenzaTrigger asChild>
				<Button variant="secondary" size="sm">
					<HandshakeIcon />
					Become a Partner
				</Button>
			</CredenzaTrigger>

			<CredenzaContent>
				<CredenzaHeader>
					<CredenzaTitle>Apply to Become Partner</CredenzaTitle>
				</CredenzaHeader>

				<CredenzaBody>
					<form
						onSubmit={(e) => {
							e.preventDefault()
							e.stopPropagation()
							form.handleSubmit()
						}}
					>
						<FieldGroup>
							{/* Professions */}
							<form.Field
								name="profession"
								validators={{
									onChange: ({ value }) => (!value ? "Please select a profession" : undefined),
								}}
							>
								{(field) => (
									<Field>
										<FieldLabel htmlFor="profession">Profession</FieldLabel>
										<Select
											value={field.state.value}
											onValueChange={(value) => field.handleChange(value as Profession)}
										>
											<SelectTrigger id="profession">
												<SelectValue placeholder="Profession" />
											</SelectTrigger>

											<SelectContent>
												{professions_array.map((p) => (
													<SelectItem key={p} value={p}>
														{toTitleCase(p)}
													</SelectItem>
												))}
											</SelectContent>
										</Select>
										{field.state.meta.errors.length > 0 && (
											<p className="text-destructive text-sm">{field.state.meta.errors[0]}</p>
										)}
									</Field>
								)}
							</form.Field>

							{/* Address */}
							<form.Field
								name="address"
								validators={{
									onChange: ({ value }) => (!value ? "Please select an address" : undefined),
								}}
							>
								{(field) => (
									<Field>
										<FieldLabel htmlFor="address">Address</FieldLabel>
										<Select
											value={field.state.value}
											onValueChange={(value) => field.handleChange(value as Address)}
										>
											<SelectTrigger id="address">
												<SelectValue placeholder="Address" />
											</SelectTrigger>

											<SelectContent>
												{addresses_array.map((a) => (
													<SelectItem key={a} value={a}>
														{toTitleCase(a)}
													</SelectItem>
												))}
											</SelectContent>
										</Select>
										{field.state.meta.errors.length > 0 && (
											<p className="text-destructive text-sm">{field.state.meta.errors[0]}</p>
										)}
									</Field>
								)}
							</form.Field>

							<FieldSeparator />

							<Field orientation="horizontal">
								<form.Subscribe selector={(state) => [state.canSubmit, state.isSubmitting]}>
									{([canSubmit, isSubmitting]) => (
										<Button type="submit" disabled={!canSubmit || isSubmitting}>
											{isSubmitting ? "Submitting..." : "Submit"}
										</Button>
									)}
								</form.Subscribe>
							</Field>

							<FieldSeparator />
						</FieldGroup>
					</form>
				</CredenzaBody>
			</CredenzaContent>
		</Credenza>
	)
}
