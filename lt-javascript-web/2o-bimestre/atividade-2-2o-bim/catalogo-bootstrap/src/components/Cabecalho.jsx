function Cabecalho() {
  return (
    // PERSONALIZAÇÃO (cor): bg-dark no lugar do bg-primary do exemplo
    // text-white   -> texto branco sobre o fundo escuro
    // text-center  -> centraliza o conteúdo (alinhamento)
    // py-5         -> PERSONALIZAÇÃO (espaçamento): padding vertical maior (3rem)
    // px-3         -> padding lateral para o texto não encostar na borda do celular
    // border-bottom border-4 border-warning -> faixa âmbar de destaque embaixo
    <header className="bg-dark text-white text-center py-5 px-3 border-bottom border-4 border-warning">
      {/* text-uppercase + small + fw-semibold -> rótulo pequeno em caixa alta */}
      {/* text-warning -> cor âmbar; mb-2 -> margem inferior pequena */}
      <p className="text-uppercase small fw-semibold text-warning mb-2">
        Semana Acadêmica SENAC 2026
      </p>

      {/* display-5 -> título grande; fw-bold -> negrito; mb-3 -> margem inferior */}
      <h1 className="display-5 fw-bold mb-3">Catálogo de Atividades</h1>

      {/* lead -> parágrafo de destaque; text-white-50 -> branco a 50%; mb-0 -> sem margem */}
      <p className="lead text-white-50 mb-0">
        Oficinas, palestras e minicursos abertos para toda a comunidade
      </p>
    </header>
  )
}

export default Cabecalho
