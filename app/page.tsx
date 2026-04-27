const email = 'nathanofficialmail@gmail.com';

const services = [
  'Business websites',
  'Company websites',
  'Landing pages',
  'Portfolio websites',
  'Service websites',
  'Custom web solutions',
];

const audiences = [
  'Business owners',
  'Entrepreneurs',
  'Startups',
  'Personal brands',
  'Coaches and consultants',
  'Local companies',
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.35),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(20,184,166,0.25),transparent_35%)]" />
        <div className="relative mx-auto max-w-6xl px-6 py-8 sm:py-10">
          <nav className="flex items-center justify-between">
            <div className="text-lg font-bold tracking-tight">Nathaniel</div>
            <a href={`mailto:${email}`} className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-slate-200">
              Contact Me
            </a>
          </nav>

          <div className="grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
            <div>
              <p className="mb-4 inline-flex rounded-full border border-white/20 px-4 py-2 text-sm text-slate-200">
                Web Development Partner Program
              </p>
              <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Earn 30% commission by referring website clients.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                I’m Nathaniel, a full-stack developer helping businesses and companies build clean, modern, mobile-friendly websites. I’m looking for serious content creators and marketers to partner with.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a href={`mailto:${email}?subject=Partnership Inquiry`} className="rounded-full bg-blue-500 px-7 py-3 text-center font-semibold text-white transition hover:bg-blue-400">
                  Become a Partner
                </a>
                <a href="#how-it-works" className="rounded-full border border-white/20 px-7 py-3 text-center font-semibold text-white transition hover:bg-white/10">
                  See How It Works
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur">
              <div className="rounded-2xl bg-white p-6 text-slate-950">
                <div className="mb-6 h-44 rounded-2xl bg-gradient-to-br from-blue-100 via-slate-100 to-teal-100 p-5">
                  <div className="h-full rounded-xl border border-slate-200 bg-white/80 p-4 shadow-sm">
                    <div className="mb-4 h-3 w-24 rounded-full bg-slate-300" />
                    <div className="mb-3 h-4 w-4/5 rounded-full bg-slate-800" />
                    <div className="mb-3 h-4 w-3/5 rounded-full bg-slate-400" />
                    <div className="mt-6 grid grid-cols-3 gap-3">
                      <div className="h-14 rounded-xl bg-blue-100" />
                      <div className="h-14 rounded-xl bg-slate-100" />
                      <div className="h-14 rounded-xl bg-teal-100" />
                    </div>
                  </div>
                </div>
                <h2 className="text-2xl font-bold">Simple referral model</h2>
                <p className="mt-3 text-slate-600">Refer the right client. I handle the project. You earn after the client pays.</p>
                <div className="mt-6 rounded-2xl bg-slate-950 p-5 text-white">
                  <p className="text-sm text-slate-300">Example</p>
                  <p className="mt-1 text-3xl font-bold">$1,000 project = $300 commission</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Who this is for</h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            This partnership is for creators, marketers, and online pages with audiences that may need professional websites.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {audiences.map((item) => (
            <div key={item} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="font-semibold">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">How it works</h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {[
              ['1', 'You refer a client', 'Send me a business owner or company that needs a website.'],
              ['2', 'I handle the project', 'I manage the design, development, communication, and delivery.'],
              ['3', 'You get paid', 'Once the client pays, you receive 30% commission from the project.'],
            ].map(([number, title, text]) => (
              <div key={number} className="rounded-3xl bg-slate-50 p-8">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-blue-500 font-bold text-white">{number}</div>
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Websites I build</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              I create professional websites that help businesses look credible, explain their services clearly, and convert visitors into customers.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {services.map((service) => (
              <div key={service} className="rounded-2xl border border-slate-200 bg-white p-5 font-semibold shadow-sm">
                {service}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 py-20 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Ready to partner?</h2>
          <p className="mt-4 text-lg leading-8 text-slate-300">
            Send me an email with your page, audience type, and how you would promote the service. I’m looking for professional partners, not spam promotion.
          </p>
          <a href={`mailto:${email}?subject=Partnership Inquiry`} className="mt-8 inline-flex rounded-full bg-blue-500 px-8 py-4 font-semibold text-white transition hover:bg-blue-400">
            Email {email}
          </a>
        </div>
      </section>
    </main>
  );
}
