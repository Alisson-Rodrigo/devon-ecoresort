export function AcademicCredits() {
  return (
    <footer id="creditos" className="credits" tabIndex={-1}>
      <div className="credits-intro">
        <p className="micro">Projeto acadêmico de arquitetura</p>
        <h2>Preservar. Hospedar.<br /><em>Valorizar.</em></h2>
        <p>O Devon Ecoresort articula hospedagem, lazer e cuidado com o terreno em uma proposta acadêmica situada na paisagem da Capadócia Nordestina.</p>
        <p>380 milhões de anos em paisagem.</p>
        <p>São José do Piauí, Brasil<br />Próximo à Capadócia Nordestina</p>
      </div>
      <dl className="credits-list">
        <div><dt>Autoria</dt><dd>Jamille Leal Brito Rocha</dd></div>
        <div><dt>Orientação</dt><dd>Verika Michelle de Pádua Rios Magalhães</dd></div>
        <div><dt>Arquitetura e Urbanismo · 2026.2</dt><dd>Centro Universitário Santo Agostinho — UNIFSA</dd></div>
      </dl>
      <a className="back-to-start micro" href="#chegada">Voltar à chegada <span aria-hidden="true">↑</span></a>
    </footer>
  );
}
