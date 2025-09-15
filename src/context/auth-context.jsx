import React, {createContext, useContext, useState} from "react";
import { data } from "react-router-dom";
import { z } from "zod";

export const signInSchema = z.object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),  
})

export const signUpSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
})

const AuthContext = createContext(undefined);

export function AuthProvider ({children}) {
    const [authMode, setAuthMode] = useState("signin");
    const [isLoading, setIsLoading] = useState(false);

    const toggleAuthMode = () => {
        setAuthMode(authMode === "signin" ? "signup" : "signin");
    }

    const onSubmit = async (data) => {
        setIsLoading(true)
        try { 
            //Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000))
            console.log('Form submitted', data)
            //Add authentication logic here
        } catch (error) {
            console.error('Auth error:', error  )
            throw error;
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <AuthContext.Provider value={{
            authMode,
            toggleAuthMode,
            isLoading,
            onSubmit,
        }}>
        {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
