import './App.css'
import Cabecalho from './components/Cabecalho.jsx'
import CardAtividade from './components/CardAtividade.jsx'
import Rodape from './components/Rodape.jsx'

// Array de objetos: cada atividade tem um id diferente, usado como key no map()
const atividades = [
  {
    id: 1,
    nome: 'Oficina de React para Iniciantes',
    categoria: 'Oficina',
    data: '18/11/2026',
    horario: '19h00',
    local: 'Laboratório 3',
    vagas: 12,
  },
  {
    id: 2,
    nome: 'Palestra: Carreira em Tecnologia',
    categoria: 'Palestra',
    data: '19/11/2026',
    horario: '20h00',
    local: 'Auditório',
    vagas: 0,
  },
  {
    id: 3,
    nome: 'Minicurso de Banco de Dados com MySQL',
    categoria: 'Minicurso',
    data: '20/11/2026',
    horario: '18h30',
    local: 'Laboratório 1',
    vagas: 8,
  },
  {
    id: 4,
    nome: 'Git e GitHub na Prática',
    categoria: 'Oficina',
    data: '21/11/2026',
    horario: '19h00',
    local: 'Laboratório 2',
    vagas: 15,
  },
  {
    id: 5,
    nome: 'Design de Interfaces com Figma',
    categoria: 'Minicurso',
    data: '24/11/2026',
    horario: '19h30',
    local: 'Sala 204',
    vagas: 5,
  },
  {
    id: 6,
    nome: 'Hackathon de Inovação',
    categoria: 'Competição',
    data: '25/11/2026',
    horario: '08h00',
    local: 'Espaço Maker',
    vagas: 20,
  },
]

function App() {
  return (
    // d-flex flex-column min-vh-100 -> a página ocupa toda a altura da tela
    // e o rodapé fica no fim mesmo quando há poucos cards
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Cabecalho />

      {/* container -> centraliza e limita a largura; py-5 -> espaço vertical; flex-grow-1 -> ocupa o espaço livre */}
      <main className="container py-5 flex-grow-1">
        {/* Grid responsivo:
            row-cols-1    -> 1 coluna no celular (menos de 768px)
            row-cols-md-2 -> 2 colunas no tablet (a partir de 768px)
            row-cols-lg-3 -> 3 colunas no computador (a partir de 992px)
            g-4           -> espaço entre os cards */}
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {atividades.map((atividade) => (
            <CardAtividade
              key={atividade.id}
              nome={atividade.nome}
              categoria={atividade.categoria}
              data={atividade.data}
              horario={atividade.horario}
              local={atividade.local}
              vagas={atividade.vagas}
            />
          ))}
        </div>
      </main>

      <Rodape />
    </div>
  )
}

export default App
