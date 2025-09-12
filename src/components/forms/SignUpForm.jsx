import React, {useEffect} from 'react'
import BackButton from '@/components/BackButton'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAuth } from '@/context/auth-context'
import { signUpSchema } from '@/context/auth-context'

import { Card, CardContent, CardHeader, CardDescription, CardFooter, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

export default function SignUpForm() {
  const { onSubmit, toggleAuthMode, isLoading } = useAuth();

  const form = useForm({
    resolver: zodResolver(signUpSchema),
    mode: 'onChange',
    reValidateMode: 'onChange',
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
    },
  })
  const {errors, touchedFields, isValid} = form.formState;
  const password =form.watch("password");

  useEffect(() => {
    if (password !== undefined) form.trigger('confirmPassword')
  }, [password, form])

  return (
    <section className="container flex flex-col items-center justify-center min-h-screen p-4 mx-auto">
      <BackButton label="Home"/>
      <Card className="flex flex-col w-full max-w-sm sm:max-w-md md:max-w-lg min-h-[28rem] sm:min-h-[30rem] gap-8" >
        <CardHeader className="flex flex-col items-center gap-1">
          <CardTitle>Create Account</CardTitle>
          <CardDescription>Sign up for a new account</CardDescription>
        </CardHeader>
        <CardContent className="flex-1">
          <form id="signup-form" noValidate onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <Label htmlFor="email">Email</Label>
            <Input 
              id="email"
              type="email" 
              {...form.register("email")} 
              placeholder="email@example.com" 
              aria-invalid={!!errors.email && (touchedFields.email ?? false)}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
            {errors.email && (
              <p id='email-error' className="text-sm text-red-500">
                {errors.email.message}
              </p>
            )}

            <Label htmlFor="password">Password</Label>
            <Input  
              id="password"
              type="password" 
              {...form.register("password")} 
              placeholder="Create a password" 
              aria-invalid={!!errors.password && (touchedFields.password ?? false)}
              aria-describedby={errors.password ? 'password-error' : undefined}
            />
            {errors.password && (
              <p id='password-error' className="text-sm text-red-500">
                {error.password.message}
              </p>
            )}

            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <Input
              id="confirmPassword"
              type="password"
              {...form.register("confirmPassword")}
              placeholder="Confirm your password"
              aria-invalid={!!errors.confirmPassword && (touchedFields.confirmPassword ?? false)}
              aria-describedby={errors.confirmPassword ? 'confirmPassword-error' : undefined}
            />
            {errors.confirmPassword &&(
              <p id='confirmPassword-error' className="text-sm text-red-500">
                {errors.confirmPassword.message}
              </p>
            )}
          </form>
        </CardContent>
        <CardFooter className="flex flex-col gap-3">
          <div className="text-sm text-center">
            <Button 
              type="submit"
              variant="default"
              className="w-full"
              disabled={isLoading}
              >
              {isLoading ? "Signing up..." : "Sign up"}
            </Button>
            Already have an account?{" "}
            <Button 
              variant="link" 
              onClick={toggleAuthMode} 
              className="px-2 py-0"
            >
              Sign in
            </Button>
          </div>
        </CardFooter>
      </Card>
    </section>
  )
}