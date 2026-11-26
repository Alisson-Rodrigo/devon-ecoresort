import { OfficialBrand } from '../../official-brand';

export default function Content() {
  return <>
    <div><OfficialBrand/><p className="micro">Projeto acadêmico de arquitetura</p></div>
    <dl>
      <div><dt>Autoria</dt><dd>Jamille Leal Brito Rocha</dd></div>
      <div><dt>Orientação</dt><dd>Verika Michelle de Pádua Rios Magalhães</dd></div>
      <div><dt>Arquitetura e Urbanismo · 2026.2</dt><dd>Centro Universitário Santo Agostinho — UNIFSA</dd></div>
    </dl>
    <a href="#chegada" className="micro">Voltar à chegada ↑</a>
  </>;
}
