// Calea fisierului: src/components/Footer.tsx
// Componenta pentru subsolul paginii.

export const Footer = () => {
  return (
    <footer className="container mx-auto px-4 py-8 text-center text-light-subtle dark:text-dark-subtle">
      <p>© {new Date().getFullYear()} Mitropolia Moldovei. Toate drepturile rezervate.</p>
    </footer>
  );
};
