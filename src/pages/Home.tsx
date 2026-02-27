import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';

export default function Home() {
  const experiments: {
    id: string;
    title: string;
    description: ReactNode;
    imageSrc: string;
    path: string;
  }[] = [
    {
      id: 'bahasa-handuk',
      title: 'Bahasa Handuk',
      description: (
        <>
          Translator Bahasa Handuk-nya Yatno (Tiktok:{' '}
          <a
            href="https://www.tiktok.com/@selaluyatno"
            target="_blank"
            rel="noreferrer"
            className="text-black/60 hover:text-black transition-colors duration-200 hover-underline"
          >
            @selaluyatno
          </a>
          )
        </>
      ),
      imageSrc: '/images/bahasa-handuk.jpg',
      path: '/bahasa-handuk'
    }
  ];

  return (
    <Layout>
      <header className="mb-24">
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.1] tracking-tight mb-6">
          Weird Little Games<br />
          & Silly Things <br />
          by Pandu
        </h1>
        <p className="text-lg md:text-xl text-black/50 max-w-xl font-light leading-relaxed">
          Small internet experiments about time, life, and other things we pretend not to think about.
        </p>
      </header>

      <section>
        <h2 className="text-sm font-semibold uppercase tracking-widest text-black/30 mb-8">
          Experiments
        </h2>

        <div className="rounded-3xl border border-black/5 bg-black/[0.01] p-3 md:p-4">
          <div className="grid grid-cols-1 gap-4">
            {experiments.map((exp) => (
              <Link
                key={exp.id}
                to={exp.path}
                className="group block rounded-3xl border border-black/5 bg-white hover:bg-black/[0.01] transition-colors duration-200 overflow-hidden"
              >
                <div className="aspect-[16/9] bg-black/[0.02]">
                  <img
                    src={exp.imageSrc}
                    alt={exp.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="p-5 md:p-6">
                  <h3 className="font-display text-2xl md:text-3xl font-medium mb-2 inline-block hover-underline">
                    {exp.title}
                  </h3>
                  <p className="text-black/50 font-light">
                    {exp.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
