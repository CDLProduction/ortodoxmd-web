// Calea fisierului: src/pages/AnuarPage.tsx

const evenimenteAnuale = [
    { luna: "Ianuarie", evenimente: ["1 Ianuarie - Sf. Vasile cel Mare", "6 Ianuarie - Botezul Domnului (Boboteaza)"] },
    { luna: "Februarie", evenimente: ["2 Februarie - Întâmpinarea Domnului"] },
    { luna: "Martie", evenimente: ["25 Martie - Buna Vestire"] },
];

export default function AnuarPage() {
  return (
    <div>
      <h1 className="font-serif text-4xl font-bold">Anuar Bisericesc 2025</h1>
      <div className="space-y-8 mt-8">{evenimenteAnuale.map(lunaData => (
          <div key={lunaData.luna}>
            <h2 className="font-serif text-3xl font-bold text-light-secondary dark:text-dark-secondary border-b-2 border-light-border dark:border-dark-border pb-2 mb-4">{lunaData.luna}</h2>
            <ul className="list-disc list-inside space-y-3">{lunaData.evenimente.map(ev => <li key={ev} className="text-lg">{ev}</li>)}</ul>
          </div>
      ))}</div>
    </div>
  );
}
