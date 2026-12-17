import { Component, type ErrorInfo, type ReactNode } from 'react'
import { Button } from './Button'
import { StatusMessage } from './StatusMessage'

interface Props {
  children: ReactNode
}

interface State {
  error: Error | null
}

/**
 * Se uma página falhar ao ser exibida, mostra uma mensagem clara em vez de
 * deixar a tela em branco. O menu continua funcionando.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Fica no console do navegador para diagnóstico; nada é enviado para fora.
    console.error('Erro ao exibir a página:', error, info.componentStack)
  }

  render() {
    if (this.state.error) {
      return (
        <StatusMessage
          kind="error"
          title="Esta tela não pôde ser exibida"
          actions={
            <>
              <Button onClick={() => this.setState({ error: null })}>Tentar novamente</Button>
              <a className="btn btn-secondary" href="#/" onClick={() => this.setState({ error: null })}>
                Voltar ao início
              </a>
            </>
          }
        >
          <p>Seus dados não foram afetados. Detalhe técnico: {this.state.error.message}</p>
        </StatusMessage>
      )
    }
    return this.props.children
  }
}
