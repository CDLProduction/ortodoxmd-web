// Calea fisierului: src/components/Layout.tsx
// Aceasta componenta infasoara fiecare pagina, adaugand Header-ul si Footer-ul.

import { Header } from './Header';
import { Footer } from './Footer';

type LayoutProps = {
  children: React.ReactNode;
};

export const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="bg-light-background dark:bg-dark-background text-light-text dark:text-dark-text min-h-screen font-sans">
      <Header />
      <main className="container mx-auto px-4 pb-12">
        {children}
      </main>
      <Footer />
    </div>
  );
};
