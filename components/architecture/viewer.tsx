'use client';

import dynamic from 'next/dynamic';
import { Component, useState, type ReactNode } from 'react';
import type { ArchitecturalModel } from '../../lib/architectural-model';

const Canvas = dynamic(()=>import('./viewer-canvas'),{ssr:false,loading:()=><p role="status" className="architecture-status">Preparando visualizador 3D…</p>});

class ViewerBoundary extends Component<{children:ReactNode;fallback:ReactNode},{failed:boolean}> {
  state={failed:false};
  static getDerivedStateFromError(){return {failed:true};}
  render(){return this.state.failed?this.props.fallback:this.props.children;}
}

export function ArchitectureViewer({model}:{model:ArchitecturalModel}) {
  const [open,setOpen]=useState(false);
  const [capable,setCapable]=useState(true);
  function show(){
    const gl=document.createElement('canvas').getContext('webgl2');
    setCapable(Boolean(gl));
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    setOpen(true);
  }
  const fallback=<p role="status" className="architecture-status">O visualizador está indisponível neste navegador. <a href="#implantacao">Explorar a prancha interativa</a>.</p>;
  return <section className="architecture-viewer" aria-label="Modelo arquitetônico oficial">
    <div className="exhibit-tools">
      {open?<button onClick={()=>setOpen(false)}>Fechar visualizador 3D</button>:<button onClick={show}>Abrir modelo arquitetônico 3D ↗</button>}
    </div>
    {open && (capable?<ViewerBoundary fallback={fallback}><Canvas model={model}/></ViewerBoundary>:fallback)}
  </section>;
}
