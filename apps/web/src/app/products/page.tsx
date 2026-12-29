import { cookies } from "next/headers"
import { redirect } from "next/navigation";
import { Suspense } from "react";

async function Component() {

  const cookieStore = await cookies()
  const token = cookieStore.get('ecom_token')?.value;

  if (!token) {
    redirect('/welcome?next=/products')
  }

  return <h1>Products</h1>

}

export default async function Products() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Component />
    </Suspense>
  )
}
