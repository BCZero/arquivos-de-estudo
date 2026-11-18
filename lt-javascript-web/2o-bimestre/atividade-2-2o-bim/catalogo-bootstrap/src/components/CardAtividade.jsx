// PERSONALIZAÇÃO (nova prop): "horario" foi acrescentado às props do exemplo
function CardAtividade({ nome, categoria, data, horario, local, vagas }) {
  // Condição: vagas > 0 -> inscrições abertas; vagas === 0 -> lotada
  const temVagas = vagas > 0

  return (
    // col -> cada card ocupa uma coluna do grid definido em App.jsx
    <div className="col">
      {/* card / card-body       -> estrutura de card do Bootstrap
          h-100                  -> altura 100%: todos os cards da linha ficam iguais
          w-100                  -> largura 100% da coluna
          PERSONALIZAÇÃO (sombra): shadow-lg no lugar de shadow-sm
          PERSONALIZAÇÃO (borda): border border-2 border-secondary-subtle no lugar de border-0
          card-atividade         -> PERSONALIZAÇÃO: classe própria com hover (App.css) */}
      <div className="card h-100 w-100 shadow-lg border border-2 border-secondary-subtle card-atividade">
        {/* d-flex flex-column -> empilha o conteúdo para empurrar a badge para baixo */}
        <div className="card-body d-flex flex-column">
          {/* text-uppercase small fw-semibold text-secondary -> categoria discreta */}
          <span className="text-uppercase small fw-semibold text-secondary mb-1">
            {categoria}
          </span>

          {/* card-title -> título do card; h5 -> tamanho; fw-bold -> negrito */}
          <h2 className="card-title h5 fw-bold mb-3">{nome}</h2>

          {/* list-unstyled -> lista sem marcadores; mb-4 -> espaço antes da badge */}
          <ul className="list-unstyled mb-4">
            <li><strong>Data:</strong> {data}</li>
            <li><strong>Horário:</strong> {horario}</li>
            <li><strong>Local:</strong> {local}</li>
            <li><strong>Vagas:</strong> {vagas}</li>
          </ul>

          {/* mt-auto -> a badge fica sempre no rodapé do card, alinhando os cards */}
          <div className="mt-auto">
            {/* Condição ternária: badge verde (bg-success) ou vermelha (bg-danger) */}
            {temVagas ? (
              <span className="badge bg-success fs-6">Inscrições abertas</span>
            ) : (
              <span className="badge bg-danger fs-6">Atividade lotada</span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CardAtividade
