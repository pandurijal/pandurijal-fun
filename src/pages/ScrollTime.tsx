import { Link } from 'react-router-dom';
import Layout from '../components/Layout';

export default function ScrollTime() {
  return (
    <Layout>
      <div className="mb-16">
        <Link 
          to="/" 
          className="inline-flex items-center text-sm text-black/40 hover:text-black transition-colors duration-200 mb-12"
        >
          <span className="mr-2">←</span> Back to playground
        </Link>
        
        <h1 className="font-display text-4xl md:text-5xl font-medium leading-tight tracking-tight mb-4">
          How Much Time Did You Scroll?
        </h1>
        <p className="text-lg text-black/50 font-light">
          A small calculation. Nothing serious.
        </p>
      </div>

      {/* Placeholder for interactive app */}
      <div className="bg-black/[0.02] border border-black/[0.05] rounded-2xl p-8 md:p-12 min-h-[400px] flex items-center justify-center">
        <p className="text-black/30 text-sm font-mono tracking-wide uppercase">
          [ Interactive App Container ]
        </p>
      </div>
    </Layout>
  );
}
