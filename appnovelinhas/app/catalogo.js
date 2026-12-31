/* ============================================================
   CATÁLOGO DO APP DE NOVELINHAS
   Para adicionar uma novelinha nova: copie um bloco { ... } e
   preencha. A mais nova fica em PRIMEIRO na lista (vira destaque).
   - capa:   imagem vertical 9:16 em capas/
   - checkout: link Lowify da série avulsa (R$5) — usado nas ofertas dentro do app
   - episodios: lista de { titulo, duracao, video } — video = caminho no R2 "novelinhas" ({id}/epN.mp4).
     Os vídeos NÃO são públicos: o worker novelinhas.wallisoncopy.workers.dev entrega link assinado
     só para quem comprou (login pelo e-mail da compra). Série nova: incluir também em SERIES no worker.js.
   ============================================================ */
window.APP_CONFIG = {
  nome: "Novelinhas",
  // servidor de acesso (login por e-mail + vídeos assinados)
  api: "https://novelinhas.wallisoncopy.workers.dev",
  // checkout do Premium VITALÍCIO R$15,90 (pagamento único) — oferta do app desde 16/11
  // (o mensal R$10 xAWXvo segue valendo para quem já assinou)
  checkoutPremium: "https://pay.lowify.com.br/checkout?product_id=890QER",
  // UPGRADE R$10,90 (desde 17/11): Vitalício para quem JÁ comprou uma série — paga só a diferença.
  // O app só mostra esse preço para quem está logado com compra e ainda não é Premium.
  checkoutUpgrade: "https://pay.lowify.com.br/checkout.php?product_id=5J0Fbv"
};

