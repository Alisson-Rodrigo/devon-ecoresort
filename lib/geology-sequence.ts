const clamp = (value:number)=>Math.max(0,Math.min(1,value));
const ease = (value:number)=>value*value*(3-2*value);

export function geologySequence(value:number) {
  const progress=clamp(value);
  const interval=(start:number,end:number)=>ease(clamp((progress-start)/(end-start)));
  const approach=interval(.08,.32);
  const spread=interval(.38,.59)*(1-interval(.71,.85));
  const orbit=interval(.29,.74);
  const landscape=interval(.86,1);
  const number=interval(.18,.36)*(1-landscape);
  const phase=progress>=.86?'Paisagem':progress>=.71?'Reunião':progress>=.58?'Exploração':progress>=.38?'Separação':progress>=.23?'Tempo profundo':progress>=.08?'Aproximação':'Descoberta';
  return {progress,approach,spread,orbit,landscape,number,phase};
}
