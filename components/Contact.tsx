"use client";

import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-[#2a2a2a] mb-4">
            Vamos Trabalhar Juntos
          </h2>
          <div className="w-20 h-1 bg-[#A9C694] rounded-full mx-auto mb-6" />
          <p className="text-lg text-gray-600">
            Pronta para dar vida à sua marca com estratégia e criatividade
          </p>
        </div>
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                Nome
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-6 py-3 rounded-full border border-gray-200 focus:border-[#A9C694] focus:outline-none focus:ring-2 focus:ring-[#A9C694]/20 transition-all"
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-6 py-3 rounded-full border border-gray-200 focus:border-[#A9C694] focus:outline-none focus:ring-2 focus:ring-[#A9C694]/20 transition-all"
                required
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                Mensagem
              </label>
              <textarea
                id="message"
                rows={6}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-6 py-3 rounded-3xl border border-gray-200 focus:border-[#A9C694] focus:outline-none focus:ring-2 focus:ring-[#A9C694]/20 transition-all resize-none"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full px-10 py-4 bg-[#A9C694] text-white rounded-full font-medium text-lg hover:bg-[#98b583] transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              Enviar Mensagem
            </button>
          </form>
        </div>
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">Ou entre em contato através de:</p>
          <div className="flex justify-center gap-6">
            <a
              href="mailto:hello@marianacreative.com"
              className="text-[#A9C694] hover:text-[#98b583] transition-colors"
            >
              Email
            </a>
            <span className="text-gray-300">|</span>
            <a
              href="https://instagram.com/marianacreative"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#A9C694] hover:text-[#98b583] transition-colors"
            >
              Instagram
            </a>
            <span className="text-gray-300">|</span>
            <a
              href="https://linkedin.com/in/marianamoreira"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#A9C694] hover:text-[#98b583] transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
