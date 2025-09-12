import React from 'react'
import BackButton from '@/components/BackButton'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useAuth } from '@/context/auth-context'
import { signInSchema } from '@/context/auth-context'

import { Card, CardContent, CardHeader, CardDescription, CardFooter, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"



export default function SignInForm() {
  const { onSubmit, toggleAuthMode, isLoading } = useAuth();

  const form = useForm({
    resolver: zodResolver(signInSchema),
    mode: 'onChange',
    reValidateMode: 'onChange',
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const {errors, touchedFields, isValid} = form.formState;

  return (
    <section className="container flex flex-col items-center justify-center min-h-screen p-4 mx-auto">
    <BackButton label="Home"/>
    <Card className="flex flex-col w-full max-w-sm sm:max-w-md md:max-w-lg min-h-[28rem] sm:min-h-[30rem] gap-8" >
      <CardHeader className="flex flex-col items-center gap-1">
        <CardTitle>Sign In</CardTitle>
        <CardDescription>Sign in to your account</CardDescription>
        </CardHeader>
      <CardContent className="flex-1">
        <form id="signin-form" noValidate onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <Label htmlFor="email">Email</Label>
          <Input 
            {...form.register("email")}
            placeholder="email@example.com" 
            aria-invalid={!!errors.email && (touchedFields.email ?? false)}
            aria-describedby={errors.email ? 'email-error' : undefined}          
          />
          {errors.email && (
            <p id="email-error" className="text-sm text-red-500">
              {errors.email.message}
            </p>
          )}
          <Label htmlFor="password">Password</Label>
          <Input 
            type="password" 
            {...form.register("password")} 
            placeholder="Your password"
            aria-invalid={!!errors.password && (touchedFields.password ?? false)}
            aria-describedby={errors.password ? 'password-error' : undefined}
          />
          {errors.password && (
            <p id="password-error" className="text-sm text-red-500">
              {errors.password.message}
            </p>
          )}
          <a href="#" className="text-sm text-[hsl(45,100%,85%,0.8)] hover:underline">Forgot password?</a>
        </form>
      </CardContent>
      <CardFooter className="flex flex-col gap-3">
        <div className="text-sm text-center">
          <Button 
            type="submit"
            variant="default" 
            className="w-full"
            disabled={isLoading || !isValid}
          >
            {isLoading ? "Signing in..." : "Sign in"}
          </Button>
          Don't have an account?{" "}
          <Button 
            variant="link" 
            onClick={toggleAuthMode} 
            className="px-2 py-0"
          >
            Sign up
          </Button>
        </div>
      </CardFooter>
    </Card>
    </section>
  )
}
