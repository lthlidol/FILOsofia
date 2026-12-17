import type { LessonBody } from '../../../types/content'

const lesson: LessonBody = {
  intro: [
    'Sócrates não deixou nada escrito. Conhecemos suas ideias principalmente pelos diálogos de Platão e, em menor medida, por Xenofonte e pela comédia As nuvens, de Aristófanes. Como esses retratos nem sempre coincidem, separar o Sócrates histórico do personagem dos diálogos é um problema reconhecido pelos estudiosos, chamado de "problema socrático".',
    'O que mais marcou sua figura foi um modo de conversar. Em vez de ensinar doutrinas prontas, ele fazia perguntas. Pedia ao interlocutor que definisse algo — coragem, piedade, justiça — e, com novas perguntas, mostrava que a definição levava a consequências que o próprio interlocutor rejeitava.',
  ],
  deep: [
    {
      heading: 'O exame por perguntas (élenchos)',
      paragraphs: [
        'Nos diálogos considerados mais antigos de Platão, o exame costuma seguir um roteiro: (1) o interlocutor afirma uma tese; (2) Sócrates obtém sua concordância com outras afirmações; (3) mostra que essas afirmações, juntas, contradizem a tese inicial; (4) conclui que a tese, tal como foi formulada, não se sustenta.',
        'Um ponto delicado: mostrar que alguém tem crenças incompatíveis não indica, sozinho, qual delas é falsa. Há debate entre intérpretes sobre o que o élenchos consegue provar — se apenas a inconsistência do interlocutor ou também a falsidade de uma tese.',
      ],
    },
    {
      heading: 'Aporia: terminar sem resposta',
      paragraphs: [
        'Vários diálogos, como o Eutífron (sobre a piedade) e o Laques (sobre a coragem), terminam sem uma definição aceita. Esse impasse se chama aporia. Ele não é necessariamente um fracasso: quem passa por ele descobre que não sabia o que pensava saber, o que pode motivar uma investigação mais cuidadosa.',
      ],
    },
    {
      heading: 'Saber que não se sabe',
      paragraphs: [
        'Na Apologia, Platão narra que o oráculo de Delfos teria dito que ninguém era mais sábio que Sócrates. Sócrates interpreta a resposta assim: ele seria mais sábio apenas porque não julga saber o que não sabe, enquanto outros julgam.',
        'A frase popular "só sei que nada sei" é uma simplificação posterior dessa ideia, não uma citação literal da Apologia. A posição do texto é mais modesta e mais precisa: reconhecer os limites do próprio saber sobre as questões mais importantes.',
      ],
    },
    {
      heading: 'A imagem da parteira (maiêutica)',
      paragraphs: [
        'No Teeteto, Sócrates compara seu trabalho ao de uma parteira: ele não "daria à luz" ideias próprias, mas ajudaria os outros a dar à luz as suas e a examinar se são viáveis. É dessa imagem que vem o termo maiêutica, hoje usado de forma ampla para métodos de ensino por perguntas.',
      ],
    },
  ],
  context: [
    'Sócrates viveu em Atenas no século V a.C., período de democracia direta (restrita aos cidadãos homens livres) e de intenso debate público. Os sofistas ensinavam retórica e outras artes mediante pagamento; nos diálogos de Platão, Sócrates aparece em contraste com eles, embora esse retrato seja o de um adversário e os sofistas fossem um grupo diverso.',
    'Atenas passou pela Guerra do Peloponeso (431–404 a.C.) e por crises políticas. Em 399 a.C., Sócrates foi acusado de impiedade e de corromper a juventude, julgado e condenado à morte, cumprida com cicuta.',
  ],
  examples: [
    'Um grupo de amigos discute o que é "ser leal". Alguém diz que lealdade é "nunca contrariar um amigo". Outra pessoa pergunta: e se o amigo estiver prestes a dirigir alcoolizado? A definição precisa ser revista.',
    'No trabalho, uma equipe define "sucesso" como "bater a meta do mês". Ao examinar casos — uma meta batida com clientes enganados, por exemplo —, percebe que a definição deixa de fora coisas que todos consideram importantes.',
    'Ao ler uma opinião nas redes sociais, perguntar "o que exatamente você quer dizer com isso?" e "isso vale também para tal caso?" é um uso cotidiano do espírito socrático.',
  ],
  relations: [
    {
      title: 'Sofistas',
      text: 'Nos diálogos, a retórica sofista busca persuadir; o exame socrático busca testar se uma crença se sustenta. É preciso lembrar que conhecemos muitos sofistas sobretudo pelo olhar de Platão.',
    },
    {
      title: 'Platão',
      text: 'Teorias como a das Formas costumam ser atribuídas a Platão, e não ao Sócrates histórico. Onde termina um e começa o outro é justamente o "problema socrático".',
    },
    {
      lesson: 'estoicismo',
      title: 'Estoicismo',
      text: 'Os estoicos viam em Sócrates um modelo de vida virtuosa e de coerência entre pensamento e ação.',
    },
  ],
  quotes: [],
  questions: [
    'Escolha um conceito que você usa com frequência (por exemplo, "justo" ou "sucesso"). Defina-o em uma frase e procure um caso que contradiga sua definição. O que isso revela sobre o conceito?',
    'Reconhecer a própria ignorância é sempre uma vantagem? Há situações em que agir sem certeza é necessário? Justifique sua posição e considere uma objeção.',
    'Mostrar que alguém se contradiz prova que essa pessoa está errada sobre o assunto? Explique a diferença entre inconsistência e falsidade.',
  ],
  references: [
    { author: 'Platão', title: 'Apologia de Sócrates', detail: 'sobretudo o episódio do oráculo de Delfos', kind: 'fonte-primaria', status: 'a-verificar' },
    { author: 'Platão', title: 'Eutífron', detail: 'exemplo de diálogo que termina em aporia', kind: 'fonte-primaria', status: 'a-verificar' },
    { author: 'Platão', title: 'Teeteto', detail: 'a comparação com a parteira (c. 149a–151d)', kind: 'fonte-primaria', status: 'a-verificar' },
    { author: 'Platão', title: 'Mênon', detail: 'o exame do jovem escravo (c. 82b–85b)', kind: 'fonte-primaria', status: 'a-verificar' },
    { author: 'Gregory Vlastos', title: 'The Socratic Elenchus', detail: 'Oxford Studies in Ancient Philosophy, v. 1, 1983', kind: 'comentario', status: 'a-verificar' },
  ],
}

export default lesson
