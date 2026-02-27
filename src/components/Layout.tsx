import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col max-w-3xl mx-auto px-6 py-12 md:py-24">
      <motion.main 
        className="flex-grow"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.main>
      
      <motion.footer 
        className="mt-32 pt-8 border-t border-black/5 text-sm text-black/40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <p>
          Built by{' '}
          <a
            href="https://pandurijal.com"
            target="_blank"
            rel="noreferrer"
            className="text-black/60 hover:text-black transition-colors duration-200 hover-underline"
          >
            Pandu Rijal Pasa
          </a>
        </p>
      </motion.footer>
    </div>
  );
}
