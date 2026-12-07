"use client"

import React, { useEffect, useState } from "react"
import { CheckCircle2, Loader2, Mail, Send, TriangleAlert } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Section } from "@/components/ui/section"
import { SectionHeader } from "@/components/ui/section-header"
import { Textarea } from "@/components/ui/textarea"
import { getSection, site } from "@/content/site"
import { SocialLinks } from "./social-links"

type FieldName = "name" | "email" | "phone" | "subject" | "message"

const fields: {
  name: FieldName
  label: string
  type?: string
  autoComplete?: string
  optional?: boolean
  multiline?: boolean
}[] = [
  { name: "name", label: "Nome", type: "text", autoComplete: "name" },
  { name: "email", label: "E-mail", type: "email", autoComplete: "email" },
  { name: "phone", label: "Telefone", type: "tel", autoComplete: "tel", optional: true },
  { name: "subject", label: "Assunto", type: "text" },
  { name: "message", label: "Mensagem", multiline: true },
]

export function Contact() {
  const meta = getSection("contact")

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: "" })
  const [csrfToken, setCsrfToken] = useState<string>("")

  useEffect(() => {
    const fetchCsrf = async () => {
      try {
        const res = await fetch("/api/contact/csrf", { method: "GET", credentials: "same-origin" })
        const data = await res.json()
        setCsrfToken(data.token || "")
      } catch {
        // Silently fail; server side will also check referer/origin
      }
    }
    fetchCsrf()
  }, [])

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  const phoneRegex = /^\+?[0-9\s\-()]{8,}$/

  const validateField = (name: string, value: string) => {
    switch (name) {
      case "name":
        if (!value.trim()) return "Informe seu nome."
        return ""
      case "email":
        if (!value.trim()) return "Informe seu e-mail."
        if (!emailRegex.test(value)) return "E-mail inválido. Use o formato nome@exemplo.com."
        return ""
      case "phone":
        if (!value.trim()) return ""
        if (!phoneRegex.test(value)) return "Telefone inválido. Use só números, espaços, parênteses ou hífen."
        return ""
      case "subject":
        if (!value.trim()) return "Informe o assunto."
        return ""
      case "message":
        if (!value.trim()) return "Escreva sua mensagem."
        if (value.trim().length < 10) return "Mensagem muito curta (mínimo 10 caracteres)."
        return ""
      default:
        return ""
    }
  }

  const validateAll = () => {
    const nextErrors: Record<string, string> = {}
    Object.entries(formData).forEach(([key, value]) => {
      const err = validateField(key, value as string)
      if (err) nextErrors[key] = err
    })
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleChange = (field: keyof typeof formData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = e.target.value
    setFormData((prev) => ({ ...prev, [field]: value }))
    const err = validateField(field, value)
    setErrors((prev) => ({ ...prev, [field]: err }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus({ type: null, message: "" })
    if (!validateAll()) {
      setStatus({ type: 'error', message: "Verifique os campos destacados." })
      return
    }
    setIsSubmitting(true)
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ ...formData, csrfToken })
      })
      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.error || "Falha ao enviar mensagem.")
      }
      if (data?.test && (data?.previewUrlAdmin || data?.previewUrlUser)) {
        setStatus({ type: 'success', message: `Mensagem enviada em ambiente de testes. Pré-visualização: ${data.previewUrlAdmin || data.previewUrlUser}` })
      } else {
        setStatus({ type: 'success', message: "Mensagem enviada com sucesso! Você receberá uma confirmação por e-mail." })
      }
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" })
      setErrors({})
    } catch (err) {
      setStatus({ type: 'error', message: err instanceof Error && err.message ? err.message : "Ocorreu um erro ao enviar." })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!meta) return null

  return (
    <Section id={meta.id} tone="raised">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeader
            id={meta.id}
            number={meta.number}
            eyebrow={meta.label}
            title={meta.title}
            description="Tem uma oportunidade ou um projeto em mente? Mande uma mensagem pelo formulário ou fale comigo direto."
          />
          <a
            href={`mailto:${site.email}`}
            className="group flex items-center gap-4 rounded-2xl border border-border bg-surface-1 p-4 transition-colors hover:border-accent/60"
          >
            <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
              <Mail className="size-5" />
            </span>
            <span className="min-w-0">
              <span className="block font-mono text-xs text-muted-foreground">E-mail</span>
              <span className="block truncate text-foreground group-hover:text-accent">{site.email}</span>
            </span>
          </a>
          <p className="mb-3 mt-8 font-mono text-xs text-muted-foreground">Redes</p>
          <SocialLinks showEmail={false} />
        </div>

        <div className="rounded-2xl border border-border bg-surface-1 p-6 sm:p-8">
          <h3 className="mb-6 text-lg font-semibold text-foreground">Formulário de contato</h3>
          <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2" noValidate aria-describedby="form-status">
            <input type="hidden" name="csrfToken" value={csrfToken} />
            {fields.map((field) => {
              const error = errors[field.name]
              const errorId = `${field.name}-error`
              const common = {
                id: field.name,
                name: field.name,
                value: formData[field.name],
                onChange: handleChange(field.name),
                "aria-invalid": error ? true : undefined,
                "aria-describedby": error ? errorId : undefined,
                "aria-required": field.optional ? undefined : true,
              }
              return (
                <div key={field.name} className={field.multiline ? "sm:col-span-2" : undefined}>
                  <label htmlFor={field.name} className="mb-2 block text-sm font-medium text-foreground">
                    {field.label}
                    {field.optional ? <span className="font-normal text-muted-foreground"> (opcional)</span> : null}
                  </label>
                  {field.multiline ? (
                    <Textarea {...common} />
                  ) : (
                    <Input {...common} type={field.type} autoComplete={field.autoComplete} />
                  )}
                  {error ? (
                    <p id={errorId} className="mt-2 text-sm text-destructive">
                      {error}
                    </p>
                  ) : null}
                </div>
              )
            })}

            <div className="flex flex-col gap-4 sm:col-span-2">
              <Button type="submit" size="lg" className="w-full sm:w-auto sm:self-start" disabled={isSubmitting} aria-busy={isSubmitting}>
                {isSubmitting ? <Loader2 className="animate-spin" aria-hidden="true" /> : <Send aria-hidden="true" />}
                {isSubmitting ? "Enviando…" : "Enviar mensagem"}
              </Button>
              <div id="form-status" aria-live="polite" role="status" className="min-h-6">
                {status.type === 'success' ? (
                  <p className="flex items-start gap-2 text-sm text-accent">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    <span className="break-words">{status.message}</span>
                  </p>
                ) : null}
                {status.type === 'error' ? (
                  <p className="flex items-start gap-2 text-sm text-destructive">
                    <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    <span className="break-words">{status.message}</span>
                  </p>
                ) : null}
              </div>
            </div>
          </form>
        </div>
      </div>
    </Section>
  )
}
