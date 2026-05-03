export default function Home() {
  const faqs = [
    {
      q: 'What query log formats are supported?',
      a: 'PostgreSQL slow query logs, MySQL general/slow logs, and JSON-structured logs from popular ORMs like Prisma and Sequelize are all supported out of the box.'
    },
    {
      q: 'How are optimization recommendations generated?',
      a: 'The analyzer detects missing indexes, N+1 patterns, sequential scans, and expensive joins, then surfaces prioritized recommendations with estimated cost savings.'
    },
    {
      q: 'Is my query data kept private?',
      a: 'Yes. All uploaded logs are processed in an isolated environment, never shared, and automatically purged after 30 days. You can also delete your data at any time.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold tracking-widest uppercase">
          Database Tools
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-6">
          Visualize Database Query Costs &amp;<br className="hidden sm:block" /> Optimization Opportunities
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          Upload your query logs or connect via API. Get instant interactive dashboards showing cost breakdowns, slow query patterns, and prioritized recommendations — so you fix the right queries first.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-base transition-colors"
        >
          Start Analyzing — $25/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. No credit card required for trial.</p>

        {/* Feature pills */}
        <div className="mt-14 flex flex-wrap justify-center gap-3">
          {['Cost Breakdown Charts','Slow Query Heatmaps','N+1 Detection','Index Recommendations','Redis-Cached Results','PostgreSQL & MySQL'].map(f => (
            <span key={f} className="px-4 py-2 rounded-full bg-[#161b22] border border-[#30363d] text-sm text-[#c9d1d9]">{f}</span>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="rounded-2xl border border-[#58a6ff] bg-[#161b22] p-8 text-center shadow-lg shadow-[#58a6ff]/10">
          <p className="text-sm font-semibold text-[#58a6ff] uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-extrabold text-white mb-1">$25</p>
          <p className="text-[#8b949e] mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited log uploads',
              'Interactive cost dashboards',
              'Slow query pattern detection',
              'Automated index recommendations',
              'API access for CI/CD integration',
              'Redis-cached analysis results',
              'Email alerts for regressions',
              'Priority support'
            ].map(item => (
              <li key={item} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="rounded-xl bg-[#161b22] border border-[#30363d] p-6">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-sm text-[#8b949e] leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} DB Query Cost Analyzer. All rights reserved.
      </footer>
    </main>
  )
}
