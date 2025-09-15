import React, {useEffect, useState} from 'react'
import { CircleCheck} from 'lucide-react'
import { useForm, Controller } from  'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { bookingSchema } from '@/lib/bookingsSchema'
import { Card, CardContent, CardHeader, CardDescription, CardFooter, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { DatePicker } from '@/components/DatePicker'

import BackButton from "@/components/BackButton.jsx"


const DEFAULT_TIME_SLOTS = [
  "12:00", "12:30", "13:00", "13:30",
  "14:00", "14:30", "15:00", "15:30",
  "16:00", "16:30", "17:00", "17:30",
  "18:00", "18:30", "19:00", "19:30",
  "20:00", "20:30", "21:00", "21:30",
];

export default function TableBookingFlow() {
    const [step, setStep] = useState(1);
    const [timeSlots, setTimeSlots] = useState(DEFAULT_TIME_SLOTS);

    const {
        register, 
        handleSubmit, 
        setValue, 
        trigger, 
        watch,
        control,
        formState: {errors}
        } = useForm({
            resolver: zodResolver(bookingSchema),
            defaultValues: {
                date: "",
                time: "",
                guests: "2",
                name: "",
                email: "",
                phone: "",
                specialRequests: "",
            }
         });

    const selectedTime = watch("time");
    const selectedDate = watch("date");

    // When the date changes, fetch available times from the external API (if present)
    useEffect(() => {
      if (!selectedDate) {
        setTimeSlots(DEFAULT_TIME_SLOTS);
        return;
      }

      const api = typeof window !== 'undefined' ? window.fetchAPI : undefined;
      let nextSlots = DEFAULT_TIME_SLOTS;
      try {
        if (typeof api === 'function') {
          const slots = api(new Date(selectedDate));
          if (Array.isArray(slots) && slots.length > 0) {
            nextSlots = slots;
          }
        }
      } catch (err) {
        console.error('Failed to fetch times from API:', err);
      }
      setTimeSlots(nextSlots);

      // Clear previously selected time if it isn't available for the new date
      if (selectedTime && !nextSlots.includes(selectedTime)) {
        setValue("time", "", { shouldDirty: true });
        trigger("time");
      }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedDate]);
    const handleContinue = async () => {
        const fields = step === 1 ? ["date", "time", "guests"] : ["name", "email", "phone"];
        const valid = await trigger(fields);
        if (valid) setStep(step+1);
    };

    const onSubmit = async (data) => {
      try {
        const submit = typeof window !== 'undefined' ? window.submitAPI : undefined;
        // submitAPI from the provided script is synchronous and returns true/false
        const ok = typeof submit === 'function' ? submit(data) : true; // fallback to success if not available
        if (ok) {
          setStep(4);
        } else {
          // If the API indicates failure, surface a simple error
          alert('Sorry, your booking could not be confirmed. Please try another time.');
        }
      } catch (err) {
        console.error('submitAPI error:', err);
        alert('An error occurred submitting your booking. Please try again.');
      }
    };

  return (
    <section className="container flex flex-col items-center justify-center min-h-screen p-4 mx-auto">
    <BackButton label="Home"/>
    <Card className ="max-w-2xl mx-auto flex flex-col w-full">
        <CardHeader>
            <CardTitle className="text-center text-3xl">Book a Table</CardTitle>
            <CardDescription className="text-center">{step === 1 ? "Step 1 of 2" : step === 2 ? "Step 2 of 2" : "Success"}</CardDescription>
        </CardHeader>
    {step === 1 && (
        <>
        <CardContent className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="date">Select Date</Label>
                <Controller
                    control ={control}
                    name="date"
                    render={({field}) => (
                        <DatePicker
                        value={field.value}
                        onChange={field.onChange}
                        />
                    )}
                />
                {errors.date && 
                    <p className="text-sm text-red-500">{errors.date.message}</p>
                }
            </div>
            <div className="space-y-2">
                <Label>Time</Label>
                <div className="flex flex-wrap gap-2 max-h-25 overflow-y-auto ">
                    {timeSlots.map((time)=> (
                        <Button
                            key={time}
                            type="button"
                            variant={selectedTime === time ? "default" : "outline"}
                            onClick={async () => {
                                setValue("time", time, {shouldDirty: true});
                                await trigger("time");
                            }}
                        >
                            {time}
                        </Button>
                    ))}
                    {timeSlots.length === 0 && (
                      <span className="text-sm text-muted-foreground">No times available for the selected date.</span>
                    )}
                </div>
                {errors.time && <p className="text-sm text-red-500">{errors.time.message}</p>}
            </div>
            <div className="space-y-2">
                <Label htmlFor="guests">Number of Guests</Label>
                <select
                    id="guests"
                    aria-invalid={!!errors.guests}
                    {...register("guests")}
                    className="
                        file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground
                        dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base
                        shadow-xs transition-[color,box-shadow] outline-none disabled:pointer-events-none disabled:cursor-not-allowed
                        disabled:opacity-50 md:text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]
                        aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive
                        "
                >
                    {[1,2,3,4,5,6,7,8].map((num) => (
                        <option key={num} value={num.toString()}>
                            {num} Guest{num > 1 ? "s" : ""}
                        </option>
                    ))}
                </select> 
                {errors.guests && <p classname="test-sm text-red-500"> {errors.guests.message}</p>}        
            </div>
          </CardContent>
          <CardFooter className="justify-end px-6 py-2">
            <Button type="button" onClick={handleContinue} className="w-full">Continue</Button>
          </CardFooter>
        </>
    )}
    {step === 2 && (
        <form onSubmit={handleSubmit(onSubmit)}>
        <CardContent className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input 
                    id="name" 
                    type="text"
                    aria-invalid={!!errors.name}
                    placeholder="Full Name"
                    {...register("name")}
                />
                {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
            </div>
            <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input 
                    id="email" 
                    type="email"
                    aria-invalid={!!errors.email}
                    placeholder="Email Address"
                    {...register("email")}
                />
                {errors.email && <p classname="text-sm text-red-500">{errors.email.message}</p>}
            </div>
            <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input 
                    id="phone" 
                    type="tel"
                    aria-invalid={!!errors.phone}
                    placeholder="Phone Number"
                    {...register("phone")}
                />
                {errors.phone && <p className="text-sm text-red-500">{errors.phone.message}</p>}
            </div>
            <div className="space-y-2">
                <Label htmlFor="specialRequests">Special Requests</Label>
                <Textarea
                    id="specialRequests"
                    rows={4}
                    {...register("specialRequests")}
                    placeholder="Any special requests?"
                    className="file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground
                                dark:bg-input/30 border-input w-full min-w-0 rounded-md border bg-transparent px-3 py-2 text-base
                                shadow-xs transition-[color,box-shadow] outline-none disabled:pointer-events-none disabled:cursor-not-allowed
                                disabled:opacity-50 md:text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]
                                "
                />
            </div>
        </CardContent>
        <CardFooter className="justify-between px-6 py-8">
            <Button type="button" variant="outline" onClick={() => setStep(1)}>Back</Button>
            <Button type="submit">Confirm Booking</Button>
        </CardFooter>
        </form>
    )}
    {step === 4 && (
        <>
        <CardContent className="space-y-2">
            <CircleCheck className="stroke-green-500 w-full w-16 h-16"/>
            <h2 className="text-xl font-semibold">Booking Confirmed</h2>
            <p> 
                Thank you, {watch("name")}! Your table for {watch("guests")} on {watch("date")} at {watch("time")} has been booked.
            </p>
        </CardContent>
        <CardFooter className="justify-center ">
            <Button variant="outline" onClick={() => setStep(1)}>Make Another Booking</Button>
        </CardFooter>
        </>
    )}
    </Card>
    </section>
  )
}
