import { AiError } from './ollama'

export interface Diagnosis {
  title: string
  steps: string[]
}

/** Transforma um erro em explicação e passos práticos para reconectar. */
export function diagnose(error: unknown, baseUrl: string, model?: string): Diagnosis {
  const origin = typeof location !== 'undefined' ? location.origin : ''
  if (error instanceof AiError) {
    switch (error.kind) {
      case 'unreachable':
        return {
          title: `Não foi possível alcançar o Ollama em ${baseUrl}`,
          steps: [
            'Confira se o Ollama está instalado e aberto no computador (no Windows e no macOS, o ícone fica perto do relógio; no Linux, rode "ollama serve" no terminal).',
            'Confira o endereço em Configurações. No próprio notebook, o normal é http://localhost:11434.',
            'No celular, "localhost" é o próprio celular, não o notebook: a conexão pela rede será configurada na Etapa 7.',
            `Se o app não estiver aberto em localhost (endereço atual: ${origin || 'desconhecido'}), o Ollama pode estar bloqueando esta origem. Veja "OLLAMA_ORIGINS" em docs/ia-local.md.`,
          ],
        }
      case 'timeout':
        return {
          title: 'O Ollama demorou demais',
          steps: [
            error.message,
            'Na primeira pergunta o modelo é carregado na memória, o que pode levar mais de um minuto em computadores sem placa de vídeo.',
            'Se acontecer sempre, experimente um modelo menor.',
          ],
        }
      case 'model-missing':
        return {
          title: model ? `O modelo "${model}" não está instalado` : 'Nenhum modelo escolhido',
          steps: [
            'Em Configurações, clique em "Testar conexão" e escolha um dos modelos instalados.',
            'Para instalar um modelo, use no terminal do computador: ollama pull NOME-DO-MODELO (veja docs/ia-local.md).',
          ],
        }
      case 'invalid-response':
        return { title: 'Resposta inesperada', steps: [error.message, 'Confira se o endereço aponta para o Ollama (porta 11434, por padrão).'] }
      case 'aborted':
        return { title: 'Interrompido', steps: [] }
      case 'http':
        return { title: 'O Ollama informou um erro', steps: [error.message] }
    }
  }
  return { title: 'Erro inesperado', steps: [error instanceof Error ? error.message : String(error)] }
}
