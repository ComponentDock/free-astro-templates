import { useState, type SubmitEvent } from 'react'
import { z } from 'zod'

const appointmentSchema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  phone: z.string().min(5, 'Please enter a valid phone number'),
  email: z.email({ message: 'Please enter a valid email' }),
  service: z.string().min(1, 'Please choose a service'),
})

const services = ['Training', 'Boarding', 'Events', 'Consultancy'] as const

type AppointmentValues = z.infer<typeof appointmentSchema>

const initialValues: AppointmentValues = { name: '', phone: '', email: '', service: '' }

/**
 * Appointment form island — four controlled fields validated client-side
 * (zod): invalid submissions surface per-field errors and no confirmation;
 * a valid one confirms and resets the form without navigating away. The
 * section heading, copy and testimonials live in the static `Booking.astro`.
 */
export default function AppointmentForm() {
  const [values, setValues] = useState<AppointmentValues>(initialValues)
  const [errors, setErrors] = useState<Partial<Record<keyof AppointmentValues, string>>>({})
  const [confirmation, setConfirmation] = useState('')

  function handleChange(field: keyof AppointmentValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }))
    }
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const result = appointmentSchema.safeParse(values)
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof AppointmentValues, string>> = {}
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof AppointmentValues
        fieldErrors[field] ??= issue.message
      }
      setErrors(fieldErrors)
      return
    }
    setErrors({})
    setConfirmation(`Thank you, ${result.data.name}. We will contact you shortly.`)
    setValues(initialValues)
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-4">
      <div>
        <label htmlFor="hc-name" className="sr-only">
          Name
        </label>
        <input
          id="hc-name"
          type="text"
          placeholder="Name"
          value={values.name}
          onChange={(event) => handleChange('name', event.target.value)}
          className="h-12 w-full rounded-full border border-gray-200 bg-paper px-5 text-sm text-ink placeholder:text-muted focus:border-brand focus:outline-none dark:border-gray-700 dark:bg-gray-900 dark:text-white"
        />
        {errors.name && <p className="mt-1 px-4 text-xs text-brand">{errors.name}</p>}
      </div>
      <div>
        <label htmlFor="hc-phone" className="sr-only">
          Phone
        </label>
        <input
          id="hc-phone"
          type="tel"
          placeholder="Phone"
          value={values.phone}
          onChange={(event) => handleChange('phone', event.target.value)}
          className="h-12 w-full rounded-full border border-gray-200 bg-paper px-5 text-sm text-ink placeholder:text-muted focus:border-brand focus:outline-none dark:border-gray-700 dark:bg-gray-900 dark:text-white"
        />
        {errors.phone && <p className="mt-1 px-4 text-xs text-brand">{errors.phone}</p>}
      </div>
      <div>
        <label htmlFor="hc-email" className="sr-only">
          Email
        </label>
        <input
          id="hc-email"
          type="email"
          placeholder="Email"
          value={values.email}
          onChange={(event) => handleChange('email', event.target.value)}
          className="h-12 w-full rounded-full border border-gray-200 bg-paper px-5 text-sm text-ink placeholder:text-muted focus:border-brand focus:outline-none dark:border-gray-700 dark:bg-gray-900 dark:text-white"
        />
        {errors.email && <p className="mt-1 px-4 text-xs text-brand">{errors.email}</p>}
      </div>
      <div>
        <label htmlFor="hc-service" className="sr-only">
          Service
        </label>
        <select
          id="hc-service"
          value={values.service}
          onChange={(event) => handleChange('service', event.target.value)}
          className="h-12 w-full rounded-full border border-gray-200 bg-paper px-5 text-sm text-ink focus:border-brand focus:outline-none dark:border-gray-700 dark:bg-gray-900 dark:text-white"
        >
          <option value="">Select Service</option>
          {services.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>
        {errors.service && <p className="mt-1 px-4 text-xs text-brand">{errors.service}</p>}
      </div>
      <button
        type="submit"
        className="inline-block rounded-full bg-brand px-10 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-ink"
      >
        Book Appointment
      </button>
      {confirmation && (
        <p role="status" className="text-sm font-medium text-brand">
          {confirmation}
        </p>
      )}
    </form>
  )
}
