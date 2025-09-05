import React from 'react'
// import { useState } from 'react'
import SignInForm from '@/components/forms/SignInForm'
import SignUpForm from '@/components/forms/SignUpForm'
import { useAuth } from '@/context/auth-context.jsx'


export default function SignIn() {
  const { authMode } = useAuth();
  // const [authMode, setAuthMode] = useState("signin");
  // const handleToggleAuthMode = () => {
  //   setAuthMode(authMode === "signin" ? "signup" : "signin")
  // }
  
  

return authMode === "signin" ? <SignInForm/> : <SignUpForm /> 
  }
