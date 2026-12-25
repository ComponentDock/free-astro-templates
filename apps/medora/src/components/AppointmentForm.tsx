import { useState, type SubmitEvent } from 'react'
import { z } from 'zod'
import { Button } from '@free-astro-templates/ui'

const appointmentSchema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  email: z.email('Please enter a valid email'),
  phone: z.string().min(5, 'Please enter a valid phone number'),
  department: z.string().min(1, 'Please choose a department'),
  message: z.string().min(5, 'Please enter a message'),
})

const departments = [
  'Cardiology',
  'Pediatrics',
  'Orthopedics',
  'Neurology',
  'Dental Care',
  'Emergency',
] as const

type AppointmentValues = z.infer<typeof appointmentSchema>

const initialValues: AppointmentValues = {
  name: '',
  email: '',
  phone: '',
  department: '',
  message: '',
}

/**
 * AppointmentForm — the five-field request form of the appointment band
 * (island, `client:load`): controlled inputs validated client-side with
 * zod. An invalid submit surfaces per-field errors and no confirmation; a
 * valid one shows the `role="status"` thank-you line and resets the fields,
 * exactly like the React reference. The heading, blurb and clinic
 * information column stay static in `Appointment.astro`. Typed
 * `SubmitEvent<HTMLFormElement>` — the legacy handler type is deprecated in
 * React 19.
 */
export function AppointmentForm() {
  const [values, setValues] = useState<AppointmentValues>(initialValues)
  const [errors, setErrors] = useState<Partial<Record<keyof AppointmentValues, string>>>({})
  const [confirmation, setConfirmation] = useState('')

  const handleChange = (field: keyof AppointmentValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }))
    }
  }

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const result = appointmentSchema.safeParse(values)
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof AppointmentValues, string>> = {}
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof AppointmentValues
        fieldErrors[field] ??= issue.message
      }
      setErrors(fieldErrors)
      setConfirmation('')
      return
    }
    setConfirmation(
      `Thank you, ${result.data.name}. We will contact you shortly to confirm your appointment.`,
    )
    setValues(initialValues)
    setErrors({})
  }

  const fields = [
    { key: 'name', type: 'text', placeholder: 'Name' },
    { key: 'email', type: 'email', placeholder: 'Email' },
    { key: 'phone', type: 'tel', placeholder: 'Phone' },
  ] as const

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-4">
      {fields.map((field) => (
        <div key={field.key}>
          <label htmlFor={`md-${field.key}`} className="sr-only">
            {field.placeholder}
          </label>
          <input
            id={`md-${field.key}`}
            type={field.type}
            placeholder={field.placeholder}
            value={values[field.key]}
            onChange={(event) => handleChange(field.key, event.target.value)}
            aria-invalid={Boolean(errors[field.key])}
            aria-describedby={errors[field.key] ? `md-${field.key}-error` : undefined}
            className="h-12 w-full rounded-md border border-gray-200 px-4 text-sm text-ink placeholder:text-mist focus:border-brand focus:outline-none"
          />
          {errors[field.key] && (
            <p id={`md-${field.key}-error`} className="mt-1 text-xs text-brand-dark">
              {errors[field.key]}
            </p>
          )}
        </div>
      ))}
      <div>
        <label htmlFor="md-department" className="sr-only">
          Department
        </label>
        <select
          id="md-department"
          value={values.department}
          onChange={(event) => handleChange('department', event.target.value)}
          aria-invalid={Boolean(errors.department)}
          aria-describedby={errors.department ? 'md-department-error' : undefined}
          className="h-12 w-full rounded-md border border-gray-200 px-4 text-sm text-ink focus:border-brand focus:outline-none"
        >
          <option value="">Select Department</option>
          {departments.map((department) => (
            <option key={department} value={department}>
              {department}
            </option>
          ))}
        </select>
        {errors.department && (
          <p id="md-department-error" className="mt-1 text-xs text-brand-dark">
            {errors.department}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="md-message" className="sr-only">
          Message
        </label>
        <textarea
          id="md-message"
          placeholder="Message"
          rows={4}
          value={values.message}
          onChange={(event) => handleChange('message', event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'md-message-error' : undefined}
          className="w-full rounded-md border border-gray-200 px-4 py-3 text-sm text-ink placeholder:text-mist focus:border-brand focus:outline-none"
        />
        {errors.message && (
          <p id="md-message-error" className="mt-1 text-xs text-brand-dark">
            {errors.message}
          </p>
        )}
      </div>
      <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
        Request Appointment
      </Button>
      {confirmation && (
        <p role="status" className="text-sm font-semibold text-brand">
          {confirmation}
        </p>
      )}
    </form>
  )
}

export default AppointmentForm
