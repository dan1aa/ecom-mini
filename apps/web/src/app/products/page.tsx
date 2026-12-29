import Button from "@/components/ui/Button";
import { cookies } from "next/headers"
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { logoutRequest } from "../features/auth/api";
import LogoutButton from "./LogoutButton";

async function Component() {

  const cookieStore = await cookies()
  const token = cookieStore.get('ecom_token')?.value;

  if (!token) {
    redirect('/welcome?next=/products')
  }

  return (
    <div>
      <LogoutButton></LogoutButton>
    </div>
  )

}

export default async function Products() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Component />
    </Suspense>
  )
}
