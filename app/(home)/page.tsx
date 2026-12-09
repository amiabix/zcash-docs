import Image from 'next/image';
import Link from 'next/link';

const paths = [
  {
    href: '/docs/learn',
    label: 'Learn',
    color: 'bg-zp-yellow',
    title: 'How Zcash works',
    body: 'Follow one payment from Alice to Bob and see how pools, notes, nullifiers and keys fit together.',
  },
  {
    href: '/docs/build',
    label: 'Build',
    color: 'bg-zp-green',
    title: 'Build with Zcash',
    body: 'Make your first shielded payment, then build a shop, an exchange integration or a node.',
  },
  {
    href: '/docs/tools',
    label: 'Tools',
    color: 'bg-zp-pink',
    title: 'Thus Spoke Zakura and zcash.js',
    body: 'A private test chain on your machine, and a TypeScript SDK for reading the chain and running wallets.',
  },
];

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col">
      {/* The art sits in the middle third of a 3:1 banner, so size it by height and crop the
          sides: the words stay readable on a phone instead of shrinking with the width. */}
      <section className="relative h-[clamp(280px,72vw,520px)] w-full overflow-hidden border-b bg-zp-ink">
        <Image
          src="/brand/header.png"
          alt="come Encrypt the Money, anon"
          width={4500}
          height={1500}
          priority
          className="absolute top-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2"
        />
      </section>
      <section className="mx-auto w-full max-w-5xl px-4 py-16">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-fd-muted-foreground">
          Zcash developer documentation
        </p>
        <h1 className="mt-3 max-w-2xl text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
          How private money works, and how to build with it.
        </h1>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {paths.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="group flex flex-col border bg-fd-card transition-colors hover:border-fd-primary"
            >
              <span className={`h-2 w-full ${p.color}`} />
              <div className="p-6">
                <span
                  className={`zp-mark text-xs font-semibold uppercase tracking-widest ${p.color}`}
                >
                  {p.label}
                </span>
                <h2 className="mt-4 text-lg font-semibold">{p.title}</h2>
                <p className="mt-2 text-sm text-fd-muted-foreground">{p.body}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
