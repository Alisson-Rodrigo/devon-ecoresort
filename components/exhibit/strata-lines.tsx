export function StrataLines({className}:{className?:string}) {
  return <svg className={className} viewBox="0 0 480 160" fill="none" aria-hidden="true" focusable="false">
    {Array.from({length:7},(_,i)=><path key={i} d={`M-26 ${45+i*13} C70 ${15+i*15} 98 ${127+i*9} 190 ${104+i*11} S340 ${14+i*12} 506 ${53+i*12}`} stroke="currentColor" strokeWidth=".7" vectorEffect="non-scaling-stroke"/>)}
  </svg>;
}
