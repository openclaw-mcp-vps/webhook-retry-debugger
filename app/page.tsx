export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-24">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          API Monitoring
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Debug Webhook Failures<br />
          <span className="text-[#58a6ff]">with Retry Analytics</span>
        </h1>
        <p className="text-[#8b949e] text-lg max-w-xl mx-auto mb-8">
          Track delivery success rates, pinpoint failure patterns, and optimize retry strategies — all in one dashboard built for backend developers and SaaS teams.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Debugging — $15/mo
        </a>
        <div className="mt-10 grid grid-cols-3 gap-6 text-center">
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
            <div className="text-2xl font-bold text-[#58a6ff]">99.9%</div>
            <div className="text-xs text-[#8b949e] mt-1">Delivery Visibility</div>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
            <div className="text-2xl font-bold text-[#58a6ff]">&lt;1s</div>
            <div className="text-xs text-[#8b949e] mt-1">Event Ingestion</div>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
            <div className="text-2xl font-bold text-[#58a6ff]">∞</div>
            <div className="text-xs text-[#8b949e] mt-1">Retry Tracking</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$15</div>
          <div className="text-[#8b949e] text-sm mb-6">/month</div>
          <ul className="text-left space-y-3 mb-8 text-sm text-[#c9d1d9]">
            <li className="flex items-center gap-2"><span className="text-[#58a6ff] font-bold">✓</span> Unlimited webhook endpoints</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff] font-bold">✓</span> Real-time failure alerts</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff] font-bold">✓</span> Retry pattern analytics</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff] font-bold">✓</span> 90-day event history</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff] font-bold">✓</span> Background job monitoring</li>
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
            <h3 className="font-semibold text-white mb-2">How does webhook tracking work?</h3>
            <p className="text-[#8b949e] text-sm">Point your webhook source at our API endpoint. We capture every delivery attempt, log the response codes, and track retries automatically — no SDK required.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
            <h3 className="font-semibold text-white mb-2">Which webhook providers are supported?</h3>
            <p className="text-[#8b949e] text-sm">Any HTTP-based webhook works — Stripe, GitHub, Shopify, Twilio, or your own custom events. If it sends a POST request, we can track it.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
            <h3 className="font-semibold text-white mb-2">Can I cancel anytime?</h3>
            <p className="text-[#8b949e] text-sm">Yes. Cancel anytime from your billing portal with no questions asked. Your data is retained for 30 days after cancellation.</p>
          </div>
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs">
        &copy; {new Date().getFullYear()} Webhook Retry Debugger. All rights reserved.
      </footer>
    </main>
  )
}
