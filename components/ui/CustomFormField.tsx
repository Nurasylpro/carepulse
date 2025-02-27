'use client'
import React from 'react'
import 'react-phone-number-input/style.css'
import PhoneInput, { type Value } from 'react-phone-number-input'
import { E164Number } from "libphonenumber-js/core";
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
import { Control, Field } from 'react-hook-form'
import { FormFieldtype } from '../form/PatientForm'
import Image from 'next/image'

interface CustomProps {
    control: Control<any>,
    fieldType: FormFieldtype,
    name: string,
    label?: string,
    placeholder?: string,
    iconSrc?: string,
    iconAlt?: string,
    disabled?: boolean,
    dateFormat?: string,
    showTimeSelect?: boolean,
    children?: React.ReactNode,
    renderSkeleton?: (field:any) => React.ReactNode, 
}
const RenderField = ({field, props} : {field:any;  props: CustomProps}) => {
  const {fieldType , iconSrc , iconAlt , placeholder} = props;

    switch (fieldType) {
      case FormFieldtype.INPUT:
        return(
          <div className='flex roundedmd border border-dark-500 bg-dark-400'>
            {iconSrc && (
              <Image
              src={iconSrc}
              height={24}
              width={24}
              alt={iconAlt || 'ICON'}
              className='ml-2'
              />
            )}
            <FormControl>
              <Input 
                placeholder={placeholder}
                {...field}
                className="shad-input border-0"
              />
            </FormControl>
          </div>
        )
        case FormFieldtype.PHONE_INPUT:
          return (
            <FormControl>
              <PhoneInput
                defaultCountry="KZ"
                placeholder={props.placeholder}
                international
                withCountryCallingCode
                value={field.value as E164Number | undefined}
                onChange={field.onChange}
                className="input-phone"
              />
            </FormControl>
          );
      default:
        break;
    }
  
}
const CustomFormField = (props: CustomProps) => {
  const {control , fieldType , name , label} = props;
  return (
    <FormField
    control={control}
    name={name}
    render={({ field }) => (
      <FormItem className='flex-1'>
        {fieldType !== FormFieldtype.CHECKBOX &&  label &&(
          <FormLabel>{label}</FormLabel>
        )}

        <RenderField field={field} props={props}/>
        <FormMessage className='shad-error'/>
      </FormItem>
    )}
  />
  )
}

export default CustomFormField
