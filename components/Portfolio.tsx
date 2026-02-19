export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 px-6 bg-[#E3ECDC]/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-[#2a2a2a] mb-4">
            Portfólio
          </h2>
          <div className="w-20 h-1 bg-[#A9C694] rounded-full mx-auto mb-6" />
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Projetos criados com dedicação, estratégia e atenção ao detalhe
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="bg-white rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer"
            >
              <div className="aspect-square bg-linear-to-br from-[#A9C694]/20 to-[#E3ECDC]/40 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                <span className="text-6xl opacity-40">📸</span>
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl font-semibold text-[#2a2a2a] mb-2">
                  Projeto {item}
                </h3>
                <p className="text-gray-600 text-sm">
                  Estratégia visual e gestão de conteúdo
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
