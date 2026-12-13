import Link from 'next/link'
import Image from '@/components/Image'
import siteMetadata from '@/data/siteMetadata'

const tags = ['AI Engineer', 'AI Consultant', 'PhD candidate']

const writing = [
  {
    href: '/blog/pdm-state-of-art',
    title: 'Predictive Maintenance in Industry 4.0',
    text: 'Where the field stands today: use cases, challenges and the main approaches.',
  },
  {
    href: '/blog/lstm-etc-anomaly-fault-predection',
    title: 'Anomaly Detection & Fault Prediction',
    text: 'My approach combining an LSTM autoencoder with Extra Trees, tested on printer-machine data.',
  },
]

export default function Home() {
  return (
    <div className="space-y-14 pb-10 pt-6 md:pt-12">
      <section className="flex flex-col-reverse items-start gap-8 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-gray-900 dark:text-gray-100 md:text-6xl">
            Hi, I&apos;m Chaimaa 👋
          </h1>
          <p className="mt-5 text-lg text-gray-600 dark:text-gray-300">
            I&apos;m an AI engineer and consultant. Right now I&apos;m doing a PhD on using AI to
            spot anomalies and predict faults in industrial machines (predictive maintenance,
            Industry 4.0).
          </p>
          <p className="mt-3 text-lg text-gray-600 dark:text-gray-300">
            I also teach data science, and I&apos;m always happy to chat about AI projects,
            consulting or collaborations.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-gray-300 px-3 py-1 text-sm text-gray-700 dark:border-gray-600 dark:text-gray-200"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${siteMetadata.email}?subject=Collaboration%20Inquiry`}
              className="rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-500"
            >
              Let&apos;s talk
            </a>
            <Link
              href="/resume"
              className="rounded-lg border border-gray-300 px-5 py-3 font-semibold text-gray-800 hover:border-teal-500 dark:border-gray-600 dark:text-gray-100"
            >
              Resume
            </Link>
            <Link
              href="/about"
              className="rounded-lg border border-gray-300 px-5 py-3 font-semibold text-gray-800 hover:border-teal-500 dark:border-gray-600 dark:text-gray-100"
            >
              More about me
            </Link>
          </div>
        </div>
        <Image
          src="/static/images/avatar.png"
          alt="Chaimaa Atraoui"
          width={192}
          height={192}
          className="h-40 w-40 rounded-full md:h-48 md:w-48"
        />
      </section>

      <section>
        <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
          What I&apos;ve been writing about
        </h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {writing.map((w) => (
            <Link
              key={w.href}
              href={w.href}
              className="rounded-xl border border-gray-200 p-5 transition hover:border-teal-500 dark:border-gray-700"
            >
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{w.title}</h3>
              <p className="mt-1 text-gray-600 dark:text-gray-400">{w.text}</p>
              <span className="mt-3 inline-block text-sm font-medium text-teal-600 dark:text-teal-400">
                Read it →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
