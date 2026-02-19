export default function About() {
  return (
    <section id="about" className="bg-[#F6F8F4] px-6 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="relative">
          
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2.25rem] bg-[linear-gradient(160deg,#6f8b6f_0%,#7f997d_45%,#aec2a7_100%)] shadow-[0_30px_60px_-35px_rgba(33,50,33,0.45)]">
             
            </div>
          </div>

          <div className="space-y-7">
            <p className="text-sm font-medium tracking-[0.28em] text-[#9cb88a]">SOBRE MIM</p>
            <h2 className="max-w-[14ch] font-serif text-5xl leading-[1.03] text-[#1f2b23] md:text-6xl">
              Comunico marcas <span className="italic">como se fossem</span> minhas.
            </h2>
            <p className="max-w-2xl text-lg leading-relaxed text-[#5d6f64]">
              Licenciada em Ciências da Comunicação pela Universidade do Minho, sou apaixonada por comunicar marcas com intenção, olhar para o público com atenção e compreender o que realmente faz sentido para quem está do outro lado.
            </p>
            <p className="max-w-2xl text-lg leading-relaxed text-[#5d6f64]">
              Dou-te liberdade para focares no que importa no teu negócio, enquanto cuido da tua presença digital com estratégia, coerência e cuidado.
            </p>

            <div className="grid gap-3 pt-2 text-[#2a3a31] sm:grid-cols-2">
              <p className="flex items-center gap-3 text-xl">
                <span className="text-[#a9c694]">✦</span> Estratégia
              </p>
              <p className="flex items-center gap-3 text-xl">
                <span className="text-[#a9c694]">✦</span> Coerência visual
              </p>
              <p className="flex items-center gap-3 text-xl">
                <span className="text-[#a9c694]">✦</span> Atenção ao detalhe
              </p>
              <p className="flex items-center gap-3 text-xl">
                <span className="text-[#a9c694]">✦</span> Liberdade para ti
              </p>
            </div>

            {/* <div className="pt-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-3 rounded-full bg-[#17231f] px-9 py-4 text-lg font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-[#223129]"
              >
                Vamos conversar <span aria-hidden>→</span>
              </a>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}
