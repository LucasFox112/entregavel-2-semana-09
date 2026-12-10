import { useState } from 'react'
import Button from './components/Button'
import Badge from './components/Badge'
import Input from './components/Input'
import Alert from './components/Alert'
import Card from './components/Card'

function App() {
  const [nome, setNome] = useState('')
  const [mensagem, setMensagem] = useState('')

  function mostrarMensagem() {
    if (nome.trim() === '') {
      setMensagem('Digite seu nome antes de continuar.')
    } else {
      setMensagem(`Olá, ${nome}! Seu componente está funcionando.`)
    }
  }

  return (
    <main className="mx-auto max-w-4xl px-5 py-10">
      <header className="mb-8">
        <p className="mb-2 text-sm font-semibold text-blue-600">DESENVOLVIMENTO DE INTERFACES</p>
        <h1 className="text-3xl font-bold text-gray-900">Entregável 2 - Semana 09</h1>
        <p className="mt-2 text-gray-600">Design System simples usando React e Tailwind CSS.</p>
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        <Card titulo="Botões" texto="O Button muda de aparência de acordo com a propriedade variant.">
          <div className="mt-4 flex flex-wrap gap-2">
            <Button variant="primary">Principal</Button>
            <Button variant="danger">Excluir</Button>
            <Button variant="secondary">Cancelar</Button>
          </div>
        </Card>

        <Card titulo="Badges" texto="O Badge mostra pequenas etiquetas com cores diferentes.">
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge variant="success">Concluído</Badge>
            <Badge variant="warning">Pendente</Badge>
            <Badge variant="danger">Erro</Badge>
          </div>
        </Card>

        <Card titulo="Campo de texto" texto="O Input recebe um nome e atualiza o valor digitado.">
          <div className="mt-4 space-y-3">
            <Input
              label="Seu nome"
              placeholder="Digite seu nome"
              value={nome}
              onChange={(evento) => setNome(evento.target.value)}
            />
            <Button onClick={mostrarMensagem}>Enviar</Button>
            {mensagem && <p className="text-sm text-gray-700">{mensagem}</p>}
          </div>
        </Card>

        <Card titulo="Alertas" texto="O Alert recebe uma variante pela propriedade variant.">
          <div className="mt-4 space-y-2">
            <Alert variant="success">Tudo certo! A ação foi realizada.</Alert>
            <Alert variant="error">Ocorreu um erro.</Alert>
            <Alert variant="warning">Atenção: confira os dados.</Alert>
          </div>
        </Card>
      </div>

      <footer className="mt-8 border-t border-gray-300 pt-4 text-center text-sm text-gray-500">
        Entregável 2 - Semana 09 | React e Tailwind CSS
      </footer>
    </main>
  )
}

export default App
