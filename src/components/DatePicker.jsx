import React from "react"
import { CalendarIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover"
import { cn } from "@/lib/utils"


function formatYmd(date){
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0')
    const d = String(date.getDate()).padStart(2, '0')
    return `${y}-${m}-${d}`;
}

export function DatePicker({value, onChange, disabled}) {
const selected = value ? new Date(value) : undefined;
const today = new Date()
today.setHours(0,0,0,0);
return (
    <Popover>
        <PopoverTrigger asChild>
            <Button
            variant="outline"
            type="button"
            className={cn("w-full justify-start text-left font-normal",
                    !value && "text-muted-foreground"
                     )}
            aria-invalid={false}
            >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {selected ? selected.toLocaleDateString() : "Pick a date"}
            </Button>
        </PopoverTrigger>
        <PopoverContent className="p-0" align="start">
            <Calendar
                    mode="single"
                    selected={selected}
                    onSelect={(date)=> onChange(date ? formatYmd(date) : "")}
                    disabled ={(date) => date < today || (disabled && disabled(date))}
            />
        </PopoverContent>
    </Popover>
)

}