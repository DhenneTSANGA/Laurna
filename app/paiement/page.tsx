import type { Metadata } from "next"
import { PaiementContent } from "@/components/paiement/paiement-content"

export const metadata: Metadata = {
  title: "Paiement",
  description:
    "Effectuez le paiement de vos prestations d\u2019onglerie en toute s\u00e9curit\u00e9 sur le site de laurna \u00c9clat d\u2019Ongles.",
}

export default function PaiementPage() {
  return <PaiementContent />
}
