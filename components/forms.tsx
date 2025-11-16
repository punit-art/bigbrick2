"use client"

import { useForm } from "@tanstack/react-form"
import { useMutation } from "convex/react"
import { ChevronDownIcon, HandshakeIcon, PlusIcon } from "lucide-react"
import { useRouter } from "next/navigation"
import * as React from "react"
import { toast } from "sonner"
import { z } from "zod/mini"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card"
import {
	Credenza,
	CredenzaBody,
	CredenzaContent,
	CredenzaHeader,
	CredenzaTitle,
	CredenzaTrigger,
	CredenzaFooter,
} from "@/components/ui/credenza"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select"
import { api } from "@/convex/_generated/api"
import { addresses_array, professions_array } from "@/convex/schema"
import { authClient } from "@/lib/auth-client"
import { toTitleCase } from "@/lib/utils"

type Profession = (typeof professions_array)[number]
type Address = (typeof addresses_array)[number]

const serviceSchema = z.object({
	profession: z.enum(professions_array, "Please select a profession"),
	address: z.enum(addresses_array, "Please select an address"),
	date: z.string().check(z.minLength(1, "Please select a date")),
})

const partnerSchema = z.object({
	profession: z.enum(professions_array, "Please select a profession"),
	address: z.enum(addresses_array, "Please select an address"),
})

export function ServiceRequestForm() {
	const [open, setOpen] = React.useState(false)
	const [popoverOpen, setPopoverOpen] = React.useState(false)
	const createService = useMutation(api.user.createService)

	const form = useForm({
		defaultValues: {
			profession: "" as Profession,
			address: "" as Address,
			date: "",
		},
		validators: { onSubmit: serviceSchema },
		onSubmit: async ({ value }) => {
			try {
				await createService({
					profession: value.profession,
					address: value.address,
					date: value.date,
				})

				setOpen(false)
				form.reset()
				toast.success("Service request created successfully")
			} catch (error) {
				toast.error("Failed to create service request. Please try again.")
				console.error("Error creating service:", error)
			}
		},
	})

	return (
		<Credenza open={open} onOpenChange={setOpen}>
			<CredenzaTrigger asChild>
				<Button size="sm">
					<PlusIcon /> Request Service
				</Button>
			</CredenzaTrigger>

			<CredenzaContent>
				<CredenzaHeader>
					<CredenzaTitle>Create a Service Request</CredenzaTitle>
				</CredenzaHeader>

				<CredenzaBody>
					<form
						id="service-request-form"
						onSubmit={(e) => {
							e.preventDefault()
							form.handleSubmit()
						}}
					>
						<FieldGroup>
							{/* Professions*/}
							<form.Field name="profession">
								{(field) => {
									const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid
									return (
										<Field data-invalid={isInvalid}>
											<FieldLabel htmlFor={field.name}>Profession</FieldLabel>
											<Select
												value={field.state.value}
												onValueChange={(value) => field.handleChange(value as Profession)}
											>
												<SelectTrigger id={field.name}>
													<SelectValue placeholder="Select profession" />
												</SelectTrigger>

												<SelectContent>
													{professions_array.map((p) => (
														<SelectItem key={p} value={p}>
															{toTitleCase(p)}
														</SelectItem>
													))}
												</SelectContent>
											</Select>

											{isInvalid && <FieldError errors={field.state.meta.errors} />}
										</Field>
									)
								}}
							</form.Field>

							{/*Address*/}
							<form.Field name="address">
								{(field) => {
									const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid

									return (
										<Field data-invalid={isInvalid}>
											<FieldLabel htmlFor={field.name}>Address</FieldLabel>
											<Select
												value={field.state.value}
												onValueChange={(value) => field.handleChange(value as Address)}
											>
												<SelectTrigger id={field.name}>
													<SelectValue placeholder="Select address" />
												</SelectTrigger>

												<SelectContent>
													{addresses_array.map((a) => (
														<SelectItem key={a} value={a}>
															{toTitleCase(a)}
														</SelectItem>
													))}
												</SelectContent>
											</Select>
											{isInvalid && <FieldError errors={field.state.meta.errors} />}
										</Field>
									)
								}}
							</form.Field>

							{/* Date */}
							<form.Field name="date">
								{(field) => {
									const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid

									return (
										<Field data-invalid={isInvalid}>
											<FieldLabel htmlFor={field.name}>Date</FieldLabel>

											<Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
												<PopoverTrigger asChild>
													<Button
														variant="outline"
														id={field.name}
														className="w-48 justify-between font-normal"
													>
														{field.state.value
															? new Date(field.state.value).toLocaleDateString()
															: "Select date"}
														<ChevronDownIcon />
													</Button>
												</PopoverTrigger>

												<PopoverContent className="w-auto overflow-hidden p-0" align="start">
													<Calendar
														mode="single"
														selected={field.state.value ? new Date(field.state.value) : undefined}
														captionLayout="dropdown"
														onSelect={(date) => {
															if (date) {
																field.handleChange(date.toISOString())
																setPopoverOpen(false)
															}
														}}
														disabled={{ before: new Date() }}
													/>
												</PopoverContent>
											</Popover>

											{isInvalid && <FieldError errors={field.state.meta.errors} />}
										</Field>
									)
								}}
							</form.Field>
						</FieldGroup>
					</form>
				</CredenzaBody>

				<CredenzaFooter>
					<form.Subscribe selector={(state) => [state.isSubmitting]}>
						{([isSubmitting]) => (
							<Button type="submit" form="service-request-form" disabled={isSubmitting}>
								{isSubmitting ? "Submitting..." : "Submit"}
							</Button>
						)}
					</form.Subscribe>
				</CredenzaFooter>
			</CredenzaContent>
		</Credenza>
	)
}