window.CATALOGO = [
  {
    id: "como-conquistar-um-coroa",
    titulo: "Como Conquistar um Coroa",
    subtitulo: "",
    generos: ["Romance", "CEO", "Amor Proibido"],
    duracao: "1h11",
    idioma: "Dublado",
    novo: true,
    sinopse: "Uma mensagem vazada transforma a vida de Sofia em um pesadelo: estagiária da empresa, ela vê seus sentimentos pelo chefe, o poderoso CEO Rafael, expostos para todo o escritório. Humilhada, Sofia tenta esquecer o homem que nunca deveria desejar. Mas, quando ela se vê em perigo, é Rafael quem aparece para salvá-la, e os dois acabam dividindo o mesmo teto. Só existe um problema: Rafael é o melhor amigo do pai dela.",
    capa: "capas/como-conquistar-um-coroa.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=h00708",
    episodios: [
      { titulo: "Parte 1", duracao: "23 min", video: "como-conquistar-um-coroa/ep1.mp4" },
      { titulo: "Parte 2", duracao: "23 min", video: "como-conquistar-um-coroa/ep2.mp4" },
      { titulo: "Parte 3", duracao: "23 min", video: "como-conquistar-um-coroa/ep3.mp4" }
    ]
  },
  {
    id: "abra-seus-olhos-meu-marido-bilionario",
    titulo: "Abra Seus Olhos, Meu Marido Bilionário",
    subtitulo: "",
    generos: ["Romance", "Bilionário", "Casamento"],
    duracao: "1h23",
    idioma: "Dublado",
    novo: true,
    sinopse: "Clara Vilares está sem dinheiro e desesperada para pagar o tratamento médico da mãe. A família aceita ajudar, mas com uma condição cruel: Clara deve ocupar o lugar da irmã e se casar com Samuel Batista, um poderoso bilionário em coma após um grave acidente de carro. Sem alternativa, ela aceita, achando que será um casamento só no papel. Mas não vai demorar para o temido Samuel abrir os olhos.",
    capa: "capas/abra-seus-olhos-meu-marido-bilionario.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=5fdCpM",
    episodios: [
      { titulo: "Parte 1", duracao: "20 min", video: "abra-seus-olhos-meu-marido-bilionario/ep1.mp4" },
      { titulo: "Parte 2", duracao: "20 min", video: "abra-seus-olhos-meu-marido-bilionario/ep2.mp4" },
      { titulo: "Parte 3", duracao: "20 min", video: "abra-seus-olhos-meu-marido-bilionario/ep3.mp4" },
      { titulo: "Parte 4", duracao: "20 min", video: "abra-seus-olhos-meu-marido-bilionario/ep4.mp4" }
    ]
  },
  {
    id: "exilado-numa-ilha-deserta",
    titulo: "Exilado numa Ilha Deserta,",
    subtitulo: "",
    generos: ["Romance"],
    duracao: "1h22",
    idioma: "Dublado",
    novo: true,
    sinopse: "Após um naufrágio, Ryan, chefe da segurança, fica preso numa ilha deserta com seis mulheres. Acusado por Brenda de espioná-las, ele é expulso, ativa o Sistema e começa a construir seu próprio paraíso. Enfrentando fome, sede, tufões e a tirania de Brenda, Ryan conquista a confiança delas.",
    capa: "capas/exilado-numa-ilha-deserta.jpg",
    checkout: "https://pay.lowify.com.br/checkout.php?product_id=RsCRZC",
    episodios: [
      { titulo: "Parte 1", duracao: "20 min", video: "exilado-numa-ilha-deserta/ep1.mp4" },
      { titulo: "Parte 2", duracao: "20 min", video: "exilado-numa-ilha-deserta/ep2.mp4" },
      { titulo: "Parte 3", duracao: "20 min", video: "exilado-numa-ilha-deserta/ep3.mp4" },
      { titulo: "Parte 4", duracao: "20 min", video: "exilado-numa-ilha-deserta/ep4.mp4" }
    ]
  },
  {
    id: "a-noiva-trocada-do-rei",
    titulo: "A Noiva Trocada do Rei",
    subtitulo: "",
    generos: ["Romance", "Realeza", "Casamento"],
    duracao: "1h20",
    idioma: "Dublado",
    novo: true,
    sinopse: "A bela Helena engana sua irmã gêmea Phoebe para tomar seu lugar como esposa do rei Menelau. Rejeitada pelo marido, Phoebe conquista seu amor e o da pequena Hermíone. Mas Helena sequestra a menina e foge com Páris para Troia, dando início à guerra mais lendária da história.",
    capa: "capas/a-noiva-trocada-do-rei.jpg",
    checkout: "https://pay.lowify.com.br/checkout.php?product_id=9pgQzT",
    episodios: [
      { titulo: "Parte 1", duracao: "20 min", video: "a-noiva-trocada-do-rei/ep1.mp4" },
      { titulo: "Parte 2", duracao: "20 min", video: "a-noiva-trocada-do-rei/ep2.mp4" },
      { titulo: "Parte 3", duracao: "20 min", video: "a-noiva-trocada-do-rei/ep3.mp4" },
      { titulo: "Parte 4", duracao: "20 min", video: "a-noiva-trocada-do-rei/ep4.mp4" }
    ]
  },
  {
    id: "virei-baba-do-filho-que-roubaram-de-mim",
    titulo: "Virei Babá do Filho Que Roubaram de Mim",
    subtitulo: "",
    generos: ["Romance", "Bilionário", "Casamento"],
    duracao: "1h27",
    idioma: "Dublado",
    novo: true,
    sinopse: "Para pagar o tratamento de leucemia da filha, Allison aceita trabalhar como babá na casa de um bilionário. Mas descobre que seu chefe é seu marido, que desapareceu há cinco anos e perdeu a memória! E o menino de quem ela cuida é o filho gêmeo que acreditava ter morrido ao nascer. Os dois foram roubados pela própria irmã de Allison, que agora é sua patroa!",
    capa: "capas/virei-baba-do-filho-que-roubaram-de-mim.jpg",
    checkout: "https://pay.lowify.com.br/checkout.php?product_id=Ecvz9X",
    episodios: [
      { titulo: "Parte 1", duracao: "21 min", video: "virei-baba-do-filho-que-roubaram-de-mim/ep1.mp4" },
      { titulo: "Parte 2", duracao: "21 min", video: "virei-baba-do-filho-que-roubaram-de-mim/ep2.mp4" },
      { titulo: "Parte 3", duracao: "21 min", video: "virei-baba-do-filho-que-roubaram-de-mim/ep3.mp4" },
      { titulo: "Parte 4", duracao: "21 min", video: "virei-baba-do-filho-que-roubaram-de-mim/ep4.mp4" }
    ]
  },
  {
    id: "de-estagiaria-abandonada-a-luna-do-alfa",
    titulo: "De Estagiária Abandonada a Luna do Alfa",
    subtitulo: "",
    generos: ["Romance", "Lobos", "Bilionário", "Realeza"],
    duracao: "1h07",
    idioma: "Dublado",
    novo: true,
    sinopse: "Resgatada no meio do mato, Gemma, uma estagiária sem dinheiro, passa uma noite de paixão com o bilionário Caleb e acaba grávida. Mas, quando entra em trabalho de parto de repente, dá à luz dois lobinhos gêmeos e descobre que o pai deles é, na verdade, o Rei Alfa que esconde sua identidade na cidade!",
    capa: "capas/de-estagiaria-abandonada-a-luna-do-alfa.jpg",
    checkout: "https://pay.lowify.com.br/checkout.php?product_id=DSgKeg",
    episodios: [
      { titulo: "Parte 1", duracao: "22 min", video: "de-estagiaria-abandonada-a-luna-do-alfa/ep1.mp4" },
      { titulo: "Parte 2", duracao: "22 min", video: "de-estagiaria-abandonada-a-luna-do-alfa/ep2.mp4" },
      { titulo: "Parte 3", duracao: "22 min", video: "de-estagiaria-abandonada-a-luna-do-alfa/ep3.mp4" }
    ]
  },
  {
    id: "tentaram-me-matar-no-natal-agora-vao-pagar",
    titulo: "Tentaram Me Matar no Natal. Agora Vão Pagar!",
    subtitulo: "",
    generos: ["Romance", "Casamento"],
    duracao: "56 min",
    idioma: "Dublado",
    novo: true,
    sinopse: "Todo Natal, a família da Claire faz pegadinha com ela pra fazer a irmã deprimida dela, Maddie, rir. No dia do casamento, eles envenenam o bolo, e o noivo Caleb filma ela morrendo por diversão. Claire sobrevive e volta pra vida deles com um novo testamento. Um por um, os que chamavam de brincadeira vão descobrir quanto custa ser a piada.",
    capa: "capas/tentaram-me-matar-no-natal-agora-vao-pagar.jpg",
    checkout: "https://pay.lowify.com.br/checkout.php?product_id=GBewgI",
    episodios: [
      { titulo: "Parte 1", duracao: "18 min", video: "tentaram-me-matar-no-natal-agora-vao-pagar/ep1.mp4" },
      { titulo: "Parte 2", duracao: "18 min", video: "tentaram-me-matar-no-natal-agora-vao-pagar/ep2.mp4" },
      { titulo: "Parte 3", duracao: "18 min", video: "tentaram-me-matar-no-natal-agora-vao-pagar/ep3.mp4" }
    ]
  },
  {
    id: "a-pequena-tigresa-do-papai",
    titulo: "A Pequena Tigresa do Papai",
    subtitulo: "",
    generos: ["Romance", "Bilionário", "Gravidez"],
    duracao: "1h33",
    idioma: "Dublado",
    novo: true,
    sinopse: "Abandonada num rio quando bebê, Ivy é salva por dois tigres. Anos depois, ela volta à cidade para encontrar os pais biológicos e resgata o bilionário Ethan de um acidente fatal. Grato, ele a adota, mudando o destino de toda a sua família.",
    capa: "capas/a-pequena-tigresa-do-papai.jpg",
    checkout: "https://pay.lowify.com.br/checkout.php?product_id=WvGp6Z",
    episodios: [
      { titulo: "Parte 1", duracao: "23 min", video: "a-pequena-tigresa-do-papai/ep1.mp4" },
      { titulo: "Parte 2", duracao: "23 min", video: "a-pequena-tigresa-do-papai/ep2.mp4" },
      { titulo: "Parte 3", duracao: "23 min", video: "a-pequena-tigresa-do-papai/ep3.mp4" },
      { titulo: "Parte 4", duracao: "23 min", video: "a-pequena-tigresa-do-papai/ep4.mp4" }
    ]
  },
  {
    id: "nunca-me-pediu-para-ficar",
    titulo: "Nunca Me Pediu para Ficar",
    subtitulo: "",
    generos: ["Romance", "Máfia", "Vingança", "Casamento"],
    duracao: "1h18",
    idioma: "Dublado",
    novo: true,
    sinopse: "Noemi, que não falava, se casa com o mafioso Conner e suporta sua crueldade e traições. Maltratada pela sogra e pela amante do marido, ela tenta se divorciar a qualquer custo e retomar sua vida longe do marido violento.",
    capa: "capas/nunca-me-pediu-para-ficar.jpg",
    checkout: "https://pay.lowify.com.br/checkout.php?product_id=IB6ZwS",
    episodios: [
      { titulo: "Parte 1", duracao: "19 min", video: "nunca-me-pediu-para-ficar/ep1.mp4" },
      { titulo: "Parte 2", duracao: "19 min", video: "nunca-me-pediu-para-ficar/ep2.mp4" },
      { titulo: "Parte 3", duracao: "19 min", video: "nunca-me-pediu-para-ficar/ep3.mp4" },
      { titulo: "Parte 4", duracao: "19 min", video: "nunca-me-pediu-para-ficar/ep4.mp4" }
    ]
  },
  {
    id: "ela-salvou-sua-vida-ele-destruiu-a-dela",
    titulo: "Ela Salvou Sua Vida, Ele Destruiu a Dela",
    subtitulo: "",
    generos: ["Romance", "Bilionário", "Gravidez"],
    duracao: "1h48",
    idioma: "Dublado",
    novo: true,
    sinopse: "Mia sacrifica tudo por Vance, seu amado moribundo, sem saber que ele é o maior herdeiro da Cidade Flutuante. Para devolver seu futuro, Mia se afasta sem contar que está grávida. Anos depois, o filho dos dois cruza seus caminhos novamente. Mas mentiras o viram contra ela, levando o garoto à morte. Desde então, Mia vive na dor de ter perdido o filho, enquanto Vance, ao descobrir a verdade, carregará o peso esmagador do arrependimento.",
    capa: "capas/ela-salvou-sua-vida-ele-destruiu-a-dela.jpg",
    checkout: "https://pay.lowify.com.br/checkout.php?product_id=rBFGlz",
    episodios: [
      { titulo: "Parte 1", duracao: "21 min", video: "ela-salvou-sua-vida-ele-destruiu-a-dela/ep1.mp4" },
      { titulo: "Parte 2", duracao: "21 min", video: "ela-salvou-sua-vida-ele-destruiu-a-dela/ep2.mp4" },
      { titulo: "Parte 3", duracao: "21 min", video: "ela-salvou-sua-vida-ele-destruiu-a-dela/ep3.mp4" },
      { titulo: "Parte 4", duracao: "21 min", video: "ela-salvou-sua-vida-ele-destruiu-a-dela/ep4.mp4" },
      { titulo: "Parte 5", duracao: "21 min", video: "ela-salvou-sua-vida-ele-destruiu-a-dela/ep5.mp4" }
    ]
  },
  {
    id: "minha-cura-minha-esposa",
    titulo: "Minha Cura, Minha Esposa",
    subtitulo: "",
    generos: ["Romance", "Bilionário"],
    duracao: "1h35",
    idioma: "Dublado",
    novo: true,
    sinopse: "Traída por seu marido, Irene é resgatada pelo bilionário Sebastian. Seu vício em sexo o leva a buscar casamento, enquanto sua filha Bella, que nunca fala com estranhos, se abre para Irene. Ela descobre que o respeito e o carinho dele são a única cura para seu coração partido.",
    capa: "capas/minha-cura-minha-esposa.jpg",
    checkout: "https://pay.lowify.com.br/checkout.php?product_id=KPPttI",
    episodios: [
      { titulo: "Parte 1", duracao: "23 min", video: "minha-cura-minha-esposa/ep1.mp4" },
      { titulo: "Parte 2", duracao: "23 min", video: "minha-cura-minha-esposa/ep2.mp4" },
      { titulo: "Parte 3", duracao: "23 min", video: "minha-cura-minha-esposa/ep3.mp4" },
      { titulo: "Parte 4", duracao: "23 min", video: "minha-cura-minha-esposa/ep4.mp4" }
    ]
  },
  {
    id: "refem-do-padrasto-do-meu-ex",
    titulo: "Refém do Padrasto do Meu Ex",
    subtitulo: "",
    generos: ["Romance", "Vingança"],
    duracao: "1h33",
    idioma: "Dublado",
    novo: true,
    sinopse: "Traída no altar e vendida pelo ex, Ivy é entregue a Dario Mendoza, um temido chefe do cartel. Sem escapatória, ela mergulha em uma perigosa teia de desejo, poder e dependência nas regras implacáveis do submundo.",
    capa: "capas/refem-do-padrasto-do-meu-ex.jpg",
    checkout: "https://pay.lowify.com.br/checkout.php?product_id=GxA9Re",
    episodios: [
      { titulo: "Parte 1", duracao: "23 min", video: "refem-do-padrasto-do-meu-ex/ep1.mp4" },
      { titulo: "Parte 2", duracao: "23 min", video: "refem-do-padrasto-do-meu-ex/ep2.mp4" },
      { titulo: "Parte 3", duracao: "23 min", video: "refem-do-padrasto-do-meu-ex/ep3.mp4" },
      { titulo: "Parte 4", duracao: "23 min", video: "refem-do-padrasto-do-meu-ex/ep4.mp4" }
    ]
  },
  {
    id: "gravida-e-rejeitada-o-bilionario-implora-perdao",
    titulo: "Grávida e Rejeitada: O Bilionário Implora Perdão",
    subtitulo: "",
    generos: ["Romance", "Bilionário", "Gravidez", "Casamento"],
    duracao: "1h17",
    idioma: "Dublado",
    novo: true,
    sinopse: "Após três anos com Eduardo, herdeiro da capital financeira do país, Sofia é abandonada grávida de seis semanas pela paixão antiga dele. Ela aceita um cheque de oito dígitos, vende tudo e foge para o Nordeste. Lá, descobre ser herdeira de um império agrícola, desmascara a rival em lives e leva a vila à riqueza. Eduardo vai atrás dela e vira “papai em treinamento”. Mas Sofia não volta atrás: ele pode ser pai, não marido. A fortuna dele foi construída por ela!",
    capa: "capas/gravida-e-rejeitada-o-bilionario-implora-perdao.jpg",
    checkout: "https://pay.lowify.com.br/checkout.php?product_id=Wfb4yk",
    episodios: [
      { titulo: "Parte 1", duracao: "19 min", video: "gravida-e-rejeitada-o-bilionario-implora-perdao/ep1.mp4" },
      { titulo: "Parte 2", duracao: "19 min", video: "gravida-e-rejeitada-o-bilionario-implora-perdao/ep2.mp4" },
      { titulo: "Parte 3", duracao: "19 min", video: "gravida-e-rejeitada-o-bilionario-implora-perdao/ep3.mp4" },
      { titulo: "Parte 4", duracao: "19 min", video: "gravida-e-rejeitada-o-bilionario-implora-perdao/ep4.mp4" }
    ]
  },
  {
    id: "academia-de-metamorfos-2-no-cio-com-meu-parceiro-selvagem",
    titulo: "Academia de Metamorfos 2: No Cio com Meu Parceiro Selvagem",
    subtitulo: "",
    generos: ["Romance", "Fantasia", "Realeza"],
    duracao: "1h35",
    idioma: "Dublado",
    novo: true,
    sinopse: "Uma curva errada. Três metamorfos nus. Uma humana nada impressionada. Nora despreza o príncipe dragão, então ele inunda o campus com feromônios e coloca todos em cio-menos ela. Ela é imune. Ele fica obcecado. Agora Nora precisa escapar de inimigos ciumentos, lutar contra uma atração proibida e lidar com três homens poderosos que querem conquistar seu coração.",
    capa: "capas/academia-de-metamorfos-2-no-cio-com-meu-parceiro-selvagem.jpg",
    checkout: "https://pay.lowify.com.br/checkout.php?product_id=HDBnEn",
    episodios: [
      { titulo: "Parte 1", duracao: "24 min", video: "academia-de-metamorfos-2-no-cio-com-meu-parceiro-selvagem/ep1.mp4" },
      { titulo: "Parte 2", duracao: "24 min", video: "academia-de-metamorfos-2-no-cio-com-meu-parceiro-selvagem/ep2.mp4" },
      { titulo: "Parte 3", duracao: "24 min", video: "academia-de-metamorfos-2-no-cio-com-meu-parceiro-selvagem/ep3.mp4" },
      { titulo: "Parte 4", duracao: "23 min", video: "academia-de-metamorfos-2-no-cio-com-meu-parceiro-selvagem/ep4.mp4" }
    ]
  },
  {
    id: "academia-das-feras-desejada-por-dois-irmaos-alfa",
    titulo: "Academia das Feras: Desejada por Dois Irmãos Alfa",
    subtitulo: "",
    generos: ["Romance", "Lobos"],
    duracao: "1h16",
    idioma: "Dublado",
    novo: true,
    sinopse: "Academia Pedra Cinzenta, uma escola para metamorfos dominada por predadores, Anna, uma coelha, acaba sendo ligada pela Pedra da Lua a dois companheiros predestinados: Asher, e seu irmão, Kain. Ela tem apenas trinta dias para escolher um deles, ou os três morrerão devido à reação do vínculo. Obrigados a morar juntos, os três acabam envolvidos em uma relação perigosa, marcada por rivalidade e desejo.",
    capa: "capas/academia-das-feras-desejada-por-dois-irmaos-alfa.jpg",
    checkout: "https://pay.lowify.com.br/checkout.php?product_id=cp5wAh",
    episodios: [
      { titulo: "Parte 1", duracao: "19 min", video: "academia-das-feras-desejada-por-dois-irmaos-alfa/ep1.mp4" },
      { titulo: "Parte 2", duracao: "19 min", video: "academia-das-feras-desejada-por-dois-irmaos-alfa/ep2.mp4" },
      { titulo: "Parte 3", duracao: "19 min", video: "academia-das-feras-desejada-por-dois-irmaos-alfa/ep3.mp4" },
      { titulo: "Parte 4", duracao: "19 min", video: "academia-das-feras-desejada-por-dois-irmaos-alfa/ep4.mp4" }
    ]
  },
  {
    id: "ops-mandei-nude-ao-alfa-errado",
    titulo: "Ops, Mandei Nude ao Alfa Errado",
    subtitulo: "",
    generos: ["Romance", "Lobos", "Bilionário"],
    duracao: "1h33",
    idioma: "Dublado",
    novo: true,
    sinopse: "Na Academia dos Lobisomens, Mia é ridicularizada por ser a única sem espírito de lobo. Apaixonada por Dylan, herdeiro Alfa, ela envia uma mensagem ousada por impulso, mas acaba mandando para Damian, o irmão mais velho dele e seu maior inimigo!",
    capa: "capas/ops-mandei-nude-ao-alfa-errado.jpg",
    checkout: "https://pay.lowify.com.br/checkout.php?product_id=bH5740",
    episodios: [
      { titulo: "Parte 1", duracao: "23 min", video: "ops-mandei-nude-ao-alfa-errado/ep1.mp4" },
      { titulo: "Parte 2", duracao: "23 min", video: "ops-mandei-nude-ao-alfa-errado/ep2.mp4" },
      { titulo: "Parte 3", duracao: "23 min", video: "ops-mandei-nude-ao-alfa-errado/ep3.mp4" },
      { titulo: "Parte 4", duracao: "23 min", video: "ops-mandei-nude-ao-alfa-errado/ep4.mp4" }
    ]
  },
  {
    id: "patrimonio-secreto",
    titulo: "Patrimônio Secreto",
    subtitulo: "",
    generos: ["Romance", "Bilionário", "Casamento"],
    duracao: "1h07",
    idioma: "Dublado",
    novo: true,
    sinopse: "Durante dez anos, o bilionário Nate escondeu sua fortuna e bancou em silêncio a ascensão da esposa. No aniversário de casamento, a filha dele é atacada por um cão solto pelo amante da esposa e pelo filho dos dois. Nate deixa a fachada de homem humilde e parte para o contra-ataque.",
    capa: "capas/patrimonio-secreto.jpg",
    checkout: "https://pay.lowify.com.br/checkout.php?product_id=VfcP6X",
    episodios: [
      { titulo: "Parte 1", duracao: "22 min", video: "patrimonio-secreto/ep1.mp4" },
      { titulo: "Parte 2", duracao: "22 min", video: "patrimonio-secreto/ep2.mp4" },
      { titulo: "Parte 3", duracao: "22 min", video: "patrimonio-secreto/ep3.mp4" }
    ]
  },
  {
    id: "de-pobre-a-rei-da-fortuna",
    titulo: "De Pobre a Rei da Fortuna",
    subtitulo: "",
    generos: ["Romance", "Bilionário", "Realeza", "Vingança"],
    duracao: "1h10",
    idioma: "Dublado",
    novo: true,
    sinopse: "Falido e traído, Darius quer ser o homem mais rico do mundo. Um poder alienígena desvaloriza todo o dinheiro em 100 milhões de vezes, mas seus US$ 7.900 continuam valendo o mesmo. De repente bilionário, ele choca a elite e vira um grande investidor.",
    capa: "capas/de-pobre-a-rei-da-fortuna.jpg",
    checkout: "https://pay.lowify.com.br/checkout.php?product_id=fkdACq",
    episodios: [
      { titulo: "Parte 1", duracao: "23 min", video: "de-pobre-a-rei-da-fortuna/ep1.mp4" },
      { titulo: "Parte 2", duracao: "23 min", video: "de-pobre-a-rei-da-fortuna/ep2.mp4" },
      { titulo: "Parte 3", duracao: "23 min", video: "de-pobre-a-rei-da-fortuna/ep3.mp4" }
    ]
  },
  {
    id: "o-amor-e-um-jogo-perigoso",
    titulo: "O Amor é um Jogo Perigoso",
    subtitulo: "",
    generos: ["Romance", "Casamento"],
    duracao: "1h10",
    idioma: "Dublado",
    novo: true,
    sinopse: "Olívia é levada pelo marido, Rafael, a um retiro de troca de casais, onde acaba formando par com Caio, marido de sua melhor amiga, Milena. Magnético, enigmático e implacável, Caio é bem diferente do marido sem graça e noção que Milena descrevia. Enquanto ele e Rafael disputam Olívia e o ciúme de Milena racha sua fachada perfeita, Olívia precisa descobrir a verdade por trás do retiro antes que seja tarde demais.",
    capa: "capas/o-amor-e-um-jogo-perigoso.jpg",
    checkout: "https://pay.lowify.com.br/checkout.php?product_id=Ze48PK",
    episodios: [
      { titulo: "Parte 1", duracao: "23 min", video: "o-amor-e-um-jogo-perigoso/ep1.mp4" },
      { titulo: "Parte 2", duracao: "23 min", video: "o-amor-e-um-jogo-perigoso/ep2.mp4" },
      { titulo: "Parte 3", duracao: "23 min", video: "o-amor-e-um-jogo-perigoso/ep3.mp4" }
    ]
  },
  {
    id: "sai-da-frente-eu-sou-o-rei-oculto",
    titulo: "Sai da Frente! Eu Sou o Rei Oculto",
    subtitulo: "",
    generos: ["Romance", "Bilionário", "Realeza", "Casamento"],
    duracao: "1h32",
    idioma: "Dublado",
    novo: true,
    sinopse: "Durante um voo para Nova York, Artur conhece Aline, herdeira da Throne Tech, que lhe propõe um casamento de fachada para escapar de um casamento arranjado. Ele recusa, mas aumenta seu investimento para 500 bilhões de reais. Após ser abandonado por Serena, Artur revela ser o CEO do Group Titan, apoia Aline e os dois decidem construir um novo futuro juntos.",
    capa: "capas/sai-da-frente-eu-sou-o-rei-oculto.jpg",
    checkout: "https://pay.lowify.com.br/checkout.php?product_id=gCXCrD",
    episodios: [
      { titulo: "Parte 1", duracao: "23 min", video: "sai-da-frente-eu-sou-o-rei-oculto/ep1.mp4" },
      { titulo: "Parte 2", duracao: "23 min", video: "sai-da-frente-eu-sou-o-rei-oculto/ep2.mp4" },
      { titulo: "Parte 3", duracao: "23 min", video: "sai-da-frente-eu-sou-o-rei-oculto/ep3.mp4" },
      { titulo: "Parte 4", duracao: "23 min", video: "sai-da-frente-eu-sou-o-rei-oculto/ep4.mp4" }
    ]
  },
  {
    id: "fiquem-com-o-seu-quarteto-eu-to-fora",
    titulo: "Fiquem com o Seu Quarteto, Eu Tô Fora",
    subtitulo: "",
    generos: ["Romance", "Casamento"],
    duracao: "58 min",
    idioma: "Dublado",
    novo: true,
    sinopse: "Hazel planejou cada detalhe da viagem de motorhome para comemorar seu noivado com Gary, mas acabou dormindo numa almofada ao lado dos armários. Quando o motorhome parte sem ela, percebe o padrão: tudo para quatro, nunca para cinco. Então, decide se afastar de todos. Dois anos depois, Gary volta implorando por perdão, mas Hazel já construiu uma vida onde ninguém a deixa de fora.",
    capa: "capas/fiquem-com-o-seu-quarteto-eu-to-fora.jpg",
    checkout: "https://pay.lowify.com.br/checkout.php?product_id=JF1Msu",
    episodios: [
      { titulo: "Parte 1", duracao: "19 min", video: "fiquem-com-o-seu-quarteto-eu-to-fora/ep1.mp4" },
      { titulo: "Parte 2", duracao: "19 min", video: "fiquem-com-o-seu-quarteto-eu-to-fora/ep2.mp4" },
      { titulo: "Parte 3", duracao: "19 min", video: "fiquem-com-o-seu-quarteto-eu-to-fora/ep3.mp4" }
    ]
  },
  {
    id: "o-piloto-que-virou-monstro",
    titulo: "O Piloto que Virou Monstro",
    subtitulo: "",
    generos: ["Romance", "Vingança"],
    duracao: "1h25",
    idioma: "Dublado",
    novo: true,
    sinopse: "Em um mundo onde todos sonham em se tornar pilotos de Mecha, o genial Clark Mason é declarado inapto pelo Núcleo de IA e vira motivo de piada. Humilhado por todos, ele vê seu destino mudar radicalmente quando um acidente revela a verdade oculta: ele é capaz de se transformar em um Kaiju.",
    capa: "capas/o-piloto-que-virou-monstro.jpg",
    checkout: "https://pay.lowify.com.br/checkout.php?product_id=32Z8CH",
    episodios: [
      { titulo: "Parte 1", duracao: "21 min", video: "o-piloto-que-virou-monstro/ep1.mp4" },
      { titulo: "Parte 2", duracao: "21 min", video: "o-piloto-que-virou-monstro/ep2.mp4" },
      { titulo: "Parte 3", duracao: "21 min", video: "o-piloto-que-virou-monstro/ep3.mp4" },
      { titulo: "Parte 4", duracao: "21 min", video: "o-piloto-que-virou-monstro/ep4.mp4" }
    ]
  },
  {
    id: "me-deram-cinzas-despertei-um-dragao",
    titulo: "Me Deram Cinzas, Despertei um Dragão",
    subtitulo: "",
    generos: ["Romance", "Fantasia", "Vingança"],
    duracao: "1h27",
    idioma: "Dublado",
    novo: true,
    sinopse: "Em 3085, a humanidade vive sob a ameaça de feras monstruosas e deposita suas esperanças no Escolhido. Mas escolheram o garoto errado! Humilhado na academia, Leonardo esconde um poder imenso: um Dragão Carmesim de classe SSS. Quando as feras invadem a cidade, ele precisa revelar seu verdadeiro poder para salvar a todos.",
    capa: "capas/me-deram-cinzas-despertei-um-dragao.jpg",
    checkout: "https://pay.lowify.com.br/checkout.php?product_id=vzjT9C",
    episodios: [
      { titulo: "Parte 1", duracao: "21 min", video: "me-deram-cinzas-despertei-um-dragao/ep1.mp4" },
      { titulo: "Parte 2", duracao: "21 min", video: "me-deram-cinzas-despertei-um-dragao/ep2.mp4" },
      { titulo: "Parte 3", duracao: "21 min", video: "me-deram-cinzas-despertei-um-dragao/ep3.mp4" },
      { titulo: "Parte 4", duracao: "21 min", video: "me-deram-cinzas-despertei-um-dragao/ep4.mp4" }
    ]
  },
  {
    id: "roubou-meu-design-cavou-a-propria-cova",
    titulo: "Roubou Meu Design, Cavou a Própria Cova",
    subtitulo: "",
    generos: ["Romance", "Vingança", "Casamento"],
    duracao: "1h08",
    idioma: "Dublado",
    novo: true,
    sinopse: "Traída e assassinada com o filho pela própria família, que preferiu a filha adotiva Vivian, Clara renasce pouco antes da final de alta-costura. Ao descobrir que Vivian lê mentes para roubar seus designs, Clara vira o jogo e planta pensamentos falsos na mente dela. Expõe a armação, vence o concurso, abandona o marido infiel, Julian, e parte para Paris com o filho.",
    capa: "capas/roubou-meu-design-cavou-a-propria-cova.jpg",
    checkout: "https://pay.lowify.com.br/checkout.php?product_id=zt1idw",
    episodios: [
      { titulo: "Parte 1", duracao: "23 min", video: "roubou-meu-design-cavou-a-propria-cova/ep1.mp4" },
      { titulo: "Parte 2", duracao: "23 min", video: "roubou-meu-design-cavou-a-propria-cova/ep2.mp4" },
      { titulo: "Parte 3", duracao: "22 min", video: "roubou-meu-design-cavou-a-propria-cova/ep3.mp4" }
    ]
  },
  {
    id: "o-rei-das-pistas-encontrou-a-mulher-certa",
    titulo: "O Rei das Pistas Encontrou a Mulher Certa",
    subtitulo: "",
    generos: ["Romance", "Bilionário", "Realeza", "Casamento"],
    duracao: "1h32",
    idioma: "Dublado",
    novo: true,
    sinopse: "Para fugir de uma união forçada, me caso por impulso com um mecânico rejeitado pela ex Descubro depois que meu marido é uma lenda secreta das pistas e herdeiro de uma enorme fortuna; a união inesperada revela outra identidade Quando a ex pede para voltar, ele segura minha mão e escolhe continuar ao meu lado",
    capa: "capas/o-rei-das-pistas-encontrou-a-mulher-certa.jpg",
    checkout: "https://pay.lowify.com.br/checkout.php?product_id=wESixQ",
    episodios: [
      { titulo: "Parte 1", duracao: "23 min", video: "o-rei-das-pistas-encontrou-a-mulher-certa/ep1.mp4" },
      { titulo: "Parte 2", duracao: "23 min", video: "o-rei-das-pistas-encontrou-a-mulher-certa/ep2.mp4" },
      { titulo: "Parte 3", duracao: "23 min", video: "o-rei-das-pistas-encontrou-a-mulher-certa/ep3.mp4" },
      { titulo: "Parte 4", duracao: "23 min", video: "o-rei-das-pistas-encontrou-a-mulher-certa/ep4.mp4" }
    ]
  },
  {
    id: "meu-pai-e-cavaleiro-e-rei",
    titulo: "Meu Pai É Cavaleiro e Rei",
    subtitulo: "",
    generos: ["Romance", "Bilionário", "Fantasia", "Realeza"],
    duracao: "2h09",
    idioma: "Dublado",
    novo: true,
    sinopse: "Um cavaleiro dragão que perdeu tudo agora trabalha numa mina Lá, ele reencontra a princesa com quem passou uma noite seis anos antes e conhece a filha dos dois. A família real conspira para separá-los Quando sua própria identidade real é revelada, o herdeiro da Federação decide enfrentar as intrigas e lutar para recuperar a família ao seu lado",
    capa: "capas/meu-pai-e-cavaleiro-e-rei.jpg",
    checkout: "https://pay.lowify.com.br/checkout.php?product_id=RPQH2N",
    episodios: [
      { titulo: "Parte 1", duracao: "21 min", video: "meu-pai-e-cavaleiro-e-rei/ep1.mp4" },
      { titulo: "Parte 2", duracao: "21 min", video: "meu-pai-e-cavaleiro-e-rei/ep2.mp4" },
      { titulo: "Parte 3", duracao: "21 min", video: "meu-pai-e-cavaleiro-e-rei/ep3.mp4" },
      { titulo: "Parte 4", duracao: "21 min", video: "meu-pai-e-cavaleiro-e-rei/ep4.mp4" },
      { titulo: "Parte 5", duracao: "21 min", video: "meu-pai-e-cavaleiro-e-rei/ep5.mp4" },
      { titulo: "Parte 6", duracao: "21 min", video: "meu-pai-e-cavaleiro-e-rei/ep6.mp4" }
    ]
  },
  {
    id: "a-herdeira-que-subestimaram",
    titulo: "A Herdeira Que Subestimaram",
    subtitulo: "",
    generos: ["Romance", "Bilionário"],
    duracao: "1h13",
    idioma: "Dublado",
    novo: true,
    sinopse: "Separada da família na infância, Clara Albuquerque foi treinada secretamente para se tornar uma especialista em cibersegurança. Aos 23 anos, reencontrou os Albuquerque, mas fingiu ser uma viciada em jogos. Desprezada pela família, surpreendeu a todos ao se casar com Henrique Vasconcelos. Enquanto isso, a falsa herdeira Vitória se aliou aos rivais dos Vasconcelos para roubar seus segredos. Mas Clara estava pronta para",
    capa: "capas/a-herdeira-que-subestimaram.jpg",
    checkout: "https://pay.lowify.com.br/checkout.php?product_id=yxTLxW",
    episodios: [
      { titulo: "Parte 1", duracao: "24 min", video: "a-herdeira-que-subestimaram/ep1.mp4" },
      { titulo: "Parte 2", duracao: "24 min", video: "a-herdeira-que-subestimaram/ep2.mp4" },
      { titulo: "Parte 3", duracao: "24 min", video: "a-herdeira-que-subestimaram/ep3.mp4" }
    ]
  },
  {
    id: "meus-maridos-querem-me-dar-filhos",
    titulo: "Meus Maridos Querem Me Dar Filhos",
    subtitulo: "",
    generos: ["Romance", "Realeza", "Casamento"],
    duracao: "1h11",
    idioma: "Dublado",
    novo: true,
    sinopse: "Scarlett, uma jovem de Los Angeles, cai no corredor da escola em 2026 e desperta em outro mundo. Lá, ela se casa com quatro príncipes que disputam a chance de ter um filho com ela.",
    capa: "capas/meus-maridos-querem-me-dar-filhos.jpg",
    checkout: "https://pay.lowify.com.br/checkout.php?product_id=6lwsMv",
    episodios: [
      { titulo: "Parte 1", duracao: "23 min", video: "meus-maridos-querem-me-dar-filhos/ep1.mp4" },
      { titulo: "Parte 2", duracao: "23 min", video: "meus-maridos-querem-me-dar-filhos/ep2.mp4" },
      { titulo: "Parte 3", duracao: "23 min", video: "meus-maridos-querem-me-dar-filhos/ep3.mp4" }
    ]
  },
  {
    id: "ajoelhem-se-o-tratador-de-burros-e-o-rei-dragao",
    titulo: "Ajoelhem-se! O Tratador de Burros é o Rei Dragão",
    subtitulo: "",
    generos: ["Romance", "Fantasia", "Realeza", "Vingança"],
    duracao: "1h25",
    idioma: "Dublado",
    novo: true,
    sinopse: "Há sete anos, Lucian , o Último Rei Dragão, deixou o trono em segredo. Agora, tratador de burros, é humilhado e abandonado por Seraphina, a noiva que ele elevou a futura chanceler. Só Elara Frostvale, Duquesa do Norte, aceita se casar com ele quando todos o consideram um homem sem nada. Quando os nobres desprezam o casal, Peanut, sua jumenta, revela sua verdadeira forma: um poderoso dragão. Lucian então reconquista o Trono do Dragão Primordial e coroa Elara como sua rainha.",
    capa: "capas/ajoelhem-se-o-tratador-de-burros-e-o-rei-dragao.jpg",
    checkout: "https://pay.lowify.com.br/checkout.php?product_id=5OidTM",
    episodios: [
      { titulo: "Parte 1", duracao: "21 min", video: "ajoelhem-se-o-tratador-de-burros-e-o-rei-dragao/ep1.mp4" },
      { titulo: "Parte 2", duracao: "21 min", video: "ajoelhem-se-o-tratador-de-burros-e-o-rei-dragao/ep2.mp4" },
      { titulo: "Parte 3", duracao: "21 min", video: "ajoelhem-se-o-tratador-de-burros-e-o-rei-dragao/ep3.mp4" },
      { titulo: "Parte 4", duracao: "21 min", video: "ajoelhem-se-o-tratador-de-burros-e-o-rei-dragao/ep4.mp4" }
    ]
  },
  {
    id: "o-milionario-virou-meu-papai",
    titulo: "O Milionário Virou Meu Papai",
    subtitulo: "",
    generos: ["Romance"],
    duracao: "51 min",
    idioma: "Dublado",
    novo: true,
    sinopse: "Sozinha sob a chuva, Daisy, de três anos e meio, carrega as cinzas da mãe e encontra Henry, um milionário de coração frio. Abandonada pelo pai biológico e pelo tio, ela é levada à mansão Howard. Com o amor da avó e de dois tios, Daisy supera as feridas, enfrenta parentes gananciosos e é adotada por Henry, enfim encontrando um lar de verdade.",
    capa: "capas/o-milionario-virou-meu-papai.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=0P4HEX",
    episodios: [
      { titulo: "Parte 1", duracao: "17 min", video: "o-milionario-virou-meu-papai/ep1.mp4" },
      { titulo: "Parte 2", duracao: "17 min", video: "o-milionario-virou-meu-papai/ep2.mp4" },
      { titulo: "Parte 3", duracao: "17 min", video: "o-milionario-virou-meu-papai/ep3.mp4" }
    ]
  },
  {
    id: "minha-chama-vai-te-destruir",
    titulo: "Minha Chama Vai Te Destruir",
    subtitulo: "",
    generos: ["Romance", "Realeza", "Vingança"],
    duracao: "1h09",
    idioma: "Dublado",
    novo: true,
    sinopse: "Invisível e amaldiçoada por um século, Sera, a Rainha das Chamas, é libertada pelo sangue do coração de uma rainha moribunda. Assumindo sua aparência, protege os filhos da rainha morta, aprende a ser mãe e jura se vingar e fazer o rei sentir o amor que perdeu.",
    capa: "capas/minha-chama-vai-te-destruir.jpg",
    checkout: "https://pay.lowify.com.br/checkout.php?product_id=mdoUES",
    episodios: [
      { titulo: "Parte 1", duracao: "23 min", video: "minha-chama-vai-te-destruir/ep1.mp4" },
      { titulo: "Parte 2", duracao: "23 min", video: "minha-chama-vai-te-destruir/ep2.mp4" },
      { titulo: "Parte 3", duracao: "23 min", video: "minha-chama-vai-te-destruir/ep3.mp4" }
    ]
  },
  {
    id: "amor-alem-das-cicatrizes",
    titulo: "Amor Além das Cicatrizes",
    subtitulo: "",
    generos: ["Romance", "Bilionário"],
    duracao: "1h16",
    idioma: "Dublado",
    novo: true,
    sinopse: "Há 15 anos, James, um capitão de hóquei, abriu mão do futuro e partiu o coração da amada para criar a filha da irmã falecida. Hoje, sua ex é CEO e ele trabalha sob suas ordens. Mesmo sofrendo com a crueldade dela, ele arrisca a vida para protegê-la. O destino ainda guarda uma reviravolta.",
    capa: "capas/amor-alem-das-cicatrizes.jpg",
    checkout: "https://pay.lowify.com.br/checkout.php?product_id=JkA4yw",
    episodios: [
      { titulo: "Parte 1", duracao: "19 min", video: "amor-alem-das-cicatrizes/ep1.mp4" },
      { titulo: "Parte 2", duracao: "19 min", video: "amor-alem-das-cicatrizes/ep2.mp4" },
      { titulo: "Parte 3", duracao: "19 min", video: "amor-alem-das-cicatrizes/ep3.mp4" },
      { titulo: "Parte 4", duracao: "19 min", video: "amor-alem-das-cicatrizes/ep4.mp4" }
    ]
  },
  {
    id: "casei-com-o-rival-mafioso-do-meu-ex",
    titulo: "Casei com o Rival Mafioso do Meu Ex",
    subtitulo: "",
    generos: ["Romance", "Máfia", "Vingança", "Casamento"],
    duracao: "1h24",
    idioma: "Dublado",
    novo: true,
    sinopse: "Nascida em uma família rica, ela perde tudo depois de ser traída pelo noivo e pela irmã postiça Decidida a recomeçar, casa-se com um temido chefão da máfia que usa cadeira de rodas e é rival do ex O acordo se transforma em paixão. Com um protetor ao seu lado, ela recupera tudo o que roubaram dela",
    capa: "capas/casei-com-o-rival-mafioso-do-meu-ex.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=49vdrc",
    episodios: [
      { titulo: "Parte 1", duracao: "21 min", video: "casei-com-o-rival-mafioso-do-meu-ex/ep1.mp4" },
      { titulo: "Parte 2", duracao: "21 min", video: "casei-com-o-rival-mafioso-do-meu-ex/ep2.mp4" },
      { titulo: "Parte 3", duracao: "21 min", video: "casei-com-o-rival-mafioso-do-meu-ex/ep3.mp4" },
      { titulo: "Parte 4", duracao: "21 min", video: "casei-com-o-rival-mafioso-do-meu-ex/ep4.mp4" }
    ]
  },
  {
    id: "minha-ex-mulher-e-uma-bilionaria-secreta",
    titulo: "Minha Ex-Mulher é uma Bilionária Secreta",
    subtitulo: "",
    generos: ["Romance", "Bilionário"],
    duracao: "56 min",
    idioma: "Dublado",
    novo: true,
    sinopse: "Minha Ex-Mulher é uma Bilionária Secreta",
    capa: "capas/minha-ex-mulher-e-uma-bilionaria-secreta.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=VTtVtv",
    episodios: [
      { titulo: "Parte 1", duracao: "18 min", video: "minha-ex-mulher-e-uma-bilionaria-secreta/ep1.mp4" },
      { titulo: "Parte 2", duracao: "18 min", video: "minha-ex-mulher-e-uma-bilionaria-secreta/ep2.mp4" },
      { titulo: "Parte 3", duracao: "18 min", video: "minha-ex-mulher-e-uma-bilionaria-secreta/ep3.mp4" }
    ]
  },
  {
    id: "apos-as-provacoes-crueis-do-alfa",
    titulo: "Após as Provações Cruéis do Alfa",
    subtitulo: "",
    generos: ["Romance", "Lobos", "Vingança"],
    duracao: "2h02",
    idioma: "Dublado",
    novo: true,
    sinopse: "Violet dedicou dezessete anos de sua vida ao seu companheiro destinado, Kaden Cross. Ela cresceu ao seu lado, dedicando-lhe tudo. Mas quando toda a matilha se volta contra ela por ser um fardo sem lobo, é Kaden quem lidera o ataque, maltratando Violet junto com a meia-irmã dela. Humilhada, devastada e traída, Violet abre os olhos e toma uma decisão. Ela rompe o laço de companheiro deles e deixa esse lugar monstruoso",
    capa: "capas/apos-as-provacoes-crueis-do-alfa.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=ipS9wX",
    episodios: [
      { titulo: "Parte 1", duracao: "24 min", video: "apos-as-provacoes-crueis-do-alfa/ep1.mp4" },
      { titulo: "Parte 2", duracao: "24 min", video: "apos-as-provacoes-crueis-do-alfa/ep2.mp4" },
      { titulo: "Parte 3", duracao: "24 min", video: "apos-as-provacoes-crueis-do-alfa/ep3.mp4" },
      { titulo: "Parte 4", duracao: "24 min", video: "apos-as-provacoes-crueis-do-alfa/ep4.mp4" },
      { titulo: "Parte 5", duracao: "24 min", video: "apos-as-provacoes-crueis-do-alfa/ep5.mp4" }
    ]
  },
  {
    id: "traida-pelo-noivo-ela-expoe-os-dois",
    titulo: "Traída pelo Noivo Ela Expõe os Dois",
    subtitulo: "",
    generos: ["Romance", "Vingança", "Casamento"],
    duracao: "1h34",
    idioma: "Dublado",
    novo: true,
    sinopse: "Na véspera do casamento, Ethan afasta Claire num show para beijar sua melhor amiga, Riley. Após 7 anos, devastada, Claire cancela o casamento, rasga o formulário de casamento e invade a cerimônia de vestido preto, expondo os dois no telão. Arrependido, Ethan implora por outra chance, mas Claire rasga a foto dos dois e vai embora.",
    capa: "capas/traida-pelo-noivo-ela-expoe-os-dois.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=W6vvRg",
    episodios: [
      { titulo: "Parte 1", duracao: "23 min", video: "traida-pelo-noivo-ela-expoe-os-dois/ep1.mp4" },
      { titulo: "Parte 2", duracao: "23 min", video: "traida-pelo-noivo-ela-expoe-os-dois/ep2.mp4" },
      { titulo: "Parte 3", duracao: "23 min", video: "traida-pelo-noivo-ela-expoe-os-dois/ep3.mp4" },
      { titulo: "Parte 4", duracao: "23 min", video: "traida-pelo-noivo-ela-expoe-os-dois/ep4.mp4" }
    ]
  },
  {
    id: "mamae-o-papai-sem-lobo-e-o-verdadeiro-rei",
    titulo: "Mamãe, o Papai Sem-lobo é o Verdadeiro Rei",
    subtitulo: "",
    generos: ["Romance", "Lobos", "Bilionário", "Realeza"],
    duracao: "1h39",
    idioma: "Dublado",
    novo: true,
    sinopse: "O Rei Lobo desapareceu há sete anos, deixando seu trono vazio. Agora, vivendo sob o nome Lucan, ele vaga pelo Norte como um pai solteiro com sua filha de sete anos, desprezado por todos os lobos por parecer um Sem-lobo. Mas, quando sua filha declara: 'Eu quero uma mamãe', Lucan entra na arena e conquista a mão de Selene, herdeira de Frost Valley — tornando-se instantaneamente o motivo de chacota de todo o clã dela. P",
    capa: "capas/mamae-o-papai-sem-lobo-e-o-verdadeiro-rei.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=KqzP4P",
    episodios: [
      { titulo: "Parte 1", duracao: "25 min", video: "mamae-o-papai-sem-lobo-e-o-verdadeiro-rei/ep1.mp4" },
      { titulo: "Parte 2", duracao: "25 min", video: "mamae-o-papai-sem-lobo-e-o-verdadeiro-rei/ep2.mp4" },
      { titulo: "Parte 3", duracao: "24 min", video: "mamae-o-papai-sem-lobo-e-o-verdadeiro-rei/ep3.mp4" },
      { titulo: "Parte 4", duracao: "24 min", video: "mamae-o-papai-sem-lobo-e-o-verdadeiro-rei/ep4.mp4" }
    ]
  },
  {
    id: "o-arrependimento-final-dos-trigemeos",
    titulo: "O Arrependimento Final dos Trigêmeos",
    subtitulo: "",
    generos: ["Romance", "Fantasia", "Vingança"],
    duracao: "1h43",
    idioma: "Dublado",
    novo: true,
    sinopse: "Elisa, uma garota meio humana e meio vampira, acredita que os trigêmeos Lockhart são os únicos em quem pode realmente confiar. Ela deseja se tornar humana por eles e passar a eternidade com um deles. Mas tudo muda quando Amber, a filha da empregada, surge. Repetidas vezes, Elisa é abandonada, humilhada e tem sua dignidade roubada. Tudo por Amber. Finalmente, ela decide aceitar seu destino: deixa a escola diurna, tran",
    capa: "capas/o-arrependimento-final-dos-trigemeos.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=8Y6RcN",
    episodios: [
      { titulo: "Parte 1", duracao: "20 min", video: "o-arrependimento-final-dos-trigemeos/ep1.mp4" },
      { titulo: "Parte 2", duracao: "20 min", video: "o-arrependimento-final-dos-trigemeos/ep2.mp4" },
      { titulo: "Parte 3", duracao: "20 min", video: "o-arrependimento-final-dos-trigemeos/ep3.mp4" },
      { titulo: "Parte 4", duracao: "20 min", video: "o-arrependimento-final-dos-trigemeos/ep4.mp4" },
      { titulo: "Parte 5", duracao: "20 min", video: "o-arrependimento-final-dos-trigemeos/ep5.mp4" }
    ]
  },
  {
    id: "a-noiva-humana-do-rei-alienigena",
    titulo: "A Noiva Humana do Rei Alienígena",
    subtitulo: "",
    generos: ["Romance"],
    duracao: "53 min",
    idioma: "Dublado",
    novo: true,
    sinopse: "Quando uma jovem comum é arrancada de seu mundo e levada para uma corte sombria sob a luz de uma lua cheia, ela descobre que seu destino está atrelado ao de um rei vindo das estrelas. Cercada por guerreiros leais e por intrigas que ameaçam sua família, a protagonista precisa decidir em quem confiar, enquanto o coração insiste em desafiar a razão. Entre juramentos antigos, batalhas silenciosas e olhares carregados de promessas, o amor nascido entre dois mundos se torna a força capaz de reescrever o próprio destino.",
    capa: "capas/a-noiva-humana-do-rei-alienigena.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=9cc3pW",
    episodios: [
      { titulo: "Parte 1", duracao: "17 min", video: "a-noiva-humana-do-rei-alienigena/ep1.mp4" },
      { titulo: "Parte 2", duracao: "17 min", video: "a-noiva-humana-do-rei-alienigena/ep2.mp4" },
      { titulo: "Parte 3", duracao: "17 min", video: "a-noiva-humana-do-rei-alienigena/ep3.mp4" }
    ]
  },
  {
    id: "problema-em-dobro-pra-mamae-e-papai",
    titulo: "Problema em Dobro pra Mamãe e Papai",
    subtitulo: "",
    generos: ["Romance", "Fantasia", "Realeza", "Casamento"],
    duracao: "1h50",
    idioma: "Dublado",
    novo: true,
    sinopse: "Para fugir de um casamento forçado, Vienna teve uma filha com um escravo e fugiu. Anos depois, ela volta para salvar a filha doente, mas acaba presa nas garras do impiedoso Rei Dragão. O que ela não sabe é que o tirano assustador é exatamente o escravo que ela deixou para trás.",
    capa: "capas/problema-em-dobro-pra-mamae-e-papai.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=uCrzOe",
    episodios: [
      { titulo: "Parte 1", duracao: "22 min", video: "problema-em-dobro-pra-mamae-e-papai/ep1.mp4" },
      { titulo: "Parte 2", duracao: "22 min", video: "problema-em-dobro-pra-mamae-e-papai/ep2.mp4" },
      { titulo: "Parte 3", duracao: "22 min", video: "problema-em-dobro-pra-mamae-e-papai/ep3.mp4" },
      { titulo: "Parte 4", duracao: "22 min", video: "problema-em-dobro-pra-mamae-e-papai/ep4.mp4" },
      { titulo: "Parte 5", duracao: "22 min", video: "problema-em-dobro-pra-mamae-e-papai/ep5.mp4" }
    ]
  },
  {
    id: "sai-da-minha-bugatti",
    titulo: "Sai da Minha Bugatti",
    subtitulo: "",
    generos: ["Romance", "Bilionário"],
    duracao: "59 min",
    idioma: "Dublado",
    novo: true,
    sinopse: "Disfarçado de funcionário comum, o bilionário fundador Eduardo Carvalho empresta seu Bugatti à arrogante gerente Isabela. Depois que ela e a família dela roubam, zombam e tentam demiti-lo, Eduardo revela sua identidade na sala de reuniões e faz com que respondam por cada atitude cruel.",
    capa: "capas/sai-da-minha-bugatti.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=uUjlFr",
    episodios: [
      { titulo: "Parte 1", duracao: "19 min", video: "sai-da-minha-bugatti/ep1.mp4" },
      { titulo: "Parte 2", duracao: "19 min", video: "sai-da-minha-bugatti/ep2.mp4" },
      { titulo: "Parte 3", duracao: "19 min", video: "sai-da-minha-bugatti/ep3.mp4" }
    ]
  },
  {
    id: "o-garoto-dela",
    titulo: "O Garoto Dela",
    subtitulo: "",
    generos: ["Romance"],
    duracao: "1h02",
    idioma: "Dublado",
    novo: true,
    sinopse: "Sara, uma mulher casada na casa dos 30 anos, vai a uma cidade litorânea para cuidar de sua melhor amiga, Helena, após uma cirurgia. No ônibus, ela conhece Caio, o filho de 18 anos de Helena. O que começa com um contato físico acidental acaba se transformando em um caso proibido, bem debaixo do nariz de Helena — até que a verdade não pode mais ser escondida.",
    capa: "capas/o-garoto-dela.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=lGX5YQ",
    episodios: [
      { titulo: "Parte 1", duracao: "20 min", video: "o-garoto-dela/ep1.mp4" },
      { titulo: "Parte 2", duracao: "20 min", video: "o-garoto-dela/ep2.mp4" },
      { titulo: "Parte 3", duracao: "20 min", video: "o-garoto-dela/ep3.mp4" }
    ]
  },
  {
    id: "meu-funeral-foi-o-fim-da-minha-familia",
    titulo: "Meu Funeral Foi o Fim da Minha Família",
    subtitulo: "",
    generos: ["Romance", "Vingança", "Casamento"],
    duracao: "1h31",
    idioma: "Dublado",
    novo: true,
    sinopse: "A talentosa pintora Madison perde o amor da família, o noivo e até sua arte para a irmã adotiva. Abandonada pelo próprio noivo dentro de um carro em chamas, ela morre. Do além, assiste à verdade vir à tona e vê a família que a traiu se destruir por dentro.",
    capa: "capas/meu-funeral-foi-o-fim-da-minha-familia.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=ozCE7R",
    episodios: [
      { titulo: "Parte 1", duracao: "22 min", video: "meu-funeral-foi-o-fim-da-minha-familia/ep1.mp4" },
      { titulo: "Parte 2", duracao: "22 min", video: "meu-funeral-foi-o-fim-da-minha-familia/ep2.mp4" },
      { titulo: "Parte 3", duracao: "22 min", video: "meu-funeral-foi-o-fim-da-minha-familia/ep3.mp4" },
      { titulo: "Parte 4", duracao: "22 min", video: "meu-funeral-foi-o-fim-da-minha-familia/ep4.mp4" }
    ]
  },
  {
    id: "todos-riram-quando-eu-cai",
    titulo: "Todos Riram Quando Eu Caí",
    subtitulo: "",
    generos: ["Romance"],
    duracao: "32 min",
    idioma: "Dublado",
    novo: true,
    sinopse: "June tem pavor de altura. Numa brincadeira de aniversário, seu irmão, namorado e melhor amiga a empurram de um helicóptero. Seu paraquedas é de confete, e o reserva está vazio. Depois de morrer, ela vê os quatro se destruírem.",
    capa: "capas/todos-riram-quando-eu-cai.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=1wD4Iu",
    episodios: [
      { titulo: "Parte 1", duracao: "16 min", video: "todos-riram-quando-eu-cai/ep1.mp4" },
      { titulo: "Parte 2", duracao: "16 min", video: "todos-riram-quando-eu-cai/ep2.mp4" }
    ]
  },
  {
    id: "campeao-de-boxe-infiltrado-o-novo-dono-da-mafia",
    titulo: "Campeão de Boxe Infiltrado: O Novo Dono da Máfia",
    subtitulo: "",
    generos: ["Romance", "Máfia"],
    duracao: "1h19",
    idioma: "Dublado",
    novo: true,
    sinopse: "Em 1931, a Aliança da Coroa domina Blackwater durante a Lei Seca. Para derrubá-la, a FEA obriga Jack Carter, boxeador clandestino, a se passar por Ian, seu sósia e chefe da Quinta Divisão. Confiante e implacável, Jack acaba com a fama de “banana” de Ian e conquista seus homens. Desconfiada, Claire, esposa de Ian, tenta seduzi-lo para desmascará-lo, mas ele mantém o disfarce. Com força e carisma, Jack ganha poder e se",
    capa: "capas/campeao-de-boxe-infiltrado-o-novo-dono-da-mafia.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=161JHw",
    episodios: [
      { titulo: "Parte 1", duracao: "19 min", video: "campeao-de-boxe-infiltrado-o-novo-dono-da-mafia/ep1.mp4" },
      { titulo: "Parte 2", duracao: "19 min", video: "campeao-de-boxe-infiltrado-o-novo-dono-da-mafia/ep2.mp4" },
      { titulo: "Parte 3", duracao: "19 min", video: "campeao-de-boxe-infiltrado-o-novo-dono-da-mafia/ep3.mp4" },
      { titulo: "Parte 4", duracao: "19 min", video: "campeao-de-boxe-infiltrado-o-novo-dono-da-mafia/ep4.mp4" }
    ]
  },
  {
    id: "grande-erro-torturando-o-bilionario-oculto",
    titulo: "Grande Erro: Torturando o Bilionário Oculto",
    subtitulo: "",
    generos: ["Romance", "Bilionário", "Vingança", "Casamento"],
    duracao: "49 min",
    idioma: "Dublado",
    novo: true,
    sinopse: "Disfarçado com uma jaqueta surrada, o misterioso bilionário negro do país entra em seu próprio banco para sacar um presente ao futuro genro. Uma atendente branca, o pai dela, gerente do banco, e um noivo interesseiro o humilham por ser negro, espancam-no e quase o atiram num tanque de polvos-de-anéis-azuis venenosos. Sem saber que torturam o verdadeiro presidente, eles se desmascaram diante das câmeras na gala de sucessão do grupo.",
    capa: "capas/grande-erro-torturando-o-bilionario-oculto.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=lFZ1EO",
    episodios: [
      { titulo: "Parte 1", duracao: "24 min", video: "grande-erro-torturando-o-bilionario-oculto/ep1.mp4" },
      { titulo: "Parte 2", duracao: "24 min", video: "grande-erro-torturando-o-bilionario-oculto/ep2.mp4" }
    ]
  },
  {
    id: "a-noiva-inesperada-do-chefao-da-mafia",
    titulo: "A Noiva Inesperada do Chefão da Máfia",
    subtitulo: "",
    generos: ["Romance", "Máfia", "Casamento"],
    duracao: "1h21",
    idioma: "Dublado",
    novo: true,
    sinopse: "Após resgatar uma garotinha de uma guerra entre gangues, a garçonete Maya acaba sendo arrastada para o mundo perigoso de Damon Vale — um chefe da máfia em Nova York e irmão daquela garotinha. Com gangues rivais na sua cola, Damon propõe um acordo: um casamento de conveniência de 30 dias em troca de proteção. Quanto mais eles fingem, mais difícil fica lembrar o que é real. Será que Maya conseguirá derreter o coração de um homem temido por todos?",
    capa: "capas/a-noiva-inesperada-do-chefao-da-mafia.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=mYDGUS",
    episodios: [
      { titulo: "Parte 1", duracao: "20 min", video: "a-noiva-inesperada-do-chefao-da-mafia/ep1.mp4" },
      { titulo: "Parte 2", duracao: "20 min", video: "a-noiva-inesperada-do-chefao-da-mafia/ep2.mp4" },
      { titulo: "Parte 3", duracao: "20 min", video: "a-noiva-inesperada-do-chefao-da-mafia/ep3.mp4" },
      { titulo: "Parte 4", duracao: "20 min", video: "a-noiva-inesperada-do-chefao-da-mafia/ep4.mp4" }
    ]
  },
  {
    id: "dei-a-luz-seis-dragaozinhos-e-virei-rainha",
    titulo: "Dei à Luz Seis Dragãozinhos e Virei Rainha",
    subtitulo: "",
    generos: ["Romance", "Bilionário", "Fantasia", "Realeza"],
    duracao: "1h39",
    idioma: "Dublado",
    novo: true,
    sinopse: "Traída pela meia-irmã e pelo noivo, a fada mestiça Lois foge de uma armadilha mortal e passa uma noite mágica com Soren, o frio Rei Dragão. Anos depois, ela é uma serva que cria em segredo os seis filhos dragão dessa noite. Até que seu filho mais ousado procura o “papai”. Agora, o rei quer seus herdeiros, a irmã serpente quer matá-la, e Lois deve escolher: confiar em Soren pode custar seus filhos… ou despertar o pode",
    capa: "capas/dei-a-luz-seis-dragaozinhos-e-virei-rainha.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=rKjWTE",
    episodios: [
      { titulo: "Parte 1", duracao: "24 min", video: "dei-a-luz-seis-dragaozinhos-e-virei-rainha/ep1.mp4" },
      { titulo: "Parte 2", duracao: "24 min", video: "dei-a-luz-seis-dragaozinhos-e-virei-rainha/ep2.mp4" },
      { titulo: "Parte 3", duracao: "24 min", video: "dei-a-luz-seis-dragaozinhos-e-virei-rainha/ep3.mp4" },
      { titulo: "Parte 4", duracao: "24 min", video: "dei-a-luz-seis-dragaozinhos-e-virei-rainha/ep4.mp4" }
    ]
  },
  {
    id: "deixado-para-morrer-voltei-com-um-demonio",
    titulo: "Deixado para Morrer, Voltei com um Demônio",
    subtitulo: "",
    generos: ["Romance", "Fantasia", "Vingança"],
    duracao: "1h32",
    idioma: "Dublado",
    novo: true,
    sinopse: "Leandro, um prodígio da magia, é traído e jogado no Abismo. Ele faz um pacto com Malaquias, um demônio da calamidade selado, para voltar e se vingar. Desprezado por não ter mana no torneio, ele vence seus inimigos e expõe os traidores. O Inquisidor Lúcio quer a essência demoníaca para transformar Leandro em uma arma. Malaquias se sacrifica para despertar o poder de Leandro. Agora como Arquimago Supremo, Leandro rastreia a alma de Malaquias no Abismo e parte para resgatá-lo.",
    capa: "capas/deixado-para-morrer-voltei-com-um-demonio.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=fB9MZD",
    episodios: [
      { titulo: "Parte 1", duracao: "23 min", video: "deixado-para-morrer-voltei-com-um-demonio/ep1.mp4" },
      { titulo: "Parte 2", duracao: "23 min", video: "deixado-para-morrer-voltei-com-um-demonio/ep2.mp4" },
      { titulo: "Parte 3", duracao: "23 min", video: "deixado-para-morrer-voltei-com-um-demonio/ep3.mp4" },
      { titulo: "Parte 4", duracao: "23 min", video: "deixado-para-morrer-voltei-com-um-demonio/ep4.mp4" }
    ]
  },
  {
    id: "um-contrato-com-meu-doador-bilionario",
    titulo: "Um Contrato Com Meu Doador Bilionário",
    subtitulo: "",
    generos: ["Romance", "Bilionário", "Casamento"],
    duracao: "1h11",
    idioma: "Dublado",
    novo: true,
    sinopse: "O sonho de Clara Monteiro de ser mãe está cada vez mais distante — até que ela conhece Nathan Bueno, um jovem CEO bilionário em meio a uma crise familiar. Um casamento de conveniência pode dar aos dois o que precisam. Mas, quando os sentimentos se tornam reais e o ciúme entra em cena, o acordo fica mais complicado do que eles imaginavam. Será que um pacto feito por desespero pode dar lugar ao amor — e à família que Clara sempre sonhou ter?",
    capa: "capas/um-contrato-com-meu-doador-bilionario.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=m8921m",
    episodios: [
      { titulo: "Parte 1", duracao: "23 min", video: "um-contrato-com-meu-doador-bilionario/ep1.mp4" },
      { titulo: "Parte 2", duracao: "23 min", video: "um-contrato-com-meu-doador-bilionario/ep2.mp4" },
      { titulo: "Parte 3", duracao: "23 min", video: "um-contrato-com-meu-doador-bilionario/ep3.mp4" }
    ]
  },
  {
    id: "meu-tutor-meu-alfa-meu-amor-proibido",
    titulo: "Meu Tutor, Meu Alfa, Meu Amor Proibido",
    subtitulo: "",
    generos: ["Romance", "Lobos"],
    duracao: "58 min",
    idioma: "Dublado",
    novo: true,
    sinopse: "Devastada, Nora parte para uma missão mortal e sofre um golpe que a deixa entre a vida e a morte. Diante do risco de perder Nora para sempre, Calvin já não consegue manter a distância que impôs entre os dois. Ele renuncia ao papel de tutor e a reivindica como sua alma gêmea, cedendo ao amor que se proibiu de viver.",
    capa: "capas/meu-tutor-meu-alfa-meu-amor-proibido.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=lagYk4",
    episodios: [
      { titulo: "Parte 1", duracao: "19 min", video: "meu-tutor-meu-alfa-meu-amor-proibido/ep1.mp4" },
      { titulo: "Parte 2", duracao: "19 min", video: "meu-tutor-meu-alfa-meu-amor-proibido/ep2.mp4" },
      { titulo: "Parte 3", duracao: "19 min", video: "meu-tutor-meu-alfa-meu-amor-proibido/ep3.mp4" }
    ]
  },
  {
    id: "me-apaixonei-pelo-mafioso-que-matou-meu-noivo",
    titulo: "Me Apaixonei pelo Mafioso que Matou Meu Noivo",
    subtitulo: "",
    generos: ["Romance", "Máfia", "Gravidez", "Casamento"],
    duracao: "1h39",
    idioma: "Dublado",
    novo: true,
    sinopse: "No dia do casamento, o mafioso Cesare mata o noivo e a família de Helena, para depois forçá-la a se casar com ele. Após sete anos suportando sua obsessão cruel, Helena finge a própria morte e foge grávida. Mas Cesare vai atrás dela, e uma verdade sangrenta destrói tudo em que ela sempre acreditou...",
    capa: "capas/me-apaixonei-pelo-mafioso-que-matou-meu-noivo.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=sa0POJ",
    episodios: [
      { titulo: "Parte 1", duracao: "24 min", video: "me-apaixonei-pelo-mafioso-que-matou-meu-noivo/ep1.mp4" },
      { titulo: "Parte 2", duracao: "24 min", video: "me-apaixonei-pelo-mafioso-que-matou-meu-noivo/ep2.mp4" },
      { titulo: "Parte 3", duracao: "24 min", video: "me-apaixonei-pelo-mafioso-que-matou-meu-noivo/ep3.mp4" },
      { titulo: "Parte 4", duracao: "24 min", video: "me-apaixonei-pelo-mafioso-que-matou-meu-noivo/ep4.mp4" }
    ]
  },
  {
    id: "a-esposa-que-voce-desprezou-e-a-maior-cavaleira-de-dragoes",
    titulo: "A Esposa Que Você Desprezou É a Maior Cavaleira de Dragões",
    subtitulo: "",
    generos: ["Romance", "Fantasia"],
    duracao: "1h21",
    idioma: "Dublado",
    novo: true,
    sinopse: "Por três anos, Helena segurou a casa e a tribo do Otávio. Mas depois que ela dá à luz, ele fica perto demais da Vitória, a guerreira que ele chama de \"só uma amiga\". Helena pede o divórcio e sobe de esposa ignorada a maior cavaleira de dragão do continente. Voando, ela conhece o Caio, um homem que vê o valor dela. Agora, a vida da Helena é dela.",
    capa: "capas/a-esposa-que-voce-desprezou-e-a-maior-cavaleira-de-dragoes.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=mCFq7j",
    episodios: [
      { titulo: "Parte 1", duracao: "20 min", video: "a-esposa-que-voce-desprezou-e-a-maior-cavaleira-de-dragoes/ep1.mp4" },
      { titulo: "Parte 2", duracao: "20 min", video: "a-esposa-que-voce-desprezou-e-a-maior-cavaleira-de-dragoes/ep2.mp4" },
      { titulo: "Parte 3", duracao: "20 min", video: "a-esposa-que-voce-desprezou-e-a-maior-cavaleira-de-dragoes/ep3.mp4" },
      { titulo: "Parte 4", duracao: "20 min", video: "a-esposa-que-voce-desprezou-e-a-maior-cavaleira-de-dragoes/ep4.mp4" }
    ]
  },
  {
    id: "o-amor-comeca-no-casamento",
    titulo: "O Amor Começa no Casamento",
    subtitulo: "",
    generos: ["Romance", "Bilionário", "Casamento"],
    duracao: "3h40",
    idioma: "Dublado",
    novo: true,
    sinopse: "Sofia casou com o poderoso herdeiro Ricardo no lugar da irmã para salvar a família. Em casa, são dois estranhos, mas tudo muda quando ela precisa entrevistar o próprio marido no trabalho! Ela tenta fingir que é solteira, mas ele não facilita e fica cheio de ciúme. O que começou como um contrato vira um romance de verdade. Entre brigas e segredos, eles descobrem que, mesmo com as máscaras caídas, são o par perfeito um para o outro. Uma história de amor, redenção e muita química!",
    capa: "capas/o-amor-comeca-no-casamento.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=86fPOP",
    episodios: [
      { titulo: "Parte 1", duracao: "24 min", video: "o-amor-comeca-no-casamento/ep1.mp4" },
      { titulo: "Parte 2", duracao: "24 min", video: "o-amor-comeca-no-casamento/ep2.mp4" },
      { titulo: "Parte 3", duracao: "24 min", video: "o-amor-comeca-no-casamento/ep3.mp4" },
      { titulo: "Parte 4", duracao: "24 min", video: "o-amor-comeca-no-casamento/ep4.mp4" },
      { titulo: "Parte 5", duracao: "24 min", video: "o-amor-comeca-no-casamento/ep5.mp4" },
      { titulo: "Parte 6", duracao: "24 min", video: "o-amor-comeca-no-casamento/ep6.mp4" },
      { titulo: "Parte 7", duracao: "24 min", video: "o-amor-comeca-no-casamento/ep7.mp4" },
      { titulo: "Parte 8", duracao: "24 min", video: "o-amor-comeca-no-casamento/ep8.mp4" },
      { titulo: "Parte 9", duracao: "24 min", video: "o-amor-comeca-no-casamento/ep9.mp4" }
    ]
  },
  {
    id: "minha-bela-adormecida-bilionaria",
    titulo: "Minha Bela Adormecida Bilionária",
    subtitulo: "Casei com uma Bilionária em Coma",
    generos: ["Romance", "Bilionária", "Casamento por Contrato"],
    duracao: "1h16",
    idioma: "Dublado",
    novo: true,
    sinopse: "Miles é um recém-formado sem dinheiro, tentando pagar a cirurgia do tio, quando uma senhora milionária faz uma proposta absurda: meio milhão de dólares para ele se casar com a irmã dela, Victoria, que está em coma e com menos de um mês de vida. Ele aceita achando que vai casar com uma senhora de 50 anos… e se depara com uma jovem linda, adormecida. Se ela acordar, o prêmio é de 5 milhões. Mas o que começou por dinheiro vira amor de verdade — e Miles vai fazer de tudo para trazer sua bela adormecida de volta.",
    capa: "capas/minha-bela-adormecida-bilionaria.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=Ef6kyA",
    episodios: [
      { titulo: "Parte 1", duracao: "19 min", video: "minha-bela-adormecida-bilionaria/ep1.mp4" },
      { titulo: "Parte 2", duracao: "19 min", video: "minha-bela-adormecida-bilionaria/ep2.mp4" },
      { titulo: "Parte 3", duracao: "19 min", video: "minha-bela-adormecida-bilionaria/ep3.mp4" },
      { titulo: "Parte 4", duracao: "19 min", video: "minha-bela-adormecida-bilionaria/ep4.mp4" }
    ]
  },
  {
    id: "trairam-a-herdeira-errada",
    titulo: "Traíram a Herdeira Errada",
    subtitulo: "A Noiva da Cadeira de Rodas",
    generos: ["Romance", "Bilionário", "Vingança"],
    duracao: "1h40",
    idioma: "Dublado",
    novo: true,
    sinopse: "Por três anos, Alice fingiu estar presa a uma cadeira de rodas para testar o amor do noivo, Nathan. Na véspera do casamento, ela descobre que ele a trai com a própria madrinha — e que os dois fizeram um seguro de vida milionário para quando ela morrer. O que eles não sabem é que o pai de Alice está no topo da Forbes há 20 anos… e que amanhã, no altar, ela vai se levantar daquela cadeira na frente de todo mundo.",
    capa: "capas/trairam-a-herdeira-errada.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=PExXQB",
    episodios: [
      { titulo: "Parte 1", duracao: "20 min", video: "trairam-a-herdeira-errada/ep1.mp4" },
      { titulo: "Parte 2", duracao: "20 min", video: "trairam-a-herdeira-errada/ep2.mp4" },
      { titulo: "Parte 3", duracao: "20 min", video: "trairam-a-herdeira-errada/ep3.mp4" },
      { titulo: "Parte 4", duracao: "20 min", video: "trairam-a-herdeira-errada/ep4.mp4" },
      { titulo: "Parte 5", duracao: "20 min", video: "trairam-a-herdeira-errada/ep5.mp4" }
    ]
  },
  {
    id: "renasci-como-a-herdeira-humilhada-continuo-rainha-da-mafia",
    titulo: "Renasci como a Herdeira Humilhada",
    subtitulo: "Continuo Rainha da Máfia",
    generos: ["Máfia", "Renascimento", "Vingança"],
    duracao: "1h18",
    idioma: "Dublado",
    novo: true,
    sinopse: "Rosetta Romano era a rainha do Sindicato Phoenix — a mulher mais temida da máfia. Até morrer num acidente e acordar no corpo de Teresa, uma estudante tratada como lixo pela própria família rica: humilhada pelos pais, pelo irmão e pela irmã adotiva que armou tudo contra ela. Eles acham que Teresa ainda é a garota fraca de sempre. Não fazem ideia de quem está por trás daquele rosto… e agora quem manda é ela.",
    capa: "capas/renasci-como-a-herdeira-humilhada-continuo-rainha-da-mafia.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=B5IXFD",
    episodios: [
      { titulo: "Parte 1", duracao: "20 min", video: "renasci-como-a-herdeira-humilhada-continuo-rainha-da-mafia/ep1.mp4" },
      { titulo: "Parte 2", duracao: "20 min", video: "renasci-como-a-herdeira-humilhada-continuo-rainha-da-mafia/ep2.mp4" },
      { titulo: "Parte 3", duracao: "20 min", video: "renasci-como-a-herdeira-humilhada-continuo-rainha-da-mafia/ep3.mp4" },
      { titulo: "Parte 4", duracao: "20 min", video: "renasci-como-a-herdeira-humilhada-continuo-rainha-da-mafia/ep4.mp4" }
    ]
  },
  {
    id: "o-ceo-que-sentiu-minha-gravidez",
    titulo: "O CEO Que Sentiu Minha Gravidez",
    subtitulo: "Grávida de Trigêmeos",
    generos: ["Romance", "CEO", "Gravidez"],
    duracao: "1h51",
    idioma: "Dublado",
    novo: true,
    sinopse: "Lila é uma funcionária humilde, vinda do interior, lutando para ser efetivada na multinacional do Grupo Vaughn. Depois de uma noite inesperada com o CEO Hayden Vaughn, ela descobre que está grávida de trigêmeos — e que a gravidez é de alto risco. O que ela não sabe é que a linhagem Vaughn tem um segredo: quando o herdeiro encontra a parceira destinada, ele passa a sentir tudo o que ela sente. Os enjoos, as cólicas, a dor… E agora o CEO mais frio da cidade vai descobrir quem é a mãe dos seus filhos.",
    capa: "capas/o-ceo-que-sentiu-minha-gravidez.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=Ai5Bbs",
    episodios: [
      { titulo: "Parte 1", duracao: "22 min", video: "o-ceo-que-sentiu-minha-gravidez/ep1.mp4" },
      { titulo: "Parte 2", duracao: "22 min", video: "o-ceo-que-sentiu-minha-gravidez/ep2.mp4" },
      { titulo: "Parte 3", duracao: "22 min", video: "o-ceo-que-sentiu-minha-gravidez/ep3.mp4" },
      { titulo: "Parte 4", duracao: "22 min", video: "o-ceo-que-sentiu-minha-gravidez/ep4.mp4" },
      { titulo: "Parte 5", duracao: "22 min", video: "o-ceo-que-sentiu-minha-gravidez/ep5.mp4" }
    ]
  },
  {
    id: "a-rainha-banida",
    titulo: "A Rainha Banida",
    subtitulo: "A Esposa do Rei Alfa do Norte",
    generos: ["Romance", "Lobisomem", "Vingança"],
    duracao: "1h02",
    idioma: "Dublado",
    novo: true,
    sinopse: "No dia do casamento com o alfa que amou por 18 anos, Serena é acusada de traição pela amante grávida dele. Lorenzo duvida dela, o bebê do casal é perdido e ela é banida da alcateia. Destruída, Serena aceita se casar com o homem que todos os alfas temem: o implacável Rei Alfa do Norte. Três anos depois, ela volta como rainha — com um filho nos braços e um reino inteiro do seu lado. E agora é a vez de Lorenzo descobrir o que perdeu.",
    capa: "capas/a-rainha-banida.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=Vlz2iO",
    episodios: [
      { titulo: "Parte 1", duracao: "21 min", video: "a-rainha-banida/ep1.mp4" },
      { titulo: "Parte 2", duracao: "21 min", video: "a-rainha-banida/ep2.mp4" },
      { titulo: "Parte 3", duracao: "21 min", video: "a-rainha-banida/ep3.mp4" }
    ]
  },
  {
    id: "apaixonada-pelo-principe-da-academia-de-magia-sombria",
    titulo: "Apaixonada pelo Príncipe da Academia de Magia Sombria",
    subtitulo: "O Príncipe Demônio",
    generos: ["Romance", "Fantasia", "Academia"],
    duracao: "1h00",
    idioma: "Dublado",
    novo: true,
    sinopse: "Num mundo dominado por demônios, Marina perdeu os pais num ataque e jurou provar que os humanos merecem viver. Um ano depois, ela entra na Academia Vale do Éden — a escola de elite das criaturas que mais odeia — e vira o alvo de Renata, a herdeira mais cruel da academia. Mas o pior ainda está por vir: quem divide o dormitório com ela é Damian, o príncipe demônio mais perigoso do reino. O que Marina não sabe é que foi ele quem a salvou naquela noite… e que ela não é tão humana quanto pensa.",
    capa: "capas/apaixonada-pelo-principe-da-academia-de-magia-sombria.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=nipGMD",
    episodios: [
      { titulo: "Parte 1", duracao: "20 min", video: "apaixonada-pelo-principe-da-academia-de-magia-sombria/ep1.mp4" },
      { titulo: "Parte 2", duracao: "20 min", video: "apaixonada-pelo-principe-da-academia-de-magia-sombria/ep2.mp4" },
      { titulo: "Parte 3", duracao: "20 min", video: "apaixonada-pelo-principe-da-academia-de-magia-sombria/ep3.mp4" }
    ]
  },
  {
    id: "a-rejeitada-que-ouve-os-dragoes",
    titulo: "A Rejeitada Que Ouve os Dragões",
    subtitulo: "A Filha do Grão-Duque",
    generos: ["Fantasia", "Dragões", "Família"],
    duracao: "1h01",
    idioma: "Dublado",
    novo: true,
    sinopse: "Num reino onde a marca do dragão é tudo, Sofia nasceu sem ela. Aos 12 anos, depois de três testes fracassados, é expulsa pela própria família e passa a viver nas ruas, roubando a ração dos dragões para sobreviver. Mas Sofia tem um dom que ninguém conhece: ela ouve os dragões. Quando salva a dragoa dourada do temido Grão-Duque Ricardo Montenegro, ele faz uma pergunta que vai mudar o destino do reino inteiro: “Quer ser a minha filha?”",
    capa: "capas/a-rejeitada-que-ouve-os-dragoes.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=iUIahW",
    episodios: [
      { titulo: "Parte 1", duracao: "21 min", video: "a-rejeitada-que-ouve-os-dragoes/ep1.mp4" },
      { titulo: "Parte 2", duracao: "20 min", video: "a-rejeitada-que-ouve-os-dragoes/ep2.mp4" },
      { titulo: "Parte 3", duracao: "20 min", video: "a-rejeitada-que-ouve-os-dragoes/ep3.mp4" }
    ]
  },
  {
    id: "um-pecado-chamado-amor",
    titulo: "Um Pecado Chamado Amor",
    subtitulo: "A Noiva do Rei da Máfia",
    generos: ["Romance", "Máfia", "Casamento"],
    duracao: "1h11",
    idioma: "Dublado",
    novo: true,
    sinopse: "No dia do seu aniversário de 18 anos, Zora — filha do pastor, que rezava por um marido gentil e temente a Deus — descobre que o próprio pai a apostou no cassino da máfia. Agora ela é a noiva de Mateo Accardi, o rei da máfia. Forçada a se casar, Zora propõe um trato: trinta dias. Se não se apaixonar, ele a deixa ir. Mas Mateo é possessivo, protetor… e não pretende perder.",
    capa: "capas/um-pecado-chamado-amor.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=HRlIku",
    episodios: [
      { titulo: "Parte 1", duracao: "23 min", video: "um-pecado-chamado-amor/ep1.mp4" },
      { titulo: "Parte 2", duracao: "22 min", video: "um-pecado-chamado-amor/ep2.mp4" },
      { titulo: "Parte 3", duracao: "26 min", video: "um-pecado-chamado-amor/ep3.mp4" }
    ]
  },
  {
    id: "meu-medico-era-o-chefao-da-mafia-disfarcado",
    titulo: "Meu Médico Era o Chefão da Máfia Disfarçado",
    subtitulo: "O Anjinho do Chefão",
    generos: ["Romance", "Máfia", "Vingança"],
    duracao: "1h22",
    idioma: "Dublado",
    novo: true,
    sinopse: "Jenna foi empurrada pra um casamento arranjado pra pagar o hospital da mãe — e, um ano depois, o marido nem encosta nela. Numa consulta de rotina, o médico mascarado reconhece a cicatriz no pulso dela: é a menina que o salvou quando eram crianças, e que ele procura há quinze anos. Só que ele não é médico de verdade. Ele é Wayne, o chefão mais temido da máfia… e agora quer saber tudo sobre o marido dela.",
    capa: "capas/meu-medico-era-o-chefao-da-mafia-disfarcado.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=KYLSuD",
    episodios: [
      { titulo: "Parte 1", duracao: "27 min", video: "meu-medico-era-o-chefao-da-mafia-disfarcado/ep1.mp4" },
      { titulo: "Parte 2", duracao: "27 min", video: "meu-medico-era-o-chefao-da-mafia-disfarcado/ep2.mp4" },
      { titulo: "Parte 3", duracao: "27 min", video: "meu-medico-era-o-chefao-da-mafia-disfarcado/ep3.mp4" }
    ]
  },
  {
    id: "presa-na-neve-com-o-irmao-da-minha-melhor-amiga",
    titulo: "Presa na Neve com o Irmão da Minha Melhor Amiga",
    subtitulo: "Dez Dias no Chalé",
    generos: ["Romance", "Inimigos para Amantes", "Natal"],
    duracao: "54 min",
    idioma: "Dublado",
    novo: true,
    sinopse: "Riley e Caleb, o irmão da melhor amiga dela, se odeiam há dez anos. Depois de descobrir a traição do namorado por um vídeo enviado por engano, ela foge pra passar o Natal no chalé da família da amiga, no alto da montanha… e acaba dormindo no quarto dele, sem saber que ele resolveu aparecer de última hora. Dias depois, uma avalanche soterra os dois sozinhos no chalé — e, a vinte graus abaixo de zero, o calor do corpo dele é a única coisa que a mantém viva.",
    capa: "capas/presa-na-neve-com-o-irmao-da-minha-melhor-amiga.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=sAfNnN",
    episodios: [
      { titulo: "Parte 1", duracao: "18 min", video: "presa-na-neve-com-o-irmao-da-minha-melhor-amiga/ep1.mp4" },
      { titulo: "Parte 2", duracao: "18 min", video: "presa-na-neve-com-o-irmao-da-minha-melhor-amiga/ep2.mp4" },
      { titulo: "Parte 3", duracao: "18 min", video: "presa-na-neve-com-o-irmao-da-minha-melhor-amiga/ep3.mp4" }
    ]
  },
  {
    id: "o-mafioso-e-a-noiva-hacker",
    titulo: "O Mafioso e a Noiva Hacker",
    subtitulo: "Uma Noite com o Chefão",
    generos: ["Romance", "Máfia", "Vingança"],
    duracao: "1h27",
    idioma: "Dublado",
    novo: true,
    sinopse: "Camilla foi expulsa do país pelo próprio pai, que roubou a herança deixada pelo avô — o homem que comandou o submundo de Chicago. Quinze anos depois, ela volta como Nightingale, a maior hacker do mundo, pra recuperar tudo. Só tem um porém: pra herdar, ela precisa se casar com Dom Moretti, um noivo que nunca viu. Na véspera, ela salva um desconhecido de uma emboscada e passa a noite com ele… sem saber que ele é o chefão mais perigoso da máfia.",
    capa: "capas/o-mafioso-e-a-noiva-hacker.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=V0xlxW",
    episodios: [
      { titulo: "Parte 1", duracao: "29 min", video: "o-mafioso-e-a-noiva-hacker/ep1.mp4" },
      { titulo: "Parte 2", duracao: "29 min", video: "o-mafioso-e-a-noiva-hacker/ep2.mp4" },
      { titulo: "Parte 3", duracao: "29 min", video: "o-mafioso-e-a-noiva-hacker/ep3.mp4" }
    ]
  },
  {
    id: "casei-com-tres-homens-fera-e-virei-uma-rainha",
    titulo: "Casei com Três Homens-Fera e Virei uma Rainha",
    subtitulo: "O Sistema de Casamento",
    generos: ["Romance", "Fantasia", "Reencarnação"],
    duracao: "1h15",
    idioma: "Dublado",
    novo: true,
    sinopse: "Ela dormiu lendo um romance e acordou dentro do livro — no corpo de Valora, a filha rejeitada da família York, cheia de sardas e expulsa de casa. Obrigada a escolher um marido entre escravos homens-fera num leilão, ela ativa um misterioso Sistema de Casamento: quanto mais os maridos se apaixonam, mais beleza, riqueza e poder ela ganha. Só tem um detalhe… ela vai ficar com os três.",
    capa: "capas/casei-com-tres-homens-fera-e-virei-uma-rainha.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=TE5TRl",
    episodios: [
      { titulo: "Parte 1", duracao: "25 min", video: "casei-com-tres-homens-fera-e-virei-uma-rainha/ep1.mp4" },
      { titulo: "Parte 2", duracao: "25 min", video: "casei-com-tres-homens-fera-e-virei-uma-rainha/ep2.mp4" },
      { titulo: "Parte 3", duracao: "25 min", video: "casei-com-tres-homens-fera-e-virei-uma-rainha/ep3.mp4" }
    ]
  },
  {
    id: "baba-do-chefao-da-mafia",
    titulo: "Babá do Chefão da Máfia",
    subtitulo: "Uma Noite de Chuva",
    generos: ["Romance", "Máfia", "Drama"],
    duracao: "1h22",
    idioma: "Dublado",
    novo: true,
    sinopse: "Sem dinheiro para a cirurgia da irmã e prestes a ficar sem teto, ela encontra na chuva um homem ferido e uma menininha que não fala. Mesmo sem ter nada, leva os dois para casa e cuida deles a noite inteira. O que ela não sabe é que acabou de salvar o chefão da máfia — e que ao lado dela ele dormiu bem pela primeira vez em anos…",
    capa: "capas/baba-do-chefao-da-mafia.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=9ogncC",
    episodios: [
      { titulo: "Parte 1", duracao: "28 min", video: "baba-do-chefao-da-mafia/ep1.mp4" },
      { titulo: "Parte 2", duracao: "28 min", video: "baba-do-chefao-da-mafia/ep2.mp4" },
      { titulo: "Parte 3", duracao: "28 min", video: "baba-do-chefao-da-mafia/ep3.mp4" }
    ]
  },
  {
    id: "minha-ex-esposa-e-uma-princesa-da-mafia",
    titulo: "Minha Ex-Esposa É uma Princesa da Máfia",
    subtitulo: "Sete Anos de Casamento",
    generos: ["Romance", "Máfia", "Vingança"],
    duracao: "1h46",
    idioma: "Dublado",
    novo: true,
    sinopse: "Depois de sete anos de casamento, Mindy finalmente engravida do marido mafioso, Dante Belandi. No mesmo dia descobre que Amanda, o amor de infância dele, também está grávida — e Dante decide assumir o filho dela, dando a ele o sobrenome, o lugar de herdeiro e a herança. A família chama o bebê de Mindy de bastardo e a obriga a assinar o divórcio. Eles só não fazem ideia de quem ela realmente é…",
    capa: "capas/minha-ex-esposa-e-uma-princesa-da-mafia.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=v1YNNA",
    episodios: [
      { titulo: "Parte 1", duracao: "35 min", video: "minha-ex-esposa-e-uma-princesa-da-mafia/ep1.mp4" },
      { titulo: "Parte 2", duracao: "35 min", video: "minha-ex-esposa-e-uma-princesa-da-mafia/ep2.mp4" },
      { titulo: "Parte 3", duracao: "36 min", video: "minha-ex-esposa-e-uma-princesa-da-mafia/ep3.mp4" }
    ]
  },
  {
    id: "mimada-pelos-meus-tres-irmaos-posticos-cowboys",
    titulo: "Mimada Pelos Meus Três Irmãos Postiços Cowboys",
    subtitulo: "Uma Segunda Chance no Rancho",
    generos: ["Romance", "Renascimento", "Faroeste"],
    duracao: "1h44",
    idioma: "Dublado",
    novo: true,
    sinopse: "Na primeira vida, River escolheu ficar com o pai — e ele a vendeu para um velho de 60 anos cujas esposas morreram todas. Ela morreu e acordou de novo aos 18, no dia do divórcio dos pais. Desta vez, escolhe a mãe e vai para o rancho dos Garrison, os três irmãos cowboys mais temidos da região… que agora são seus irmãos postiços.",
    capa: "capas/mimada-pelos-meus-tres-irmaos-posticos-cowboys.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=jrfELO",
    episodios: [
      { titulo: "Parte 1", duracao: "35 min", video: "mimada-pelos-meus-tres-irmaos-posticos-cowboys/ep1.mp4" },
      { titulo: "Parte 2", duracao: "34 min", video: "mimada-pelos-meus-tres-irmaos-posticos-cowboys/ep2.mp4" },
      { titulo: "Parte 3", duracao: "36 min", video: "mimada-pelos-meus-tres-irmaos-posticos-cowboys/ep3.mp4" }
    ]
  },
  {
    id: "a-boa-garota-da-rainha-da-mafia",
    titulo: "A Boa Garota da Rainha da Máfia",
    subtitulo: "O Jogo de Sete Dias",
    generos: ["Romance", "Máfia", "Drama"],
    duracao: "1h16",
    idioma: "Dublado",
    novo: true,
    sinopse: "Lívia tem três empregos, uma mãe internada e contas atrasadas. Numa noite no trem, uma mulher ferida a obriga a beijá-la para despistar os bandidos — e Lívia, enfermeira, a leva para casa para salvar sua vida. Só depois descobre quem ela é: Valentina Montenegro, a rainha da máfia que a cidade inteira teme. E Valentina não deixa escapar nada do que considera seu…",
    capa: "capas/a-boa-garota-da-rainha-da-mafia.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=vOTgIi",
    episodios: [
      { titulo: "Parte 1", duracao: "39 min", video: "a-boa-garota-da-rainha-da-mafia/ep1.mp4" },
      { titulo: "Parte 2", duracao: "38 min", video: "a-boa-garota-da-rainha-da-mafia/ep2.mp4" }
    ]
  },
  {
    id: "casada-com-o-rei-dragao",
    titulo: "Casada com o Rei Dragão",
    subtitulo: "A Escolha de Riley",
    generos: ["Romance", "Fantasia", "Vingança"],
    duracao: "1h31",
    idioma: "Dublado",
    novo: true,
    sinopse: "Assassinada pela própria irmã invejosa, Riley renasce no dia da cerimônia de cortejo. Desta vez, ela muda o destino: deixa o cobiçado chefe do Clã dos Leões para a irmã e escolhe um companheiro do clã mais fraco, que todos tratam como um inseto… sem saber que ele é, na verdade, o lendário Rei das Feras.",
    capa: "capas/casada-com-o-rei-dragao.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=rV9fiw",
    episodios: [
      { titulo: "Parte 1", duracao: "31 min", video: "casada-com-o-rei-dragao/ep1.mp4" },
      { titulo: "Parte 2", duracao: "31 min", video: "casada-com-o-rei-dragao/ep2.mp4" },
      { titulo: "Parte 3", duracao: "31 min", video: "casada-com-o-rei-dragao/ep3.mp4" }
    ]
  },
  {
    id: "a-noiva-secreta-do-rei-leao",
    titulo: "A Noiva Secreta do Rei Leão",
    subtitulo: "A Coelhinha Predestinada",
    generos: ["Romance", "Fantasia", "Realeza"],
    duracao: "1h37",
    idioma: "Dublado",
    novo: true,
    sinopse: "Aeve é uma coelha curandeira, plebeia e sem família. Na floresta, ela salva um guerreiro ferido que diz não ter tribo, sem saber que ele é o temido Rei Leão, o deus da guerra invicto do Império. No mesmo dia, o noivo com quem cresceu a troca pela filha de um conde e a humilha diante de toda a tribo. Ela rompe o vínculo para sempre… mas o Rei Leão já decidiu: aquela coelhinha é a companheira predestinada dele.",
    capa: "capas/a-noiva-secreta-do-rei-leao.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=l3tIQz",
    episodios: [
      { titulo: "Parte 1", duracao: "32 min", video: "a-noiva-secreta-do-rei-leao/ep1.mp4" },
      { titulo: "Parte 2", duracao: "32 min", video: "a-noiva-secreta-do-rei-leao/ep2.mp4" },
      { titulo: "Parte 3", duracao: "32 min", video: "a-noiva-secreta-do-rei-leao/ep3.mp4" }
    ]
  },
  {
    id: "renascida-fiz-do-renegado-meu-alfa",
    titulo: "Renascida, Fiz do Renegado Meu Alfa",
    subtitulo: "A Segunda Chance da Luna",
    generos: ["Romance", "Fantasia", "Vingança"],
    duracao: "1h26",
    idioma: "Dublado",
    novo: true,
    sinopse: "Na vida passada, Sorlene escolheu o Alfa Breckon — e ele a traiu, a prendeu, a torturou por anos e matou o filhote dos dois. Mas a Deusa da Lua lhe deu uma segunda chance: ela acorda dez dias antes da cerimônia em que deve escolher seu companheiro. Desta vez, diante de toda a alcateia, ela escolhe Lóric — o irmão renegado que todos chamam de monstro — e faz dele o novo Alfa. Enquanto o ex implora por perdão, traições mortais se aproximam.",
    capa: "capas/renascida-fiz-do-renegado-meu-alfa.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=k7iOm8",
    episodios: [
      { titulo: "Parte 1", duracao: "44 min", video: "renascida-fiz-do-renegado-meu-alfa/ep1.mp4" },
      { titulo: "Parte 2", duracao: "42 min", video: "renascida-fiz-do-renegado-meu-alfa/ep2.mp4" }
    ]
  },
  {
    id: "uma-coelhinha-domou-o-rei-dragao",
    titulo: "Uma Coelhinha Domou o Rei Dragão",
    subtitulo: "A Noiva do Sacrifício",
    generos: ["Romance", "Fantasia", "Realeza"],
    duracao: "1h25",
    idioma: "Dublado",
    novo: true,
    sinopse: "Princesa só no nome, ela é tratada como escrava pela própria família por causa da gagueira. Quando o temido Rei Dragão exige uma noiva virgem como tributo de paz, ela é oferecida em sacrifício para salvar o seu povo — e não pode deixar que ele ouça sua gagueira, ou o reino inteiro morre. Mas o rei cruel que todos temem carrega uma maldição... e só ela consegue acalmá-la.",
    capa: "capas/uma-coelhinha-domou-o-rei-dragao.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=q2hHQA",
    episodios: [
      { titulo: "Parte 1", duracao: "43 min", video: "uma-coelhinha-domou-o-rei-dragao/ep1.mp4" },
      { titulo: "Parte 2", duracao: "42 min", video: "uma-coelhinha-domou-o-rei-dragao/ep2.mp4" }
    ]
  },
  {
    id: "a-vinganca-do-deus-do-surf",
    titulo: "A Vingança do Deus do Surf",
    subtitulo: "O Marido Imortal",
    generos: ["Romance", "Fantasia", "Vingança"],
    duracao: "1h14",
    idioma: "Dublado",
    novo: true,
    sinopse: "Duke Koa é o Deus da Ilha: imortal e o maior surfista que o mar já viu. Para quebrar o feitiço da Bruxa do Mar, ele aceita um pacto — casar com a filha dela, Kai, e cuidar dela por cinco anos sem revelar quem é. Mas Kai tem vergonha do marido que todos chamam de \"encostado\"... e quando o quinto aniversário de casamento chegar, ela vai descobrir quem perdeu.",
    capa: "capas/a-vinganca-do-deus-do-surf.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=BpvM7U",
    episodios: [
      { titulo: "Parte 1", duracao: "37 min", video: "a-vinganca-do-deus-do-surf/ep1.mp4" },
      { titulo: "Parte 2", duracao: "37 min", video: "a-vinganca-do-deus-do-surf/ep2.mp4" }
    ]
  },
  {
    id: "mae-solo-em-fuga-e-seu-marido-bilionario",
    titulo: "Mãe Solo em Fuga e Seu Marido Bilionário",
    subtitulo: "O Casamento por Contrato",
    generos: ["Romance", "Drama", "Bilionário"],
    duracao: "1h28",
    idioma: "Dublado",
    novo: true,
    sinopse: "Grace foi humilhada pelo ex durante anos, até ser expulsa de casa só com a filha nos braços. Sem dinheiro e sem ter pra onde ir, ela recebe uma proposta inesperada: casar por contrato com Ethan, um bilionário numa cadeira de rodas que precisa de uma esposa. O que começa como um acordo vai virar a vida dos dois de cabeça pra baixo... e o ex vai se arrepender de cada humilhação.",
    capa: "capas/mae-solo-em-fuga-e-seu-marido-bilionario.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=3zEypu",
    episodios: [
      { titulo: "Parte 1", duracao: "44 min", video: "mae-solo-em-fuga-e-seu-marido-bilionario/ep1.mp4" },
      { titulo: "Parte 2", duracao: "44 min", video: "mae-solo-em-fuga-e-seu-marido-bilionario/ep2.mp4" }
    ]
  },
  {
    id: "a-lagrima-da-sereia",
    titulo: "A Lágrima da Sereia",
    subtitulo: "O Casamento por Contrato",
    generos: ["Romance", "Fantasia", "Bilionário"],
    duracao: "1h43",
    idioma: "Dublado",
    novo: true,
    sinopse: "Freya é uma sereia que abriu mão do oceano para viver entre os humanos e cuidar do homem que salvou sua vida. Casada por contrato com o frio bilionário Anderson Lockwood, ela passa três anos sendo humilhada e trocada pela ambiciosa Chloe... até o dia em que decide ir embora para sempre.",
    capa: "capas/a-lagrima-da-sereia.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=CBhWRv",
    episodios: [
      { titulo: "Parte 1", duracao: "52 min", video: "a-lagrima-da-sereia/ep1.mp4" },
      { titulo: "Parte 2", duracao: "52 min", video: "a-lagrima-da-sereia/ep2.mp4" }
    ]
  },
  {
    id: "a-mendiga-e-o-bilionario",
    titulo: "A Mendiga e o Bilionário",
    subtitulo: "A Médica Genial Disfarçada",
    generos: ["Romance", "Bilionário", "Vingança"],
    duracao: "1h15",
    idioma: "Dublado",
    novo: true,
    sinopse: "Todos acham que Mia é só uma mendiga de rua. Ninguém imagina que ela é uma médica genial. Quando o bilionário Edward Black cai em coma com uma doença que nenhum médico do mundo consegue explicar, só ela pode salvá-lo... mas antes vai ter que enfrentar a humilhação do ex-noivo e da ex-melhor amiga.",
    capa: "capas/a-mendiga-e-o-bilionario.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=GvbiI8",
    episodios: [
      { titulo: "Parte 1", duracao: "37 min", video: "a-mendiga-e-o-bilionario/ep1.mp4" },
      { titulo: "Parte 2", duracao: "38 min", video: "a-mendiga-e-o-bilionario/ep2.mp4" }
    ]
  },
  {
    id: "a-herdeira-magica-retorna",
    titulo: "A Herdeira Mágica Retorna",
    subtitulo: "A Filha Trocada ao Nascer",
    generos: ["Fantasia", "Família", "Magia"],
    duracao: "24 min",
    idioma: "Dublado",
    novo: true,
    sinopse: "Trocada ao nascer, Selena cresceu pobre cuidando da mãe doente — uma magia que não tem cura. Até que descobre ser a filha perdida da Casa Aurel, a família nobre de magos mais poderosa da capital. Mas lá todos preferem a filha adotiva mimada... e ninguém imagina o poder que ela esconde.",
    capa: "capas/a-herdeira-magica-retorna.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=wbi83X",
    episodios: [
      { titulo: "Episódio 1", duracao: "24 min", video: "a-herdeira-magica-retorna/ep1.mp4" }
    ]
  },
  {
    id: "troquei-de-noivo-e-virei-a-rainha-da-mafia",
    titulo: "Troquei de Noivo e Virei a Rainha da Máfia",
    subtitulo: "Renascida no Casamento",
    generos: ["Romance", "Máfia", "Vingança"],
    duracao: "1h",
    idioma: "Dublado",
    novo: true,
    sinopse: "Na vida passada, ela se casou com o homem que todos amavam, enquanto a irmã ficou com o Don mais temido da cidade — e as duas tiveram finais trágicos. Agora ela acordou um dia antes do casamento... e decidiu trocar de noivo. Determinada a se vingar, ela entra no submundo da máfia para construir seu império e conquistar o homem que todos temem.",
    capa: "capas/troquei-de-noivo-e-virei-a-rainha-da-mafia.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=19cGpi",
    episodios: [
      { titulo: "Episódio 1", duracao: "30 min", video: "troquei-de-noivo-e-virei-a-rainha-da-mafia/ep1.mp4" },
      { titulo: "Episódio 2", duracao: "30 min", video: "troquei-de-noivo-e-virei-a-rainha-da-mafia/ep2.mp4" }
    ]
  },
  {
    id: "o-bobinho-cativo-do-dragao",
    titulo: "O Bobinho Cativo do Dragão",
    subtitulo: "A Noiva do Rei das Feras",
    generos: ["Fantasia", "Romance"],
    duracao: "1h29",
    idioma: "Dublado",
    novo: true,
    sinopse: "Humilhada pela própria família por não ter magia, Sylph é obrigada a se casar no lugar da irmã com Astur, o temido Rei das Feras, envenenado e à beira da morte. Todos acham que ela vai virar viúva... mas a garota guarda um poder capaz de mudar o destino dos dois.",
    capa: "capas/o-bobinho-cativo-do-dragao.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=q8oUOw",
    episodios: [
      { titulo: "Episódio 1", duracao: "45 min", video: "o-bobinho-cativo-do-dragao/ep1.mp4" },
      { titulo: "Episódio 2", duracao: "45 min", video: "o-bobinho-cativo-do-dragao/ep2.mp4" }
    ]
  },
  {
    id: "meu-marido-fez-o-ceu-se-render",
    titulo: "Meu Marido Fez o Céu se Render",
    subtitulo: "O Rei dos Demônios",
    generos: ["Fantasia", "Romance"],
    duracao: "1h19",
    idioma: "Dublado",
    novo: false,
    sinopse: "Ele vive escondido como um simples ferreiro, mas é Diablo, o Rei de Todos os Demônios. Seis anos depois de salvar uma anja de seis asas, ela volta com uma surpresa: os gêmeos dele. Agora ela precisa de um marido — e o céu inteiro vai descobrir quem ele realmente é...",
    capa: "capas/meu-marido-fez-o-ceu-se-render.jpg",
    checkout: "https://pay.lowify.com.br/checkout.php?product_id=dcH4rW",
    episodios: [
      { titulo: "Episódio 1", duracao: "36 min", video: "meu-marido-fez-o-ceu-se-render/ep1.mp4" },
      { titulo: "Episódio 2", duracao: "43 min", video: "meu-marido-fez-o-ceu-se-render/ep2.mp4" }
    ]
  },
  {
    id: "baba-por-contrato",
    titulo: "Babá por Contrato",
    subtitulo: "Amor pelo Destino",
    generos: ["Fantasia", "Romance"],
    duracao: "1h18",
    idioma: "Dublado",
    novo: false,
    sinopse: "Humilhada e expulsa pelo próprio noivo, a herdeira da Casa Visser perde o título, o lar e tudo o que tinha numa única noite de chuva. Sem ter para onde ir, ela aceita o único trabalho que restou: ser babá do filho teimoso do temido Lorde Dragão — um homem frio que avisa logo no primeiro dia que não tem interesse em romance. Mas o destino tinha outros planos...",
    capa: "capas/baba-por-contrato.jpg",
    checkout: "https://pay.lowify.com.br/checkout?product_id=EcYWWA",
    episodios: [
      { titulo: "Episódio 1", duracao: "42 min", video: "baba-por-contrato/ep1.mp4" },
      { titulo: "Episódio 2", duracao: "36 min", video: "baba-por-contrato/ep2.mp4" }
    ]
  }
];
