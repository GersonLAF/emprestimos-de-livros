import { SignInButton } from "@clerk/nextjs"

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="rounded-md bg-white p-6 text-center shadow">
        <h1 className="mb-4 text-black text-2xl font-bold">
          Faça Login para acessar o sistema
        </h1>

        <SignInButton>
          <button className="rounded bg-black px-4 py-2 text-white">
            Login
          </button>
        </SignInButton>
      </div>
    </div>
  )
}