export function PartnerApplicationForm() {
	const apply = useMutation(api.partner.apply)
	const [open, setOpen] = React.useState(false)

	const form = useForm({
		defaultValues: {
			profession: "" as Profession,
			address: "" as Address,
		},
		validators: { onSubmit: partnerSchema },
		onSubmit: async ({ value }) => {
			try {
				await apply({
					profession: value.profession,
					address: value.address,
				})

				setOpen(false)
				form.reset()
				toast.success("Partner application submitted successfully")
			} catch (error) {
				toast.error("Failed to submit application. Please try again.")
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
						id="partner-application-form"
						onSubmit={(e) => {
							e.preventDefault()
							form.handleSubmit()
						}}
					>
						<FieldGroup>
							{/* Professions*/}
							<form.Field name="profession">
								{(field) => {
									const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid
									return (
										<Field data-invalid={isInvalid}>
											<FieldLabel htmlFor={field.name}>Profession</FieldLabel>
											<Select
												value={field.state.value}
												onValueChange={(value) => field.handleChange(value as Profession)}
											>
												<SelectTrigger id={field.name}>
													<SelectValue placeholder="Select profession" />
												</SelectTrigger>

												<SelectContent>
													{professions_array.map((p) => (
														<SelectItem key={p} value={p}>
															{toTitleCase(p)}
														</SelectItem>
													))}
												</SelectContent>
											</Select>
											{isInvalid && <FieldError errors={field.state.meta.errors} />}
										</Field>
									)
								}}
							</form.Field>

							{/*Address*/}
							<form.Field name="address">
								{(field) => {
									const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid
									return (
										<Field data-invalid={isInvalid}>
											<FieldLabel htmlFor={field.name}>Address</FieldLabel>

											<Select
												value={field.state.value}
												onValueChange={(value) => field.handleChange(value as Address)}
											>
												<SelectTrigger id={field.name}>
													<SelectValue placeholder="Select address" />
												</SelectTrigger>

												<SelectContent>
													{addresses_array.map((a) => (
														<SelectItem key={a} value={a}>
															{toTitleCase(a)}
														</SelectItem>
													))}
												</SelectContent>
											</Select>
											{isInvalid && <FieldError errors={field.state.meta.errors} />}
										</Field>
									)
								}}
							</form.Field>
						</FieldGroup>
					</form>
				</CredenzaBody>

				<CredenzaFooter>
					<form.Subscribe selector={(state) => [state.isSubmitting]}>
						{([isSubmitting]) => (
							<Button type="submit" form="partner-application-form" disabled={isSubmitting}>
								{isSubmitting ? "Submitting..." : "Submit"}
							</Button>
						)}
					</form.Subscribe>
				</CredenzaFooter>
			</CredenzaContent>
		</Credenza>
	)
}

const phoneSchema = z.object({
	phoneNumber: z
		.string()
		.check(
			z.minLength(10, "Phone number must be exactly 10 digits"),
			z.maxLength(10, "Phone number must be exactly 10 digits"),
		),
})
export function PhoneNumberForm() {
	const router = useRouter()

	const form = useForm({
		defaultValues: {
			phoneNumber: "",
		},
		validators: {
			onSubmit: phoneSchema,
		},

		onSubmit: async ({ value: { phoneNumber } }) => {
			try {
				await authClient.updateUser({ phoneNumber })
				router.refresh()
				toast.success("Phone number updated successfully")
			} catch (error) {
				toast.error("Failed to update phone number. Please try again.")
				console.error("Error updating phone number:", error)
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

				<CardContent>
					<form
						id="phone-number-form"
						onSubmit={(e) => {
							e.preventDefault()
							form.handleSubmit()
						}}
					>
						<FieldGroup>
							<form.Field name="phoneNumber">
								{(field) => {
									const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid

									return (
										<Field data-invalid={isInvalid}>
											<FieldLabel htmlFor={field.name}>Phone Number</FieldLabel>
											<Input
												id={field.name}
												name={field.name}
												type="tel"
												placeholder="9191831123"
												value={field.state.value}
												onBlur={field.handleBlur}
												onChange={(e) => {
													const value = e.target.value.replace(/\D/g, "")

													if (value.length <= 10) {
														field.handleChange(value)
													}
												}}
												aria-invalid={isInvalid}
												autoComplete="tel"
											/>

											{isInvalid && <FieldError errors={field.state.meta.errors} />}
										</Field>
									)
								}}
							</form.Field>
						</FieldGroup>
					</form>
				</CardContent>

				<CardFooter>
					<form.Subscribe selector={(state) => [state.isSubmitting]}>
						{([isSubmitting]) => (
							<Button
								type="submit"
								form="phone-number-form"
								disabled={isSubmitting}
								className="w-full"
							>
								{isSubmitting ? "Updating..." : "Continue"}
							</Button>
						)}
					</form.Subscribe>
				</CardFooter>
			</Card>
		</section>
	)
}
