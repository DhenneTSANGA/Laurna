"use client"

import { PaiementForm } from "@/components/paiement/paiement-form"
import { CreditCard, ShieldCheck, Zap } from "lucide-react"
import { motion } from "framer-motion"

const benefits = [
  {
    icon: ShieldCheck,
    title: "S\u00e9curis\u00e9",
    description: "Vos transactions sont prot\u00e9g\u00e9es par un cryptage de bout en bout.",
  },
  {
    icon: Zap,
    title: "Rapide",
    description: "Payez en quelques secondes et recevez votre confirmation instantan\u00e9ment.",
  },
  {
    icon: CreditCard,
    title: "Flexible",
    description: "Nous acceptons toutes les principales cartes de cr\u00e9dit.",
  },
]

export function PaiementContent() {
  return (
    <>
      <section className="bg-secondary py-20 overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <motion.p 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-2 text-sm uppercase tracking-[0.3em] text-primary"
          >
            {"Paiement en ligne"}
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-4xl text-foreground md:text-6xl"
          >
            {"Paiement"}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-4 max-w-2xl text-muted-foreground"
          >
            {"R\u00e9glez vos prestations en toute s\u00e9curit\u00e9 avant votre rendez-vous."}
          </motion.p>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-background py-16 overflow-hidden">
        <div className="mx-auto max-w-4xl px-6">
          <div className="grid gap-8 md:grid-cols-3">
            {benefits.map((benefit, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                  <benefit.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="mt-4 font-serif text-lg text-foreground">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="bg-background pb-24 overflow-hidden">
        <div className="mx-auto max-w-2xl px-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-2xl border border-border bg-card p-8 md:p-12"
          >
            <h2 className="font-serif text-2xl text-card-foreground md:text-3xl">
              {"Informations de paiement"}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {"Veuillez saisir vos coordonn\u00e9es bancaires ci-dessous."}
            </p>
            <PaiementForm />
          </motion.div>
        </div>
      </section>
    </>
  )
}
