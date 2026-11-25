import { BufferGeometry, CanvasTexture, Float32BufferAttribute, SRGBColorSpace } from 'three';

export const strata = [
  {color:'#624737', bottom:-.81, top:-.53},
  {color:'#a17656', bottom:-.53, top:-.36},
  {color:'#7d513d', bottom:-.36, top:-.09},
  {color:'#af815e', bottom:-.09, top:.045},
  {color:'#82604b', bottom:.045, top:.29},
  {color:'#ac8a69', bottom:.29, top:.47},
  {color:'#937358', bottom:.47, top:.68},
];

const hash = (n:number) => {
  const value = Math.sin(n*23.418+12.43)*43758.5453;
  return value-Math.floor(value);
};

export function rockGeometry(index:number, detail:number) {
  const positions:number[] = [];
  const indices:number[] = [];
  const uv:number[] = [];
  const layer = strata[index];
  const center = (layer.top + layer.bottom)/2;
  const ringLevels = [-1,-.86,-.42,.19,.72,1];
  const rings = [.02,.25,.49,.73,.94];
  const wobble = (x:number,z:number,y:number) => .069*Math.sin(x*2.8 + z*3.9)
    + .038*Math.cos(x*8.4-z*6.2+y*5) + .019*Math.sin(x*21.7+z*17.2+y*10);
  function vertex(i:number, radius:number, height:number, chip:number) {
    const a = 2*Math.PI*i/detail;
    const edge = 1.43 + .19*Math.sin(a*2+.8) + .15*Math.cos(a*3-.9) + .095*Math.sin(a*7+index*.31)
      + .057*Math.cos(a*13+height*2) + (hash(i+index*137)-.5)*.11;
    const scale = (1 - index*.035) * radius;
    const x = Math.cos(a)*edge*scale + index*.032 + Math.sin(height*7)*.045;
    const z = Math.sin(a)*edge*scale*.62 - index*.034 + .09*Math.cos(a*2)*radius;
    const surface = height + wobble(x,z,height) + chip*.032*(hash(i+index*51)-.5);
    positions.push(x*1.12,surface-center-.06*x,z);
    uv.push((x+1.7)*.41,(z + surface*1.9 + 1.9)*.43);
  }
  function ring(radius:number, height:number, chip:number) {
    for (let i=0;i<detail;i++) vertex(i,radius,height,chip);
  }
  const bottom = layer.bottom+.008, top=layer.top-.008;
  for (const radius of rings) ring(radius,bottom,0);
  for (const level of ringLevels) {
    const edge = .945 + .057*Math.sin((level+1)*Math.PI/2);
    ring(edge,center+level*(top-bottom)/2,1);
  }
  for (const radius of [...rings].reverse()) ring(radius,top,0);
  const ringCount = 2*rings.length + ringLevels.length;
  for (let r=0;r<ringCount-1;r++) for (let i=0;i<detail;i++) {
    const a=r*detail+i, b=r*detail+(i+1)%detail, c=a+detail,d=b+detail;
    indices.push(a,c,b,b,c,d);
  }
  for(let i=1;i<detail-1;i++) {
    indices.push(0,i,i+1);
    const end = (ringCount-1)*detail;
    indices.push(end,end+i+1,end+i);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position',new Float32BufferAttribute(positions,3));
  geometry.setAttribute('uv',new Float32BufferAttribute(uv,2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

export function surfaceMaps(color:string, pattern:string, size:number) {
  const canvas=document.createElement('canvas');
  const bump=document.createElement('canvas');
  canvas.width=canvas.height=bump.width=bump.height=size;
  const ctx=canvas.getContext('2d')!, relief=bump.getContext('2d')!;
  const rgb=[1,3,5].map(offset=>parseInt(color.slice(offset,offset+2),16));
  const image=ctx.createImageData(size,size), heights=relief.createImageData(size,size);
  for(let y=0;y<size;y++) for(let x=0;x<size;x++) {
    const u=x/size, v=y/size;
    const speck=hash(x+y*size)-.5;
    const veining=Math.sin(u*18+v*9)*Math.cos(v*15-u*6);
    const wood=Math.sin(u*120+3*Math.sin(v*11+u*8)+2*Math.sin(v*4))* .17;
    const beds=Math.sin(v*99 + 2*Math.sin(u*8))* .085 + Math.sin(v*221+Math.cos(u*29))*.048;
    const mineral= pattern==='wood' ? wood+veining*.07 : beds+veining*.13;
    const grain=pattern==='clay' ? .21 : .32;
    const value=mineral+speck*grain;
    const i=(y*size+x)*4;
    rgb.forEach((base,k)=>{image.data[i+k]=base+(value*108)*(1-k*.12);});
    image.data[i+3]=255;
    heights.data.fill(138+value*215,i,i+3);
    heights.data[i+3]=255;
  }
  ctx.putImageData(image,0,0);
  relief.putImageData(heights,0,0);
  const map=new CanvasTexture(canvas);
  map.colorSpace=SRGBColorSpace;
  return {map,bump:new CanvasTexture(bump)};
}

export function softFloor() {
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=64;
  const ctx=canvas.getContext('2d')!;
  const shade=ctx.createRadialGradient(32,32,1,32,32,32);
  shade.addColorStop(0,'#100c08d9');
  shade.addColorStop(.55,'#100c0866');
  shade.addColorStop(1,'#100c0800');
  ctx.fillStyle=shade;
  ctx.fillRect(0,0,64,64);
  return new CanvasTexture(canvas);
}
