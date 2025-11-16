"use client"

import { useQuery } from "convex/react"
import { format } from "date-fns"
import { Phone } from "lucide-react"

import { ServiceRequestForm, PartnerApplicationForm } from "@/components/forms"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
	Card,
	CardAction,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { api } from "@/convex/_generated/api"
import { toTitleCase } from "@/lib/utils"

export function UserDashboard() {
	const partner = useQuery(api.user.getPartnerStatus)
	const services = useQuery(api.user.getAllServices)

	const getStatusBadge = (fulfilled?: string) => {
		return fulfilled ? (
			<Badge variant="default">Completed</Badge>
		) : (
			<Badge variant="outline">Pending</Badge>
		)
	}

	return (
		<section className="myc pt-12">
			<div className="flex flex-col gap-4 md:flex-row md:justify-between md:gap-0">
				<h1 className="text-2xl font-medium tracking-tighter md:text-4xl">Welcome</h1>

				{!partner && (
					<div className="flex gap-2">
						<ServiceRequestForm />
						<PartnerApplicationForm />
					</div>
				)}
			</div>

			{!partner ? (
				<Tabs defaultValue="requests" className="mt-8">
					<TabsList className="w-full">
						<TabsTrigger value="requests">Requests</TabsTrigger>
						<TabsTrigger value="history">History</TabsTrigger>
					</TabsList>

					<TabsContent value="requests">
						{services === undefined ? (
							"Loading..."
						) : services.filter((s) => !s.fulfilled).length === 0 ? (
							<p>No pending requests</p>
						) : (
							<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
								{services
									.filter((s) => !s.fulfilled)
									.map((s) => (
										<Card key={s._id}>
											<CardHeader>
												<CardTitle>{toTitleCase(s.profession)}</CardTitle>
												<CardDescription>
													<time dateTime={s.date} className="text-muted-foreground text-sm">
														{format(new Date(s.date), "PPP")}
													</time>
												</CardDescription>
												<CardAction>{getStatusBadge(s.fulfilled)}</CardAction>
											</CardHeader>

											<CardContent className="space-y-2">
												<address>{toTitleCase(s.address)}</address>

												<Button asChild size="sm" variant="ghost">
													<a href={`tel:${s.partnerPhoneNumber}`}>
														<Phone />
														{s.partnerPhoneNumber}
													</a>
												</Button>
											</CardContent>
										</Card>
									))}
							</div>
						)}
					</TabsContent>

					<TabsContent value="history">
						{services === undefined ? (
							"Loading..."
						) : services.filter((s) => s.fulfilled).length === 0 ? (
							<p>No completed requests</p>
						) : (
							<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
								{services
									.filter((s) => s.fulfilled)
									.map((s) => (
										<Card key={s._id}>
											<CardHeader>
												<CardTitle>{toTitleCase(s.profession)}</CardTitle>
												<CardDescription>{toTitleCase(s.address)}</CardDescription>
											</CardHeader>
											<CardContent>
												<div className="space-y-2">
													<div className="flex items-center justify-between">
														<span className="text-muted-foreground text-sm">
															{format(new Date(s.date), "PPP")}
														</span>
														{getStatusBadge(s.fulfilled)}
													</div>
													{s.partnerPhoneNumber && (
														<div className="text-sm">
															<span className="font-medium">Partner Phone: </span>
															<a
																href={`tel:${s.partnerPhoneNumber}`}
																className="text-primary inline-flex items-center gap-1 hover:underline"
															>
																<Phone className="size-3" />
																{s.partnerPhoneNumber}
															</a>
														</div>
													)}
												</div>
											</CardContent>
										</Card>
									))}
							</div>
						)}
					</TabsContent>
				</Tabs>
			) : (
				<div className="mt-12 text-center">
					{partner.status === "pending" ? (
						<Badge variant="secondary">Your application is recived</Badge>
					) : partner.status === "approved" ? (
						<Badge variant="secondary">Your application has been approved</Badge>
					) : (
						<Badge variant="destructive">Your application has been rejected</Badge>
					)}

					<h2 className="text-xl font-medium md:text-2xl">
						We have received your request to become a partner.
					</h2>
					<p>You will be contacted shortly.</p>
				</div>
			)}
		</section>
	)
}
