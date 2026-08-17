import type { Metadata } from "next";
import { Mail, MessageCircle, MapPin } from "lucide-react";
import CompanyPageLayout from "@/components/company/CompanyPageLayout";
import ContactForm from "@/components/company/ContactForm";

export const metadata: Metadata = {
  title: "Contact — CareerShield AI",
  description:
    "Get in touch with CareerShield AI for support, partnerships, press inquiries, and careers.",
};

const contactChannels = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@careershield.ai",
    hint: "General inquiries & support",
  },
  {
    icon: MessageCircle,
    label: "Support",
    value: "support@careershield.ai",
    hint: "Product help & bug reports",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Remote-first",
    hint: "Team across US, EU & APAC",
  },
];

export default function ContactPage() {
  return (
    <CompanyPageLayout
      badge="Contact"
      title="We'd love to hear from you"
      description="Questions about the platform, partnerships, press, or careers — reach out and we'll get back within 1–2 business days."
      accent="amber"
    >
      <div className="grid gap-8 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-2">
          {contactChannels.map(({ icon: Icon, label, value, hint }) => (
            <div
              key={label}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl"
            >
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-accent-amber/15 text-accent-amber">
                <Icon className="h-4 w-4" />
              </div>
              <p className="text-xs font-medium uppercase tracking-wider text-white/40">
                {label}
              </p>
              <p className="mt-1 text-sm font-medium text-white">{value}</p>
              <p className="mt-1 text-xs text-white/40">{hint}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl lg:col-span-3 lg:p-8">
          <h2 className="mb-6 font-display text-lg font-semibold text-white">
            Send a message
          </h2>
          <ContactForm />
        </div>
      </div>
    </CompanyPageLayout>
  );
}
