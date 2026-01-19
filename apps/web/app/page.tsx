import { PricingCard } from "@repo/pricing/pricing-card";
import { FeatureList } from "@repo/pricing/feature-list";


export default function Page() {
  return (
    <main className="flex flex-col items-center justify-between min-h-screen p-24">
      {/* Design Token Demo: ui: vs pr: prefix */}
      <section className="w-full max-w-5xl mt-16">
        <h2 className="ui:text-2xl ui:font-semibold ui:mb-3 text-center">
          Design Token Demo
        </h2>
        <p className="text-center text-sm mb-8 opacity-70">
          Same token name (primary-500), different values per package
        </p>

        {/* Token Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="p-6 rounded-lg border border-neutral-700">
            <h3 className="font-semibold mb-4">UI Package (ui: prefix)</h3>
            <div className="ui:bg-primary-500 ui:text-sm ui:rounded-lg ui:px-5 ui:py-4 text-white">
              ui:bg-primary-500 → #3b82f6 (Blue)
            </div>
            <div className="ui:bg-secondary-500 ui:text-sm ui:rounded-lg ui:px-5 ui:py-4 text-white mt-2">
              ui:bg-secondary-500 → #8b5cf6 (Purple)
            </div>
            <div className="ui:bg-neutral-700 ui:text-sm ui:rounded-lg ui:px-5 ui:py-4 text-white mt-2">
              ui:bg-neutral-700 → #3f3f46 (Neutral)
            </div>
          </div>

          <div className="p-6 rounded-lg border border-neutral-700">
            <h3 className="font-semibold mb-4">Pricing Package (pr: prefix)</h3>
            <div className="pr:bg-primary-500 pr:text-sm pr:rounded-lg pr:px-4 pr:py-2.5 text-white">
              pr:bg-primary-500 → #10b981 (Green)
            </div>
            <div className="pr:bg-secondary-500 pr:text-sm pr:rounded-lg pr:px-4 pr:py-2.5 text-white mt-2">
              pr:bg-secondary-500 → #f59e0b (Amber)
            </div>
            <div className="pr:bg-highlight pr:text-sm pr:rounded-lg pr:px-4 pr:py-2.5 text-black mt-2">
              pr:bg-highlight → #fbbf24 (Pricing only)
            </div>
          </div>
        </div>

        {/* Mixed Usage Example */}
        <div className="p-6 rounded-lg border border-neutral-700 mb-12">
          <h3 className="font-semibold mb-4">Mixed Usage</h3>
          <div className="ui:bg-neutral-100 pr:border pr:border-primary-500 ui:rounded-lg ui:px-5 ui:py-4">
            <span className="ui:text-sm text-black">
              Background: ui:bg-neutral-100 (Design System) | Border: pr:border-primary-500 (Pricing Green)
            </span>
          </div>
        </div>

        {/* Pricing Component Example */}
        <h3 className="font-semibold mb-4 text-center">Pricing Component (uses pr: prefix)</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <PricingCard
            planName="Starter"
            price="$9"
            description="Perfect for individuals"
            ctaText="Get Started"
          >
            <FeatureList
              features={[
                { text: "5 projects", included: true },
                { text: "Basic support", included: true },
                { text: "Analytics", included: false },
              ]}
            />
          </PricingCard>

          <PricingCard
            planName="Pro"
            price="$29"
            description="Best for small teams"
            ctaText="Get Started"
            isPopular
          >
            <FeatureList
              features={[
                { text: "Unlimited projects", included: true },
                { text: "Priority support", included: true },
                { text: "Advanced analytics", included: true },
              ]}
            />
          </PricingCard>

          <PricingCard
            planName="Enterprise"
            price="$99"
            description="For large organizations"
            ctaText="Contact Sales"
          >
            <FeatureList
              features={[
                { text: "Custom solutions", included: true },
                { text: "Dedicated support", included: true },
                { text: "SLA guarantee", included: true },
              ]}
            />
          </PricingCard>
        </div>
      </section>
    </main>
  );
}
