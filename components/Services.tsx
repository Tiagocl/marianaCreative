const services = [
  {
    title: "Templates Personalizados ",
    description: "Criação de templates editáveis (post e story), pensados à medida de cada marca, para comunicar com mais coerência e menos esforço.",
    icon: (
      <div className="icon-wrap">
        <img
          src="/templates.png?v=2"
          alt="Ícone de redes sociais"
          className="icon-3d"
        />
      </div>
    )
  },
  {
    title: "Gestão de Redes Sociais",
    description: "Gestão e criação de conteúdos para marcas, com foco em organização, estratégia e coerência visual.",
    icon: (
      <div className="icon-wrap">
        <img
          src="/graphics.png?v=2"
          alt="Ícone de redes sociais"
          className="icon-3d"
        />
      </div>
    )
  },
  {
    title: "Criação de Identidade Visual",
    description: "Soluções visuais pensadas para marcas que precisam de clareza, coerência e organização na sua comunicação.",
    icon: (
      <div className="icon-wrap">
        <img
          src="/design.png?v=2"
          alt="Ícone de redes sociais"
          className="icon-3d"
        />
      </div>
    )
  },
  // {
  //   title: "Criação de Landing Pages",
  //   description: "Páginas web estratégicas e otimizadas para converter visitantes em clientes e comunicar a essência da sua marca.",
  //   icon: "💻"
  // }
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-[#2a2a2a] mb-4">
            Serviços
          </h2>
          <div className="w-20 h-1 bg-[#A9C694] rounded-full mx-auto" />
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-[#F6F8F4] rounded-3xl p-6 md:p-7 border border-gray-100 hover:border-[#A9C694] hover:shadow-lg transition-all duration-300 group w-full max-w-[380px] mx-auto"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="mb-7 flex items-center justify-center rounded-2xl ">
                <div className="text-6xl leading-none group-hover:scale-105 transition-transform duration-300">
                  {service.icon}
                </div>
              </div>
              <h3 className="text-[1.25rem] md:text-[1.5rem] font-semibold tracking-[-0.02em] text-[#2a2a2a] mb-3 leading-tight">
                {service.title}
              </h3>
              <p className="text-lg md:text-md text-gray-600 leading-relaxed max-w-[27ch]">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
