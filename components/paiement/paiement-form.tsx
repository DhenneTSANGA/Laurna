"use client"

import { useState, useEffect, Suspense } from "react"
import { CreditCard, Check, ShieldCheck } from "lucide-react"
import { useSearchParams } from "next/navigation"
import { motion } from "framer-motion"

const prestations = [
  "Pose Gel",
  "Extensions",
  "Nail Art",
  "Remplissage",
  "Manucure",
  "P\u00e9dicure",
]

function PaiementFormInner() {
  const [submitted, setSubmitted] = useState(false)
  const searchParams = useSearchParams()
  const initialService = searchParams.get("service") || ""
  const [selectedService, setSelectedService] = useState(initialService)

  useEffect(() => {
    if (initialService) {
      setSelectedService(initialService)
    }
  }, [initialService])

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mt-8 flex flex-col items-center py-12 text-center"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
          <Check className="h-8 w-8 text-green-600 dark:text-green-400" />
        </div>
        <h3 className="mt-6 font-serif text-2xl text-card-foreground">
          {"Paiement r\u00e9ussi\u2009!"}
        </h3>
        <p className="mt-2 text-muted-foreground">
          {"Merci pour votre paiement. Un reçu a été envoyé à votre adresse email. Nous avons hâte de vous voir !"}
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-6 text-sm font-medium text-primary underline underline-offset-4"
        >
          {"Effectuer un autre paiement"}
        </button>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <label htmlFor="prestation" className="text-sm font-medium text-card-foreground">
          Prestation \u00e0 régler
        </label>
        <select
          id="prestation"
          name="prestation"
          required
          className="rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          value={selectedService}
          onChange={(e) => setSelectedService(e.target.value)}
        >
          <option value="" disabled>
            {"Choisissez une prestation"}
          </option>
          {prestations.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-sm font-medium text-card-foreground">
            Nom sur la carte
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Mme Jean Dupont"
            className="rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-sm font-medium text-card-foreground">
            Email pour le reçu
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="votre@email.com"
            className="rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="card" className="text-sm font-medium text-card-foreground">
          Num\u00e9ro de carte
        </label>
        <div className="relative">
          <input
            id="card"
            name="card"
            type="text"
            required
            placeholder="0000 0000 0000 0000"
            className="w-full rounded-lg border border-input bg-background px-4 py-3 pl-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
          <CreditCard className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="expiry" className="text-sm font-medium text-card-foreground">
            Date d&apos;expiration
          </label>
          <input
            id="expiry"
            name="expiry"
            type="text"
            required
            placeholder="MM/AA"
            className="rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="cvc" className="text-sm font-medium text-card-foreground">
            CVC
          </label>
          <input
            id="cvc"
            name="cvc"
            type="text"
            required
            placeholder="123"
            className="rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <ShieldCheck className="h-4 w-4 text-green-600" />
        {"Paiement s\u00e9curis\u00e9. Vos donn\u00e9es sont encrypt\u00e9es."}
      </div>

      <button
        type="submit"
        className="flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
      >
        {"Payer maintenant"}
      </button>
    </form>
  )
}

export function PaiementForm() {
  return (
    <Suspense fallback={<div className="py-12 text-center">Chargement du formulaire...</div>}>
      <PaiementFormInner />
    </Suspense>
  )
}
