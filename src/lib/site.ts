// Dados do casamento (extraídos dos convites)
export const site = {
  noiva: "Geovana",
  noivo: "João",
  casal: "Geovana & João",
  iniciais: "G&J",
  // 18 de dezembro de 2026, 17h00 (fuso de Brasília)
  dataISO: "2026-12-18T17:00:00-03:00",
  dataExtenso: "18 de Dezembro de 2026",
  diaSemana: "Sexta-feira",
  hora: "17h00",
  versiculo:
    "Agora, pois, permanecem a fé, a esperança e o amor, estes três, mas o maior destes é o amor.",
  versiculoRef: "1 Coríntios 13:13",
  pais: [
    { lado: "Pais da noiva", nomes: ["Marli Pereira Paz Landim", "Paulo Cesar Paz Landim"] },
    { lado: "Pais do noivo", nomes: ["Viviana Neres Cardoso", "Adauto Nogueira de Sousa"] },
  ],
  cerimonia: {
    nome: "Santuário Diocesano da Santíssima Trindade",
    endereco: "R. Roma, 3371 - Jardim Paulo VI, Jales - SP, 15706-408",
    horario: "17h00",
    maps: "https://maps.app.goo.gl/1FCPQ3Hh6t1t5Hp29",
    embed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3742.9249409925533!2d-50.554872324006006!3d-20.26194744873269!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94982f962ee346c9%3A0x4a1424a94fc10c8e!2sSantu%C3%A1rio%20Diocesano%20da%20Sant%C3%ADssima%20Trindade%20-%20Escola%20Vocacional!5e0!3m2!1sen!2sbr!4v1785615366697!5m2!1sen!2sbr",
  },
  recepcao: {
    nome: "Manas Eventos",
    endereco: "Av. Alcebíades Bernardes, 824 - Parque Industrial III, Jales - SP, 15700-582",
    horario: "A partir das 19h00",
    maps: "https://maps.app.goo.gl/ikZVvfQgxoMaW3Uq9",
    embed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3742.731248359589!2d-50.51243442400571!3d-20.26997774898687!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94982732fd1d5bb9%3A0xef31d05f07276344!2sManas%20eventos!5e0!3m2!1sen!2sbr!4v1785615282845!5m2!1sen!2sbr",
  },
  pix: {
    chave: process.env.NEXT_PUBLIC_PIX_KEY ?? "",
    nome: process.env.NEXT_PUBLIC_PIX_NOME ?? "GEOVANA E JOAO",
    cidade: process.env.NEXT_PUBLIC_PIX_CIDADE ?? "FERNANDOPOLIS",
  },
};

export type Site = typeof site;
