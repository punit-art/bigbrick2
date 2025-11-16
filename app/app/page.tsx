import { redirect } from "next/navigation"

import { PhoneNumberForm } from "@/components/forms"
import { getUser } from "@/lib/auth-server"

import { AdminDashboard } from "./admin"
import { PartnerDashboard } from "./partner"
import { UserDashboard } from "./user"

export default async function Dashboard() {
	const user = await getUser()

	if (!user) {
		redirect("/auth/sign-up")
	}

	if (!user.phoneNumber) {
		return <PhoneNumberForm />
	}

	if (user.role === "user") {
		return <UserDashboard />
	} else if (user.role === "admin") {
		return <AdminDashboard />
	} else if (user.role === "partner") {
		return <PartnerDashboard />
	}
}
