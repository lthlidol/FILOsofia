import type { LessonBody } from '../../../types/content'

const lesson: LessonBody = {
  intro: [
    'Niilismo vem do latim nihil, "nada". Não é uma doutrina única: a palavra é usada para posições diferentes, e confundi-las gera muitos mal-entendidos. Alguns sentidos comuns:',
    'Niilismo existencial: a vida não tem um sentido objetivo, dado pelo universo ou por uma ordem superior. Niilismo moral: não existem fatos morais objetivos — nada é certo ou errado independentemente de nós. Niilismo epistemológico: não é possível conhecimento justificado. Há ainda o uso histórico para um movimento político e cultural russo do século XIX.',
  ],
  deep: [
    {
      heading: 'De onde vem a palavra',
      paragraphs: [
        'Friedrich Heinrich Jacobi usou o termo em uma carta a Fichte, em 1799, para criticar o idealismo filosófico, que a seu ver dissolvia a realidade em nada. Na literatura, o romance Pais e filhos (1862), de Ivan Turguêniev, popularizou a palavra por meio do personagem Bazárov, um jovem que rejeita autoridades e tradições.',
      ],
    },
    {
      heading: 'Nietzsche: o niilismo como processo histórico',
      paragraphs: [
        'Para Nietzsche, o niilismo não é só uma opinião individual, mas um acontecimento da cultura europeia: os valores mais elevados — sobretudo os sustentados pela moral cristã e pela metafísica — perdem a força de orientar a vida. Em anotações de 1887, ele descreve o niilismo como a desvalorização dos valores supremos.',
        'A imagem da "morte de Deus", em A gaia ciência (§125), expressa essa perda de fundamento. Nietzsche não apresenta o niilismo como ideal a ser alcançado; ele o vê como uma crise a ser atravessada e superada, por exemplo com uma "transvaloração dos valores". Como interpretar essa superação é tema de amplo debate.',
        'Em seus escritos póstumos, Nietzsche distingue ainda um niilismo passivo (cansaço, resignação) de um niilismo ativo (que destrói valores antigos e pode abrir espaço para criar outros). A interpretação desses fragmentos, publicados após sua morte, também é discutida.',
      ],
    },
    {
      heading: 'Niilismo moral e teoria do erro',
      paragraphs: [
        'Na filosofia contemporânea, J. L. Mackie defendeu em Ética: inventando o certo e o errado (1977) que nossos juízos morais pretendem descrever fatos objetivos, mas que tais fatos não existem — logo, esses juízos seriam sistematicamente falsos. É uma forma de niilismo moral defendida com argumentos, e não uma atitude de desprezo pela moral.',
      ],
    },
    {
      heading: 'Distinções essenciais',
      paragraphs: [
        '"O universo não dá um sentido à vida" não é o mesmo que "nada importa para mim". Uma pessoa pode negar um sentido universal e, ainda assim, ter compromissos, afetos e projetos que valoriza.',
        'Negar que existam valores objetivos não implica, por lógica, agir de modo egoísta ou irresponsável. Para chegar a essa conclusão seria preciso acrescentar outras premissas — e elas podem ser contestadas.',
        'Também é um erro tratar correlação como causa: mesmo que algumas pessoas com comportamento destrutivo se declarem niilistas, isso não mostra que o niilismo produz esse comportamento.',
      ],
    },
  ],
  context: [
    'No século XIX, a secularização, o avanço das ciências naturais e as transformações sociais da industrialização abalaram explicações tradicionais sobre o lugar do ser humano no mundo. Foi nesse contexto que o niilismo se tornou tema central — na filosofia alemã, na literatura russa e, depois, em boa parte do pensamento do século XX.',
  ],
  examples: [
    'Depois de um fracasso, alguém diz "nada importa". Muitas vezes isso expressa frustração, e não uma tese filosófica sobre valores.',
    'Em uma discussão, uma pessoa afirma que "moral é só convenção". Isso pode ser relativismo, niilismo moral ou outra posição — vale perguntar o que exatamente ela quer dizer.',
    'Um personagem de série que "não acredita em nada" e age com crueldade é uma representação ficcional, não uma prova de que o niilismo leva à crueldade.',
  ],
  relations: [
    {
      lesson: 'hedonismo-epicuro',
      title: 'Hedonismo',
      text: 'O hedonismo afirma um valor (o prazer); o niilismo moral nega valores objetivos. São posições distintas, e uma não implica a outra.',
    },
    {
      lesson: 'existencialismo',
      title: 'Existencialismo e absurdo',
      text: 'Sartre e Camus aceitam que não há um sentido dado de antemão, mas não concluem que nada importa: o primeiro enfatiza liberdade e responsabilidade; o segundo, a revolta lúcida diante do absurdo.',
    },
    {
      title: 'Relativismo moral',
      text: 'O relativismo afirma que valores são verdadeiros relativamente a culturas ou indivíduos; o niilismo moral afirma que não há valores verdadeiros. São teses diferentes, embora frequentemente confundidas.',
    },
  ],
  quotes: [
    {
      text: 'Deus está morto.',
      author: 'Friedrich Nietzsche',
      source: 'A gaia ciência (1882), §125',
      note: 'A frase é dita pelo personagem do "homem louco", em uma parábola. Lê-la fora desse contexto, como simples declaração de ateísmo, empobrece seu sentido.',
    },
  ],
  questions: [
    'Dizer "a vida não tem um sentido dado pelo universo" é o mesmo que dizer "nada importa para mim"? Mostre a diferença com um exemplo do cotidiano.',
    'Uma pessoa niilista no sentido moral está logicamente obrigada a agir de modo egoísta? Que premissa adicional seria necessária, e ela é aceitável?',
    'Por que Nietzsche descreve o niilismo como um processo histórico, e não apenas como uma opinião individual? Que diferença isso faz?',
  ],
  references: [
    { author: 'Friedrich Nietzsche', title: 'A gaia ciência', detail: '1882; §125', kind: 'fonte-primaria', status: 'a-verificar' },
    { author: 'Friedrich Nietzsche', title: 'Fragmentos póstumos', detail: '1887; anotações sobre o niilismo europeu', kind: 'fonte-primaria', status: 'a-verificar' },
    { author: 'Ivan Turguêniev', title: 'Pais e filhos', detail: '1862', kind: 'fonte-primaria', status: 'a-verificar' },
    { author: 'Friedrich Heinrich Jacobi', title: 'Carta a Fichte', detail: '1799', kind: 'fonte-primaria', status: 'a-verificar' },
    { author: 'J. L. Mackie', title: 'Ethics: Inventing Right and Wrong', detail: '1977; cap. 1', kind: 'comentario', status: 'a-verificar' },
  ],
}

export default lesson
