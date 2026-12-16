import { ShieldCheck } from "lucide-react";
import { LeadForm } from "@/components/leads/LeadForm";
import { LEGAL_FORM_NOTE } from "@/components/leads/LegalLeadPage";

/** Lead form band for law firm visitors on pages that had no form. Uses the same form, email delivery and generate_lead event as every other page. */
export function LegalFormBand({ industry, title = "Want cases like these for your firm?", text }: { industry: string; title?: string; text?: string }) {
  return (
    <section id="get-leads" className="scroll-mt-24 relative overflow-hidden py-20 sm:py-24 px-4 md:px-8 bg-gradient-to-br from-purple-800 via-purple-900 to-stone-950 text-white">
      <div className="relative max-w-6xl mx-auto grid gap-12 lg:grid-cols-2 items-center">
        <div>
          <ShieldCheck className="w-10 h-10 text-purple-300" />
          <h2 className="mt-5 text-3xl sm:text-5xl font-black tracking-tight uppercase font-hero leading-[1.05]">{title}</h2>
          <p className="mt-5 text-[16px] sm:text-lg text-purple-100 leading-relaxed">
            {text ?? "Tell us your case types and your market. We reply within one business day with a campaign plan, built in your own ad account. Past results do not guarantee future results."}
          </p>
        </div>
        <LeadForm industry={industry} title="Request your campaign plan" companyLabel="Law firm" submitLabel="Send my request"
          subtitle={`Tell us about your firm. We reply within one business day with a plan for your market. ${LEGAL_FORM_NOTE}`} />
      </div>
    </section>
  );
}
