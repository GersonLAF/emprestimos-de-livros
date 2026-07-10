import { SignUpButton } from "@clerk/nextjs"

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="rounded-md bg-white p-6 text-center shadow">
        <h1 className="mb-4 text-2xl font-bold">Registre-se e acesse o sistema</h1>

        <SignUpButton>
          <button className="rounded bg-black px-4 py-2 text-white">
            Sign Up
          </button>
        </SignUpButton>
      </div>
    </div>
  )
}