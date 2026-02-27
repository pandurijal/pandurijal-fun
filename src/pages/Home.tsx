import { Link } from 'react-router-dom';
import Layout from '../components/Layout';

export default function Home() {
  const experiments = [
    {
      id: 'scroll-time',
      title: 'How Much Time Did You Scroll?',
      description: 'Calculate how much of your life went into your screen.',
      path: '/scroll-time'
    }
  ];

  return (
    <Layout>
      <header className="mb-24">
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.1] tracking-tight mb-6">
          Not-so-important games<br />
          and funny things<br />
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
        
        <div className="flex flex-col gap-12">
          {experiments.map((exp) => (
            <Link 
              key={exp.id} 
              to={exp.path}
              className="group block w-fit"
            >
              <h3 className="font-display text-2xl md:text-3xl font-medium mb-2 inline-block hover-underline">
                {exp.title}
              </h3>
              <p className="text-black/50 font-light">
                {exp.description}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </Layout>
  );
}
