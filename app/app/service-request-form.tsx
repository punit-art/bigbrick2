"use client"

import { useForm } from "@tanstack/react-form"
import { useMutation } from "convex/react"
import { ChevronDownIcon, PlusIcon } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
	Credenza,
	CredenzaBody,
	CredenzaContent,
	CredenzaHeader,
	CredenzaTitle,
	CredenzaTrigger,
} from "@/components/ui/credenza"
import { Field, FieldGroup, FieldLabel, FieldSeparator } from "@/components/ui/field"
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
import { toTitleCase } from "@/lib/utils"

type Profession = (typeof professions_array)[number]
type Address = (typeof addresses_array)[number]

export function ServiceRequestForm() {
	const [open, setOpen] = useState(false)
	const [popoverOpen, setPopoverOpen] = useState(false)
	const createService = useMutation(api.user.createService)

	const form = useForm({
		defaultValues: {
			profession: "" as Profession | "",
			address: "" as Address | "",
			date: undefined as Date | undefined,
		},
		onSubmit: async ({ value }) => {
			try {
				await createService({
					profession: value.profession as Profession,
					address: value.address as Address,
					date: value.date?.toISOString() || "",
				})
				toast.success("Service request created successfully")
				setOpen(false)
				form.reset()
			} catch (error) {
				toast.error(`Error creating service: ${error}`)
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

							{/* Date */}
							<form.Field
								name="date"
								validators={{
									onChange: ({ value }) => (!value ? "Please select a date" : undefined),
								}}
							>
								{(field) => (
									<Field>
										<FieldLabel htmlFor="service-date">Date</FieldLabel>

										<Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
											<PopoverTrigger asChild>
												<Button
													variant="outline"
													id="date"
													className="w-48 justify-between font-normal"
												>
													{field.state.value
														? field.state.value.toLocaleDateString()
														: "Select date"}
													<ChevronDownIcon />
												</Button>
											</PopoverTrigger>

											<PopoverContent className="w-auto overflow-hidden p-0" align="start">
												<Calendar
													mode="single"
													selected={field.state.value}
													captionLayout="dropdown"
													onSelect={(date) => {
														field.handleChange(date)
														setPopoverOpen(false)
													}}
													disabled={{ before: new Date() }}
												/>
											</PopoverContent>
										</Popover>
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
