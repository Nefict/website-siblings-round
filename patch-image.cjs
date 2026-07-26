const fs = require('fs');
let code = fs.readFileSync('src/components/Home.tsx', 'utf8');

const heroSection = `      <section className="text-center space-y-4 py-12">
        <div className="w-full max-w-2xl mx-auto mb-10 overflow-hidden rounded-3xl shadow-2xl ring-1 ring-gray-900/5 dark:ring-white/10">
          <img 
            src="/image/siblings_round_menu.png" 
            alt="Siblings Round Illustration" 
            className="w-full h-auto object-cover transition-transform duration-700 hover:scale-105"
            referrerPolicy="no-referrer"
          />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white">
          Siblings Round
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          A dark fantasy story exploring the bonds of blood, the cost of survival, and the weight of secrets.
        </p>
      </section>`;

code = code.replace(
  /<section className="text-center space-y-4 py-12">[\s\S]*?<\/section>/,
  heroSection
);

fs.writeFileSync('src/components/Home.tsx', code);
