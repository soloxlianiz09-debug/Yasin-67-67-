import type { ChangeEvent } from 'react'

interface FormFieldProps {
  label: string
  type?: string
  value: string
  onChange: (value: string) => void
}

export default function FormField({ label, type = 'text', value, onChange }: FormFieldProps) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-600"
      />
    </label>
  )
}
