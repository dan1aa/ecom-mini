// move to header later
'use client'

import Button from "@/components/ui/Button"
import { logoutRequest } from "../features/auth/api"
import { useRouter } from "next/navigation"

export default function LogoutButton() {

  const router = useRouter()

  async function handleLogout() { // setErrors and checks todo
    try {
      await logoutRequest()
      router.refresh()
      router.push('/welcome')
    } catch (e: any) {
      throw new Error(e)
    }
  }

  return (
    <Button text='Log out' onClick={() => handleLogout()} />

  )
}
