"use client"

import { useQuery } from "convex/react"
import { format } from "date-fns"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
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
import { toTitleCase } from "@/lib/utils"

export function PartnerDashboard() {
	const services = useQuery(api.partner.getAllServices)
	const partnerInfo = useQuery(api.partner.getMyPartnerInfo)

	const currentServices = services?.filter((service) => !service.fulfilled) || []
	const previousServices = services?.filter((service) => service.fulfilled) || []

	const getServiceStatusBadge = (service: { fulfilled?: string }) => {
		if (service.fulfilled) {
			return <Badge variant="default">Fulfilled</Badge>
		} else {
			return <Badge variant="outline">Assigned</Badge>
		}
	}

	return (
		<section className="myc pt-12">
			<h1 className="text-2xl font-medium tracking-tighter md:text-4xl">Partner Dashboard</h1>
			{partnerInfo && (
				<div className="mb-4 flex gap-2">
					<Badge>{toTitleCase(partnerInfo.profession)}</Badge>
					<Badge>{toTitleCase(partnerInfo.address)}</Badge>
				</div>
			)}

			<Tabs defaultValue="current" className="w-full">
				<TabsList className="grid w-full grid-cols-2">
					<TabsTrigger value="current">Current Assignments</TabsTrigger>
					<TabsTrigger value="previous">Previous Assignments</TabsTrigger>
				</TabsList>

				<TabsContent value="current">
					<Card>
						<CardHeader>
							<CardTitle>Current Service Requests</CardTitle>
							<CardDescription>Services currently assigned to you</CardDescription>
						</CardHeader>
						<CardContent>
							{services === undefined ? (
								<div className="flex items-center justify-center py-8">
									<Spinner />
								</div>
							) : currentServices.length === 0 ? (
								<p>No current assignments</p>
							) : (
								<Table>
									<TableHeader>
										<TableRow>
											<TableHead>User ID</TableHead>
											<TableHead>Phone</TableHead>
											<TableHead>Profession</TableHead>
											<TableHead>Address</TableHead>
											<TableHead>Date</TableHead>
											<TableHead>Status</TableHead>
										</TableRow>
									</TableHeader>
									<TableBody>
										{currentServices.map((service) => (
											<TableRow key={service._id}>
												<TableCell>{service.username}</TableCell>
												<TableCell>{service.userPhoneNumber || "N/A"}</TableCell>
												<TableCell>{toTitleCase(service.profession)}</TableCell>
												<TableCell>{toTitleCase(service.address)}</TableCell>
												<TableCell>{format(new Date(service.date), "PPP")}</TableCell>
												<TableCell>{getServiceStatusBadge(service)}</TableCell>
											</TableRow>
										))}
									</TableBody>
								</Table>
							)}
						</CardContent>
					</Card>
				</TabsContent>

				<TabsContent value="previous">
					<Card>
						<CardHeader>
							<CardTitle>Previous Service Requests</CardTitle>
							<CardDescription>Services you have completed</CardDescription>
						</CardHeader>
						<CardContent>
							{services === undefined ? (
								<div className="flex items-center justify-center py-8">
									<Spinner />
								</div>
							) : previousServices.length === 0 ? (
								<p>No previous assignments</p>
							) : (
								<Table>
									<TableHeader>
										<TableRow>
											<TableHead>User ID</TableHead>
											<TableHead>Phone</TableHead>
											<TableHead>Profession</TableHead>
											<TableHead>Address</TableHead>
											<TableHead>Date</TableHead>
											<TableHead>Status</TableHead>
										</TableRow>
									</TableHeader>
									<TableBody>
										{previousServices.map((service) => (
											<TableRow key={service._id}>
												<TableCell>{service.username}</TableCell>
												<TableCell>{service.userPhoneNumber || "N/A"}</TableCell>
												<TableCell>{toTitleCase(service.profession)}</TableCell>
												<TableCell>{toTitleCase(service.address)}</TableCell>
												<TableCell>{format(new Date(service.date), "PPP")}</TableCell>
												<TableCell>{getServiceStatusBadge(service)}</TableCell>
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
