function App() {
  const profissionais = [
    {
      nome: "Dra. Ana Silva",
      especialidade: "Psicologia Clínica e Terapia Cognitiva",
      descricao:
        "Especialista em ansiedade, depressão e relacionamentos. Abordagem humanizada com foco no bem-estar integral do paciente.",
      horarios: ["09:00", "10:00", "14:00", "+2"],
      imagem:
        "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhl…jbGUgY3g9IjUzIiBjeT0iMzUiIHI9IjciLz48L3N2Zz4KCg==",
    },
    {
      nome: "Dr. Carlos Mendes",
      especialidade: "Psicologia Organizacional",
      descricao:
        "Focado em desenvolvimento de carreira, liderança e gestão de equipes. Experiência em grandes corporações.",
      horarios: ["08:00", "09:00", "17:00", "+1"],
      imagem:
        "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400",
    },
    {
      nome: "Dra. Mariana Costa",
      especialidade: "Psicologia Infantil e Adolescente",
      descricao:
        "Especializada no atendimento de crianças e adolescentes. Utiliza técnicas lúdicas e adaptadas para cada faixa etária.",
      horarios: ["10:00", "11:00", "14:00", "+3"],
      imagem:
        "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400",
    },
    {
      nome: "Dr. João Santos",
      especialidade: "Neuropsicologia",
      descricao:
        "Avaliação e reabilitação neuropsicológica. Especialista em distúrbios cognitivos e neurológicos.",
      horarios: ["08:00", "09:00", "10:00", "+1"],
      imagem:
        "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400",
    },
    {
      nome: "Dra. Lucia Oliveira",
      especialidade: "Terapia de Casal e Família",
      descricao:
        "Especialista em terapia sistêmica familiar e de casal. Foco na comunicação e resolução de conflitos.",
      horarios: ["09:00", "10:00", "15:00", "+2"],
      imagem:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    },
    {
      nome: "Dr. Pedro Almeida",
      especialidade: "Psicologia do Esporte",
      descricao:
        "Psicólogo especializado em performance esportiva, motivação e preparação mental para atletas.",
      horarios: ["07:00", "08:00", "18:00", "+1"],
      imagem:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {profissionais.map((p, i) => (
          <div
            key={i}
            className="group bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col justify-between"
          >
            <div className="p-6 flex flex-col justify-between flex-grow">
              <div className="flex items-center space-x-4 mb-4">
                <img
                  src={p.imagem}
                  alt={p.nome}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h4 className="text-lg font-semibold text-black group-hover:text-[#018DAE] transition-colors duration-300">
                    {p.nome}
                  </h4>
                  <p className="text-gray-600 text-sm">{p.especialidade}</p>
                </div>
              </div>

              <p className="text-gray-700 text-sm mb-4">{p.descricao}</p>

              <div>
                <p className="text-sm text-gray-500 mb-1">Horários disponíveis:</p>
                <div className="flex flex-wrap gap-2">
                  {p.horarios.map((hora, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center justify-center rounded-md px-2 py-0.5 text-xs font-medium bg-[#79D4DD] text-[oklch(1_0_0)]"
                    >
                      {hora}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-black mt-4"></div>

            <div className="p-5">
              <button className="w-full inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium h-10 px-4 py-2 bg-[#018DAE] text-[oklch(1_0_0)] hover:bg-[#027b97] transition-colors">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={20}
                  height={20}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                >
                  <path d="M8 2v4"></path>
                  <path d="M16 2v4"></path>
                  <rect width={18} height={18} x={3} y={4} rx={2}></rect>
                  <path d="M3 10h18"></path>
                </svg>
                Agendar Consulta
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
