export default function Home() {
  return (
    <main className="min-h-screen bg-white overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 backdrop-blur-md bg-white/80 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center">
            <span className="text-white font-bold text-sm">✦</span>
          </div>
          <span className="font-bold text-gray-900 text-lg">Lumina</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-gray-600 hover:text-violet-600 transition-colors text-sm font-medium">Features</a>
          <a href="#how" className="text-gray-600 hover:text-violet-600 transition-colors text-sm font-medium">How it works</a>
          <a href="#pricing" className="text-gray-600 hover:text-violet-600 transition-colors text-sm font-medium">Pricing</a>
        </div>
        <button className="bg-gradient-to-r from-violet-600 to-pink-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-violet-200">
          Get Started Free
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 text-center overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />
        <div className="absolute top-10 right-1/4 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: "2s" }} />

        <div className="relative max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-violet-50 to-pink-50 border border-violet-200 rounded-full px-4 py-2 mb-8">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-sm font-medium text-violet-700">Now in public beta — Join 10,000+ users</span>
          </div>

          <h1 className="text-6xl md:text-7xl font-extrabold text-gray-900 leading-tight mb-6">
            Create something{" "}
            <span className="bg-gradient-to-r from-violet-600 via-pink-600 to-orange-500 bg-clip-text text-transparent">
              extraordinary
            </span>
          </h1>

          <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            Lumina helps you build stunning digital experiences with the power of AI. Design, create, and launch — all in one place.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto bg-gradient-to-r from-violet-600 to-pink-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:opacity-90 transition-all shadow-xl shadow-violet-200 hover:shadow-2xl hover:shadow-violet-300 hover:-translate-y-0.5">
              Start for free →
            </button>
            <button className="w-full sm:w-auto flex items-center justify-center gap-2 text-gray-700 px-8 py-4 rounded-full text-lg font-semibold border border-gray-200 hover:border-violet-300 hover:text-violet-600 transition-all">
              <span>▶</span> Watch demo
            </button>
          </div>

          {/* Hero image placeholder */}
          <div className="mt-16 relative">
            <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10 pointer-events-none" />
            <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-2xl shadow-gray-200 bg-gradient-to-br from-violet-50 via-pink-50 to-orange-50 h-80 flex items-center justify-center">
              <div className="grid grid-cols-3 gap-4 p-8 w-full max-w-lg">
                {[
                  { color: "from-violet-400 to-violet-600", label: "Analytics" },
                  { color: "from-pink-400 to-pink-600", label: "Design" },
                  { color: "from-orange-400 to-orange-600", label: "Deploy" },
                  { color: "from-cyan-400 to-cyan-600", label: "Collaborate" },
                  { color: "from-green-400 to-green-600", label: "Automate" },
                  { color: "from-yellow-400 to-yellow-600", label: "Scale" },
                ].map((item) => (
                  <div key={item.label} className={`bg-gradient-to-br ${item.color} rounded-xl p-4 text-white text-center shadow-lg`}>
                    <div className="text-2xl mb-1">✦</div>
                    <div className="text-xs font-semibold">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-6 bg-gradient-to-r from-violet-600 via-pink-600 to-orange-500">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {[
            { value: "10K+", label: "Active Users" },
            { value: "99.9%", label: "Uptime" },
            { value: "500+", label: "Templates" },
            { value: "4.9★", label: "Rating" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-4xl font-extrabold mb-1">{stat.value}</div>
              <div className="text-white/80 text-sm font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
              Everything you need to{" "}
              <span className="bg-gradient-to-r from-violet-600 to-pink-600 bg-clip-text text-transparent">
                succeed
              </span>
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Powerful tools designed to help you move faster and build better.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: "🎨",
                title: "Beautiful Design",
                desc: "Stunning templates and a drag-and-drop editor to create pixel-perfect designs.",
                gradient: "from-violet-500 to-purple-600",
                bg: "from-violet-50 to-purple-50",
                border: "border-violet-100",
              },
              {
                icon: "⚡",
                title: "Lightning Fast",
                desc: "Optimized for performance with edge deployment and global CDN.",
                gradient: "from-pink-500 to-rose-600",
                bg: "from-pink-50 to-rose-50",
                border: "border-pink-100",
              },
              {
                icon: "🤖",
                title: "AI Powered",
                desc: "Let AI write your copy, generate images, and suggest improvements.",
                gradient: "from-orange-500 to-amber-600",
                bg: "from-orange-50 to-amber-50",
                border: "border-orange-100",
              },
              {
                icon: "🔒",
                title: "Secure by Default",
                desc: "Enterprise-grade security with SSL, DDoS protection, and more.",
                gradient: "from-cyan-500 to-blue-600",
                bg: "from-cyan-50 to-blue-50",
                border: "border-cyan-100",
              },
              {
                icon: "📊",
                title: "Deep Analytics",
                desc: "Understand your audience with real-time insights and custom reports.",
                gradient: "from-green-500 to-emerald-600",
                bg: "from-green-50 to-emerald-50",
                border: "border-green-100",
              },
              {
                icon: "🌍",
                title: "Global Scale",
                desc: "Deploy to 200+ locations worldwide with zero configuration.",
                gradient: "from-yellow-500 to-orange-600",
                bg: "from-yellow-50 to-orange-50",
                border: "border-yellow-100",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className={`bg-gradient-to-br ${feature.bg} border ${feature.border} rounded-2xl p-6 hover:shadow-lg transition-all hover:-translate-y-1`}
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${feature.gradient} rounded-xl flex items-center justify-center text-2xl mb-4 shadow-lg`}>
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="py-24 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
              Up and running in{" "}
              <span className="bg-gradient-to-r from-cyan-500 to-violet-600 bg-clip-text text-transparent">
                3 steps
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Choose a template",
                desc: "Pick from 500+ professionally designed templates or start from scratch.",
                color: "text-violet-600",
                bg: "bg-violet-100",
              },
              {
                step: "02",
                title: "Customize with AI",
                desc: "Use our AI assistant to personalize content, colors, and layout instantly.",
                color: "text-pink-600",
                bg: "bg-pink-100",
              },
              {
                step: "03",
                title: "Launch & grow",
                desc: "Publish with one click and watch your audience grow with built-in tools.",
                color: "text-orange-600",
                bg: "bg-orange-100",
              },
            ].map((item, i) => (
              <div key={item.step} className="relative text-center">
                {i < 2 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-gray-300 to-transparent z-0" />
                )}
                <div className={`w-16 h-16 ${item.bg} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                  <span className={`text-2xl font-extrabold ${item.color}`}>{item.step}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
              Simple,{" "}
              <span className="bg-gradient-to-r from-green-500 to-cyan-600 bg-clip-text text-transparent">
                transparent
              </span>{" "}
              pricing
            </h2>
            <p className="text-gray-500 text-lg">No hidden fees. Cancel anytime.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Starter",
                price: "Free",
                desc: "Perfect for personal projects",
                features: ["5 projects", "Basic templates", "1GB storage", "Community support"],
                cta: "Get started",
                highlight: false,
                gradient: "from-gray-100 to-gray-50",
                border: "border-gray-200",
                btnClass: "bg-gray-900 text-white hover:bg-gray-700",
              },
              {
                name: "Pro",
                price: "$19",
                desc: "For growing businesses",
                features: ["Unlimited projects", "500+ templates", "50GB storage", "Priority support", "AI assistant", "Custom domain"],
                cta: "Start free trial",
                highlight: true,
                gradient: "from-violet-600 to-pink-600",
                border: "border-transparent",
                btnClass: "bg-white text-violet-600 hover:bg-violet-50",
              },
              {
                name: "Enterprise",
                price: "$99",
                desc: "For large teams",
                features: ["Everything in Pro", "Unlimited storage", "Dedicated support", "SSO & SAML", "SLA guarantee", "Custom integrations"],
                cta: "Contact sales",
                highlight: false,
                gradient: "from-gray-100 to-gray-50",
                border: "border-gray-200",
                btnClass: "bg-gray-900 text-white hover:bg-gray-700",
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-2xl p-6 border ${plan.border} ${plan.highlight ? `bg-gradient-to-br ${plan.gradient} text-white shadow-2xl shadow-violet-200 scale-105` : `bg-gradient-to-br ${plan.gradient}`}`}
              >
                {plan.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-xs font-bold px-4 py-1 rounded-full">
                    MOST POPULAR
                  </div>
                )}
                <div className={`text-sm font-semibold mb-1 ${plan.highlight ? "text-white/80" : "text-gray-500"}`}>{plan.name}</div>
                <div className={`text-4xl font-extrabold mb-1 ${plan.highlight ? "text-white" : "text-gray-900"}`}>
                  {plan.price}
                  {plan.price !== "Free" && <span className="text-lg font-normal">/mo</span>}
                </div>
                <div className={`text-sm mb-6 ${plan.highlight ? "text-white/70" : "text-gray-400"}`}>{plan.desc}</div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className={`flex items-center gap-2 text-sm ${plan.highlight ? "text-white/90" : "text-gray-600"}`}>
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${plan.highlight ? "bg-white/20" : "bg-green-100 text-green-600"}`}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${plan.btnClass}`}>
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="relative bg-gradient-to-br from-violet-600 via-pink-600 to-orange-500 rounded-3xl p-12 overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
            <div className="relative">
              <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
                Ready to get started?
              </h2>
              <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
                Join thousands of creators and businesses building with Lumina today.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button className="w-full sm:w-auto bg-white text-violet-600 px-8 py-4 rounded-full text-lg font-bold hover:bg-violet-50 transition-all shadow-xl">
                  Start for free →
                </button>
                <button className="w-full sm:w-auto text-white border border-white/40 px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/10 transition-all">
                  Talk to sales
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-gray-100">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center">
              <span className="text-white font-bold text-xs">✦</span>
            </div>
            <span className="font-bold text-gray-900">Lumina</span>
          </div>
          <p className="text-gray-400 text-sm">© 2025 Lumina. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-400 hover:text-gray-600 text-sm transition-colors">Privacy</a>
            <a href="#" className="text-gray-400 hover:text-gray-600 text-sm transition-colors">Terms</a>
            <a href="#" className="text-gray-400 hover:text-gray-600 text-sm transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
