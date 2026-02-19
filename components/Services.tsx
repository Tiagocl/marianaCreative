const services = [
  {
    title: "Templates Personalizados para Redes Sociais",
    description: "Criação de templates editáveis (post e story), pensados à medida de cada marca, para comunicar com mais coerência e menos esforço.",
    icon: "📱"
  },
  {
    title: "Gestão de Redes Sociais",
    description: "Gestão e criação de conteúdos para marcas, com foco em organização, estratégia e coerência visual.",
    icon: "📊"
  },
  {
    title: "Criação de Identidade Visual e Peças de Design",
    description: "Soluções visuais pensadas para marcas que precisam de clareza, coerência e organização na sua comunicação.",
    icon: "🎨"
  },
  {
    title: "Criação de Landing Pages",
    description: "Páginas web estratégicas e otimizadas para converter visitantes em clientes e comunicar a essência da sua marca.",
    icon: "💻"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6">
      {/* <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-[#2a2a2a] mb-4">
            Serviços
          </h2>
          <div className="w-20 h-1 bg-[#A9C694] rounded-full mx-auto" />
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 border border-gray-100 hover:border-[#A9C694] hover:shadow-lg transition-all duration-300 group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#2a2a2a] mb-4">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div> */}
    </section>
  );
}
