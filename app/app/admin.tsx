"use client"

import { useQuery, useMutation } from "convex/react"
import { Phone } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { api } from "@/convex/_generated/api"
import { Id } from "@/convex/_generated/dataModel"
import { toTitleCase } from "@/lib/utils"

export function AdminDashboard() {
	const pendingPartners = useQuery(api.admin.getPendingPartners)
	const allServices = useQuery(api.admin.getAllServices)
	const approvedPartners = useQuery(api.admin.getApprovedPartners)
	const allPartners = useQuery(api.admin.getPartner)

	const approveMutation = useMutation(api.admin.approve)
	const assignMutation = useMutation(api.admin.assign)
	const fulfillMutation = useMutation(api.admin.fulfill)

	const handleApprove = async (partnerId: Id<"partner">) => {
		try {
			await approveMutation({ partnerId })
		} catch (error) {
			console.error("Error approving partner:", error)
		}
	}

	const handleAssign = async (serviceId: Id<"service">, partnerId: Id<"partner">) => {
		try {
			await assignMutation({ serviceId, partnerId })
		} catch (error) {
			console.error("Error assigning partner:", error)
		}
	}

	const handleFulfill = async (serviceId: Id<"service">) => {
		try {
			await fulfillMutation({ serviceId })
		} catch (error) {
			console.error("Error fulfilling service:", error)
		}
	}

	const getStatusBadge = (status: string) => {
		switch (status) {
			case "pending":
				return <Badge variant="outline">Pending</Badge>
			case "approved":
				return <Badge variant="default">Approved</Badge>
			case "rejected":
				return <Badge variant="destructive">Rejected</Badge>
			default:
				return <Badge variant="secondary">{status}</Badge>
		}
	}

	const getServiceStatusBadge = (service: { fulfilled?: string; partnerId?: string }) => {
		if (service.fulfilled) {
			return <Badge variant="default">Fulfilled</Badge>
		} else if (service.partnerId) {
			return <Badge variant="outline">Assigned</Badge>
		} else {
			return <Badge variant="secondary">Unassigned</Badge>
		}
	}

	return (
		<section className="myc pt-12">
			<h1 className="text-2xl font-medium tracking-tighter md:text-4xl">Admin Dashboard</h1>

			<Tabs defaultValue="partners" className="w-full">
				<TabsList className="grid w-full grid-cols-2">
					<TabsTrigger value="partners">Partners</TabsTrigger>
					<TabsTrigger value="services">Service Management</TabsTrigger>
				</TabsList>

				<TabsContent value="partners" className="grid gap-6 lg:grid-cols-2">
					<Card>
						<CardHeader>
							<CardTitle>Pending Partner Requests</CardTitle>
							<CardDescription>Approve or reject partner applications</CardDescription>
						</CardHeader>
						<CardContent>
							{pendingPartners === undefined ? (
								<div className="flex items-center justify-center py-8">
									<Spinner />
								</div>
							) : pendingPartners?.length === 0 ? (
								<p>No pending requests</p>
							) : (
								<Table>
									<TableHeader>
										<TableRow>
											<TableHead>Username</TableHead>
											<TableHead>Profession</TableHead>
											<TableHead>Address</TableHead>
											<TableHead>Status</TableHead>
											<TableHead>Actions</TableHead>
										</TableRow>
									</TableHeader>
									<TableBody>
										{pendingPartners?.map((partner) => (
											<TableRow key={partner._id}>
												<TableCell>{partner.username}</TableCell>
												<TableCell>{toTitleCase(partner.profession)}</TableCell>
												<TableCell>{toTitleCase(partner.address)}</TableCell>
												<TableCell>{getStatusBadge(partner.status)}</TableCell>
												<TableCell>
													<Button onClick={() => handleApprove(partner._id)} size="sm">
														Approve
													</Button>
												</TableCell>
											</TableRow>
										))}
									</TableBody>
								</Table>
							)}
						</CardContent>
					</Card>
					<Card>
						<CardHeader>
							<CardTitle>Approved Partners</CardTitle>
							<CardDescription>View all approved partners</CardDescription>
						</CardHeader>
						<CardContent>
							{approvedPartners === undefined ? (
								<div className="flex items-center justify-center py-8">
									<Spinner />
								</div>
							) : approvedPartners?.length === 0 ? (
								<p>No approved partners</p>
							) : (
								<Table>
									<TableHeader>
										<TableRow>
											<TableHead>Username</TableHead>
											<TableHead>Profession</TableHead>
											<TableHead>Address</TableHead>
											<TableHead>Status</TableHead>
										</TableRow>
									</TableHeader>
									<TableBody>
										{approvedPartners?.map((partner) => (
											<TableRow key={partner._id}>
												<TableCell>{partner.username}</TableCell>
												<TableCell>{toTitleCase(partner.profession)}</TableCell>
												<TableCell>{toTitleCase(partner.address)}</TableCell>
												<TableCell>{getStatusBadge(partner.status)}</TableCell>
											</TableRow>
										))}
									</TableBody>
								</Table>
							)}
						</CardContent>
					</Card>
				</TabsContent>

				<TabsContent value="services">
					<Card>
						<CardHeader>
							<CardTitle>All Services</CardTitle>
							<CardDescription>View and manage user service requests</CardDescription>
						</CardHeader>
						<CardContent>
							{allServices === undefined ? (
								<div className="flex items-center justify-center py-8">
									<Spinner />
								</div>
							) : allServices?.length === 0 ? (
								<p>No services found</p>
							) : (
								<Table>
									<TableHeader>
										<TableRow>
											<TableHead>User ID</TableHead>
											<TableHead>User Phone</TableHead>
											<TableHead>Profession</TableHead>
											<TableHead>Address</TableHead>
											<TableHead>Date</TableHead>
											<TableHead>Status</TableHead>
											<TableHead>Partner</TableHead>
											<TableHead>Partner Phone</TableHead>
											<TableHead>Actions</TableHead>
										</TableRow>
									</TableHeader>
									<TableBody>
										{allServices?.map((service) => (
											<TableRow key={service._id}>
												<TableCell>{service.username}</TableCell>
												<TableCell>{service.userPhoneNumber || "N/A"}</TableCell>
												<TableCell>{toTitleCase(service.profession)}</TableCell>
												<TableCell>{toTitleCase(service.address)}</TableCell>
												<TableCell>{service.date}</TableCell>
												<TableCell>{getServiceStatusBadge(service)}</TableCell>
												<TableCell>
													{service.partnerId ? (
														<span>{service.partnerName}</span>
													) : (
														<Select
															onValueChange={(value) =>
																handleAssign(service._id, value as Id<"partner">)
															}
														>
															<SelectTrigger className="w-[180px]">
																<SelectValue placeholder="Select Partner" />
															</SelectTrigger>
															<SelectContent>
																{allPartners
																	?.filter(
																		(partner) =>
																			partner.profession === service.profession &&
																			partner.address === service.address &&
																			partner.status === "approved",
																	)
																	.map((partner) => (
																		<SelectItem key={partner._id} value={partner._id}>
																			{partner.username} - {toTitleCase(partner.profession)}
																		</SelectItem>
																	))}
															</SelectContent>
														</Select>
													)}
												</TableCell>
												<TableCell>
													{service.partnerPhoneNumber ? (
														<a
															href={`tel:${service.partnerPhoneNumber}`}
															className="text-primary inline-flex items-center gap-1 hover:underline"
														>
															<Phone className="size-3" />
															{service.partnerPhoneNumber}
														</a>
													) : (
														"N/A"
													)}
												</TableCell>
												<TableCell>
													{service.partnerId && !service.fulfilled && (
														<Button onClick={() => handleFulfill(service._id)} size="sm">
															Mark Fulfilled
														</Button>
													)}
												</TableCell>
											</TableRow>
										))}
									</TableBody>
								</Table>
							)}
						</CardContent>
					</Card>
				</TabsContent>
			</Tabs>
		</section>
	)
}
