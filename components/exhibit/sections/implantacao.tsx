import { ExhibitHeading } from '../exhibit-heading';
import type { ArchitecturalModel } from '../../../lib/architectural-model';
import { ArchitectureViewer } from '../../architecture/viewer';
import { Masterplan } from '../interactive';
import { ImplantationSequence } from '../architecture-atlas';
import { ArchitectureConsultation } from '../architectural-journey';

export default function Content({ architecturalModel }: { architecturalModel?: ArchitecturalModel | null }) {
  return <>
    <ExhibitHeading index={4} heading="Uma leitura por setores." intro="Da guarita junto à via local aos chalés distribuídos nos caminhos internos, a proposta concilia percursos de pedestres, hóspedes, serviço e carrinhos de golfe. Explore a implantação e selecione os setores sobre o desenho oficial."/>
    <ArchitectureConsultation hasModel={Boolean(architecturalModel)}/>
      <Masterplan />
      <ImplantationSequence />
      {architecturalModel && <div id="maquete"><ArchitectureViewer model={architecturalModel}/></div>}
  </>;
}
