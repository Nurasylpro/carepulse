"use client"
 
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import CustomFormField from "../ui/CustomFormField"
import SubmitButton from "../SubmitButton"
import { useState } from "react"
import { UserFormValidation } from "@/lib/validation"
import { createUser } from "@/lib/actions/patient.actions"
import router from "next/router"

 export enum FormFieldtype {
  INPUT = 'input',
  TEXTAREA = 'textarea',
  PHONE_INPUT = 'phoneInput',
  CHECKBOX= 'checkbox',
  DATE_PICKER='datePicker',
  SELECT='select',
  SKELETON = 'skeleton',
 }
const PatientForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const form = useForm<z.infer<typeof UserFormValidation>>({
    resolver: zodResolver(UserFormValidation),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
    },
  })
 

  async function onSubmit({name, email, phone}: z.infer<typeof UserFormValidation>)  {
    setIsLoading(true);

    try {
      const userData = {
        name,
        email,
        phone
      };

      const user = await createUser(userData);

      if (user) 
        router.push(`/patients/${user.$id}/register`);
      
    } catch (error) {
      console.log(error);
    }

    setIsLoading(false);
  };
  return (
    <Form {...form}>
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 flex-1">
      <section className="mb-12 space-y-4">
        <h1 className="text-dark-700 ">Hi there</h1>
      </section>
      <CustomFormField
        fieldType = {FormFieldtype.INPUT} 
        control = {form.control}
        name="name"
        label = "Full name"
        placeholder = "John Doe"
        iconSrc = "/assets/icons/user.svg"
        iconAlt = "user"
      />
      <CustomFormField
        fieldType = {FormFieldtype.INPUT} 
        control = {form.control}
        name="email"
        label = "Email"
        placeholder = "email@gmail.com"
        iconSrc = "/assets/icons/email.svg"
        iconAlt = "email"
      />
      <CustomFormField
          fieldType={FormFieldtype.PHONE_INPUT}
          control={form.control}
          name="phone"
          label="Phone number"
          placeholder="(555) 123-4567"
        />
      <SubmitButton isLoading={isLoading}>Get started</SubmitButton>
    </form>
  </Form>
  )
}

export default PatientForm
