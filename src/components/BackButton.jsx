import React from 'react'
import { Button } from './ui/button'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'

export default function BackButton({label}) {
      const navigate = useNavigate();
    
  return (
    <div className="py-4 w-full align-start">
        <Button variant="blur" type="button" onClick={()=> navigate("/")}><ChevronLeft/>{label}</Button>
    </div>
  )
}

