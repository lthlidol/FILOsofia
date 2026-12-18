import type { Exercise } from '../../types/content'
import { JUSTIFICATION, OBJECTION, REPLY, THESIS } from './criteria'

/**
 * Exercícios reflexivos. As situações são fictícias.
 * Rascunho escrito com auxílio de IA (2026-12-17), pendente de revisão humana.
 */
const DRAFT = { status: 'rascunho-ia', date: '2026-12-17' } as const

export const EXERCISES: Exercise[] = [
  {
    id: 'prazer-e-responsabilidade',
    title: 'Prazer imediato e responsabilidade',
    kind: 'analise-comportamento',
    level: 'introdutorio',
    lessons: ['hedonismo-epicuro', 'niilismo', 'existencialismo'],
    concepts: ['hedonismo', 'niilismo', 'ataraxia', 'ma-fe'],
    scenario: [
      'Lucas, 24 anos, divide um apartamento com dois amigos. Nos últimos meses, faltou a vários dias do estágio para viajar e sair à noite, e deixou de pagar sua parte das contas da casa. Quando os amigos cobram, ele responde: "A vida é curta e, no fundo, nada faz sentido. Então eu vou aproveitar enquanto posso."',
    ],
    prompts: [
      {
        id: 'hedonismo',
        label: 'O comportamento de Lucas é necessariamente hedonista?',
        hint: 'Em que sentido: hedonismo psicológico, ético, epicurista? Epicuro aprovaria essas escolhas? Por quê?',
        minWords: 30,
      },
      {
        id: 'niilismo',
        label: 'A frase "nada faz sentido" indica niilismo? Há relação necessária entre buscar prazer e ser niilista?',
        hint: 'Diferencie ausência de sentido universal de ausência de valores. Alguém pode negar um sentido universal e ainda assim valorizar seus compromissos?',
        minWords: 30,
      },
      {
        id: 'consequencias',
        label: 'Quais consequências individuais e sociais podem decorrer da situação?',
        hint: 'Para Lucas, para os amigos, para o estágio. Separe o que é descrição do que é avaliação moral.',
        minWords: 25,
      },
      THESIS('Sua avaliação geral'),
      OBJECTION,
      REPLY,
    ],
    perspectives: [
      {
        title: 'Uma leitura epicurista',
        text: 'Epicuro provavelmente criticaria Lucas não por buscar prazer, mas por buscá-lo mal: dívidas, conflitos com amigos e risco de perder o estágio são fontes de perturbação futura. Desejos ilimitados por festas e viagens tenderiam a ser "vãos". Para Epicuro, não se vive com prazer sem prudência e justiça.',
      },
      {
        title: 'Uma leitura a partir do niilismo',
        text: 'Mesmo que Lucas negasse qualquer sentido universal, isso não implicaria, por lógica, que deixar de pagar as contas seja aceitável. Seria preciso uma premissa adicional — por exemplo, "se nada tem sentido universal, meus compromissos não importam" — e essa premissa pode ser contestada.',
      },
      {
        title: 'Uma leitura existencialista',
        text: 'Sartre poderia perguntar se "nada faz sentido" não está funcionando como desculpa — uma forma de má-fé — para não assumir a responsabilidade pelas próprias escolhas. A ausência de sentido dado, para ele, aumenta a responsabilidade em vez de eliminá-la.',
      },
      {
        title: 'Cuidado com o julgamento apressado',
        text: 'A situação descreve um período da vida de Lucas. Antes de concluir algo sobre seu caráter, valeria perguntar o que está acontecendo com ele — e diferenciar a avaliação das ações da avaliação da pessoa.',
      },
    ],
    pitfalls: [
      'Presumir que hedonismo conduz ao niilismo. São posições diferentes: o hedonismo afirma um valor.',
      'Presumir que toda pessoa niilista age de maneira irresponsável. Isso trata uma correlação imaginada como causa.',
      'Confundir "o universo não dá sentido à vida" com "nada importa para mim".',
      'Julgar a pessoa inteira com base em um comportamento descrito em poucas linhas.',
    ],
    review: DRAFT,
  },
  {
    id: 'o-que-depende-de-mim',
    title: 'O que depende de mim?',
    kind: 'confronto-correntes',
    level: 'introdutorio',
    lessons: ['estoicismo', 'existencialismo'],
    concepts: ['dicotomia-do-controle', 'absurdo', 'virtude'],
    scenario: [
      'Ana estudou por dois anos para um concurso. Ficou de fora por um ponto e acredita que uma questão foi corrigida de forma errada. O prazo para recorrer termina amanhã, e o recurso custa tempo e energia, sem garantia de sucesso. Uma amiga diz: "Aceita, isso não depende de você." Outra diz: "Se você não lutar, ninguém vai lutar por você."',
    ],
    prompts: [
      {
        id: 'classificacao',
        label: 'Segundo a distinção estoica, o que nessa situação depende de Ana e o que não depende?',
        hint: 'Considere o resultado do recurso, a decisão de recorrer, o modo como ela interpreta o fracasso.',
        minWords: 25,
      },
      {
        id: 'confronto',
        label: 'Como um estoico e como Camus avaliariam a atitude de Ana? Onde as duas leituras se aproximam e onde se afastam?',
        hint: 'O estoico confia numa ordem racional do mundo; Camus parte do absurdo e da revolta lúcida.',
        minWords: 40,
      },
      THESIS('O que você aconselharia a Ana, e por quê?'),
      JUSTIFICATION,
      OBJECTION,
      REPLY,
    ],
    perspectives: [
      {
        title: 'Uma leitura estoica',
        text: 'O resultado do recurso não depende de Ana; a decisão de recorrer e o modo de agir, sim. Um estoico não aconselharia necessariamente a desistir: recorrer de forma justa pode ser o que a virtude pede. O que ele recomendaria é não fazer da aprovação a condição da própria tranquilidade.',
      },
      {
        title: 'Uma leitura a partir de Camus',
        text: 'Camus não falaria em ordem racional que garanta sentido ao fracasso. Poderia ver no recurso uma forma de revolta lúcida: agir sabendo que o mundo não promete justiça, sem desespero e sem ilusão.',
      },
      {
        title: 'Uma leitura prática',
        text: 'As duas amigas talvez não estejam em contradição total: é possível agir (recorrer) e, ao mesmo tempo, aceitar que o resultado não está sob controle.',
      },
    ],
    pitfalls: [
      'Ler "aceitar o que não depende de nós" como "não fazer nada". Os estoicos defendiam agir bem.',
      'Tratar o estoicismo como técnica de controle emocional, esquecendo a centralidade da virtude e da justiça.',
      'Atribuir a Camus uma confiança numa ordem do mundo que ele justamente recusa.',
    ],
    review: DRAFT,
  },
  {
    id: 'verba-da-saude',
    title: 'A verba da saúde',
    kind: 'dilema-moral',
    level: 'intermediario',
    lessons: ['utilitarismo'],
    concepts: ['utilitarismo', 'consequencialismo'],
    scenario: [
      'Situação hipotética: uma cidade tem verba para apenas uma de duas ações neste ano.',
      '(A) Custear um tratamento caro que provavelmente salvará a vida de uma criança com uma doença rara.',
      '(B) Ampliar um programa de prevenção que, segundo estimativas, evitará cerca de vinte internações graves de adultos, algumas das quais poderiam levar à morte.',
    ],
    prompts: [
      {
        id: 'calculo',
        label: 'Como um utilitarista analisaria a escolha?',
        hint: 'Que consequências entram no cálculo? Que incertezas existem nas estimativas? Faria diferença ser utilitarista de atos ou de regras?',
        minWords: 35,
      },
      {
        id: 'alem',
        label: 'Há considerações que o cálculo de consequências deixa de fora?',
        hint: 'Pense em direitos, justiça, a diferença entre uma vítima identificada e vítimas estatísticas, e o dever de quem já está doente.',
        minWords: 30,
      },
      THESIS('Qual ação a cidade deveria escolher?'),
      JUSTIFICATION,
      OBJECTION,
      REPLY,
    ],
    perspectives: [
      {
        title: 'Uma leitura utilitarista',
        text: 'Se as estimativas forem confiáveis, evitar várias internações graves tende a produzir mais bem-estar total do que salvar uma vida, embora o cálculo dependa de quantas mortes seriam evitadas e de quão certas são as previsões. Um utilitarista de regras perguntaria também que regra de alocação produz melhores resultados no longo prazo.',
      },
      {
        title: 'Uma objeção a partir dos direitos',
        text: 'Críticos do utilitarismo diriam que a criança doente tem uma reivindicação urgente e identificável, e que deixar alguém morrer quando se poderia salvá-lo não é moralmente equivalente a não prevenir riscos futuros e difusos.',
      },
      {
        title: 'Uma pergunta de fundo',
        text: 'Comparar vidas com números incomoda, mas decisões públicas de saúde precisam de algum critério. A questão filosófica é qual critério é justo e quem deve decidir.',
      },
    ],
    pitfalls: [
      'Tratar estimativas como certezas. As consequências previstas sempre têm algum grau de incerteza.',
      'Achar que o utilitarismo só conta números: ele exige imparcialidade e atenção à intensidade do sofrimento.',
      'Achar que quem rejeita o utilitarismo ignora consequências: muitas teorias as consideram, mas não apenas elas.',
    ],
    review: DRAFT,
  },
  {
    id: 'premissas-escondidas',
    title: 'Premissas escondidas',
    kind: 'construcao-argumentativa',
    level: 'introdutorio',
    lessons: ['socrates-metodo'],
    concepts: ['argumento', 'premissa', 'elenchos'],
    scenario: [
      'Em uma conversa, alguém afirma: "Todo mundo que eu conheço que fez faculdade de filosofia está desempregado. Portanto, estudar filosofia deixa as pessoas desempregadas, e ninguém deveria estudar isso."',
    ],
    prompts: [
      {
        id: 'estrutura',
        label: 'Reconstrua o argumento em premissas e conclusão.',
        hint: 'Escreva como uma lista: P1, P2... e Conclusão. Inclua as premissas que não foram ditas, mas são necessárias.',
        minWords: 25,
      },
      {
        id: 'problemas',
        label: 'Quais são os pontos fracos do argumento?',
        hint: 'Pense em amostra (quem a pessoa conhece), em correlação e causa, e no salto de "está desempregado" para "ninguém deveria estudar".',
        minWords: 35,
      },
      {
        id: 'perguntas',
        label: 'Que perguntas, à maneira de Sócrates, você faria a essa pessoa?',
        hint: 'Perguntas que levem a pessoa a examinar a própria tese, sem apenas dizer que ela está errada.',
        minWords: 20,
      },
      THESIS('Sua conclusão sobre o argumento'),
      OBJECTION,
      REPLY,
    ],
    perspectives: [
      {
        title: 'Uma reconstrução possível',
        text: 'P1: Todas as pessoas formadas em filosofia que conheço estão desempregadas. P2 (implícita): as pessoas que conheço representam bem todos os formados em filosofia. P3 (implícita): se duas coisas aparecem juntas, uma causa a outra. P4 (implícita): só vale a pena estudar o que leva a emprego. Conclusão: ninguém deveria estudar filosofia.',
      },
      {
        title: 'Onde o argumento falha',
        text: 'P2 é uma generalização a partir de uma amostra pequena e não aleatória. P3 confunde correlação com causa. P4 é uma tese sobre o valor do estudo que precisaria ser defendida — e é justamente uma questão filosófica.',
      },
      {
        title: 'Uma pergunta socrática',
        text: '"O que você entende por \'valer a pena estudar\'? Isso vale também para quem estuda algo por interesse, sem pensar em emprego?" — perguntas assim examinam a premissa P4 sem impor uma resposta.',
      },
    ],
    pitfalls: [
      'Rejeitar a conclusão sem mostrar onde o argumento falha. Uma conclusão pode até ser verdadeira e o argumento ser ruim.',
      'Confundir "o argumento é fraco" com "a pessoa é desonesta". Avalie o raciocínio, não a pessoa.',
    ],
    review: DRAFT,
  },
  {
    id: 'sou-assim-mesmo',
    title: '"Eu sou assim mesmo"',
    kind: 'interpretacao-cotidiana',
    level: 'introdutorio',
    lessons: ['existencialismo'],
    concepts: ['ma-fe', 'existencialismo'],
    scenario: [
      'Em uma reunião de trabalho, Carla responde de forma ríspida a um colega e o constrange diante de todos. Mais tarde, quando conversam, ela diz: "Desculpa, mas eu sou assim mesmo, sempre tive pavio curto. Não adianta querer que eu mude."',
    ],
    prompts: [
      {
        id: 'interpretacao',
        label: 'A fala de Carla é um caso de má-fé no sentido de Sartre?',
        hint: 'Ela trata a si mesma como alguém com natureza fixa? O que mudaria se ela dissesse "tenho dificuldade com isso e estou tentando melhorar"?',
        minWords: 35,
      },
      {
        id: 'limites',
        label: 'Quais são os limites dessa leitura?',
        hint: 'Temperamento, saúde mental, história de vida e contexto social limitam a liberdade? Beauvoir falaria em liberdade situada.',
        minWords: 30,
      },
      THESIS(),
      JUSTIFICATION,
      OBJECTION,
      REPLY,
    ],
    perspectives: [
      {
        title: 'Uma leitura sartriana',
        text: 'Ao dizer "eu sou assim mesmo", Carla parece tratar seu comportamento como se fosse uma propriedade fixa, como a cor de um objeto — o que Sartre chamaria de má-fé. Para ele, somos responsáveis pelo que fazemos do nosso temperamento.',
      },
      {
        title: 'Uma objeção relevante',
        text: 'Críticos lembram que traços de temperamento e condições de saúde existem e não mudam por decisão. Uma leitura mais equilibrada, próxima de Beauvoir, falaria em liberdade situada: limites reais existem, mas não eliminam toda margem de escolha.',
      },
    ],
    pitfalls: [
      'Usar o conceito de má-fé para culpar alguém por dificuldades reais de saúde.',
      'Confundir a má-fé de Sartre com o sentido jurídico de má-fé (intenção de enganar outra pessoa).',
    ],
    review: DRAFT,
  },
  {
    id: 'se-nao-ha-valores',
    title: '"Se não há valores objetivos, ninguém pode criticar nada"',
    kind: 'premissas-consequencias',
    level: 'intermediario',
    lessons: ['niilismo'],
    concepts: ['niilismo', 'relativismo-moral', 'premissa'],
    scenario: [
      'Em uma discussão sobre uma notícia de corrupção, um amigo diz: "Moral é só invenção humana; não existem valores objetivos. Então ninguém tem o direito de criticar ninguém, nem os políticos."',
    ],
    prompts: [
      {
        id: 'posicao',
        label: 'Que posição o amigo defende: niilismo moral, relativismo moral ou outra?',
        hint: 'Consulte as definições no dicionário. Ele nega que haja valores verdadeiros ou diz que valores são relativos?',
        minWords: 25,
      },
      {
        id: 'premissas',
        label: 'A conclusão ("ninguém pode criticar ninguém") decorre da premissa? Que premissas adicionais seriam necessárias?',
        hint: 'Se não há valores objetivos, a própria frase "ninguém tem o direito de criticar" é um juízo de valor objetivo?',
        minWords: 35,
      },
      {
        id: 'consequencias',
        label: 'Que consequências práticas teria adotar a conclusão do amigo?',
        hint: 'Pense em debates públicos, leis e na vida em comum.',
        minWords: 20,
      },
      THESIS(),
      OBJECTION,
      REPLY,
    ],
    perspectives: [
      {
        title: 'Uma possível tensão interna',
        text: 'Afirmar que "ninguém tem o direito de criticar" parece ser, em si, uma norma moral com pretensão de valer para todos — justamente o tipo de valor que o amigo diz não existir. Isso não refuta automaticamente o niilismo moral, mas mostra que a conclusão não decorre dele sem mais premissas.',
      },
      {
        title: 'O que um niilista moral cuidadoso poderia dizer',
        text: 'Um defensor da teoria do erro, como Mackie, poderia aceitar que não há valores objetivos e, mesmo assim, defender que continuemos a criticar a corrupção com base em interesses e acordos compartilhados.',
      },
    ],
    pitfalls: [
      'Confundir niilismo moral com relativismo moral.',
      'Supor que negar valores objetivos obriga, logicamente, a aceitar qualquer comportamento.',
    ],
    review: DRAFT,
  },
]

export function getExercise(id: string): Exercise | undefined {
  return EXERCISES.find((e) => e.id === id)
}

export function exercisesForLesson(lessonId: string): Exercise[] {
  return EXERCISES.filter((e) => e.lessons.includes(lessonId))
}
