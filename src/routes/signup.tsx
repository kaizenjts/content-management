import { Link, createFileRoute } from '@tanstack/react-router'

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

export const Route = createFileRoute('/signup')({
  component: SignupPage,
  head: () => ({
    meta: [
      {
        title: 'Sign Up | Content Management',
      },
    ],
  }),
})

function SignupPage() {
  return (
    <main className="min-h-screen bg-transparent px-4 py-6 text-zinc-50 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-6xl items-center justify-center overflow-hidden rounded-[28px] border border-white/10 bg-zinc-950/70 shadow-[0_0_0_1px_rgba(255,255,255,0.02)] backdrop-blur">
        <section className="flex w-full items-center justify-center p-6 sm:p-10 lg:p-12">
          <Card className="w-full max-w-md border-0 shadow-none">
            <CardHeader className="px-0 pt-0">
              <CardTitle>Create your account</CardTitle>
              <CardDescription>
                Start organizing briefs, approvals, and publishing timelines in
                one shared workspace.
              </CardDescription>
            </CardHeader>
            <CardContent className="px-0 pb-0">
              <form className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First name</Label>
                    <Input
                      id="firstName"
                      placeholder="Avery"
                      autoComplete="given-name"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last name</Label>
                    <Input
                      id="lastName"
                      placeholder="Morgan"
                      autoComplete="family-name"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="workspaceEmail">Email</Label>
                  <Input
                    id="workspaceEmail"
                    type="email"
                    placeholder="name@company.com"
                    autoComplete="email"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Create a password"
                    autoComplete="new-password"
                  />
                </div>

                <Button type="submit">Create account</Button>

                <GoogleAuthButton />
              </form>
              <p className="mt-6 text-center text-sm text-zinc-500">
                Already have an account?{' '}
                <Link
                  to="/login"
                  className="font-medium text-zinc-100 transition-colors hover:text-white"
                >
                  Sign in
                </Link>
              </p>

              <p className="mt-4 text-center text-xs leading-5 text-zinc-500">
                By continuing, you acknowledge that you understand and agree to
                the Terms &amp; Conditions and Privacy Policy
              </p>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  )
}
