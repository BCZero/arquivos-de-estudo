function Rodape() {
  return (
    // bg-body-tertiary   -> fundo cinza claro (cor)
    // text-secondary     -> texto cinza (cor)
    // text-center        -> centraliza o texto (alinhamento)
    // border-top border-3 border-warning -> borda superior âmbar, igual à do cabeçalho
    // PERSONALIZAÇÃO (espaçamento): py-4 e mt-5 (mais espaço que o exemplo)
    <footer className="bg-body-tertiary text-secondary text-center border-top border-3 border-warning py-4 mt-5">
      {/* mb-1 -> margem inferior pequena entre as duas linhas */}
      <p className="mb-1 fw-semibold">Semana Acadêmica SENAC 2026</p>
      {/* small -> texto menor; mb-0 -> sem margem no último parágrafo */}
      <p className="small mb-0">Catálogo desenvolvido com React e Bootstrap</p>
    </footer>
  )
}

export default Rodape
