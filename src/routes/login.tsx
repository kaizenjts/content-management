import { Link, createFileRoute, useNavigate } from '@tanstack/react-router'

import { Button } from '../components/ui/button'
import { GoogleAuthButton } from '../components/google-auth-button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../components/ui/card'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'

export const Route = createFileRoute('/login')({
  component: LoginPage,
  head: () => ({
    meta: [
      {
        title: 'Login | Content Management',
      },
    ],
  }),
})

function LoginPage() {
  const navigate = useNavigate()

  function handleGoogleSignIn() {
    navigate({ to: '/dashboard' })
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-transparent px-4 py-6 text-zinc-50 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        <Card className="border-0 bg-zinc-950/70 shadow-[0_0_0_1px_rgba(255,255,255,0.02)] backdrop-blur">
          <CardHeader>
            <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">
              Your content management
            </p>
            <CardTitle>Welcome back</CardTitle>
            <CardDescription>
              Sign in to access your content calendars, approvals, and drafts.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              className="space-y-5"
              onSubmit={(e) => {
                e.preventDefault()
              }}
            >
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@company.com"
                  autoComplete="email"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <Label htmlFor="password">Password</Label>
                  <Link
                    to="/"
                    className="text-sm font-medium text-zinc-500 transition-colors hover:text-zinc-100"
                  >
                    Forgot password?
                  </Link>
                </div>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                />
              </div>

              <Button type="button">Sign in</Button>

              <GoogleAuthButton type="button" onClick={handleGoogleSignIn} />
            </form>

            <p className="mt-6 text-center text-sm text-zinc-500">
              Don&apos;t have an account?{' '}
              <Link
                to={'/signup' as never}
                className="font-medium text-zinc-100 transition-colors hover:text-white"
              >
                Sign up
              </Link>
            </p>

            <p className="mt-4 text-center text-xs leading-5 text-zinc-500">
              By continuing, you acknowledge that you understand and agree to
              the Terms &amp; Conditions and Privacy Policy
            </p>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
