import {
  BufferGeometry, CanvasTexture, Color, ExtrudeGeometry, Float32BufferAttribute, MathUtils, Path,
  PlaneGeometry, Shape,
} from 'three';

export const strata = [
  { color: '#9b8272', bottom: -.79, top: -.51 },
  { color: '#baa28d', bottom: -.51, top: -.36 },
  { color: '#a28976', bottom: -.36, top: -.16 },
  { color: '#b79a81', bottom: -.16, top: -.065 },
  { color: '#9d8272', bottom: -.065, top: .17 },
  { color: '#b8a28d', bottom: .17, top: .32 },
  { color: '#b49d89', bottom: .32, top: .60 },
];

const tau = Math.PI * 2;

export function rockGeometry(index: number, detail: number) {
  const layer = strata[index];
  const center = (layer.bottom + layer.top) / 2;
  const positions: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];
  const tone = new Color(layer.color);
  const thickness = layer.top - layer.bottom;
  const levels = [0, .08, .20, .39, .57, .76, .91, 1];
  const insetRadii = [.001, .15, .30, .46, .62, .76, .87];

  function ring(radius: number, level: number) {
    const elevation = layer.bottom + .006 + level * (thickness - .012);
    const rim = radius >= .87
      ? .025 * Math.sin(level * 17 + index * .9) * Math.sin(Math.PI * level)
      : 0;
    for (let i = 0; i < detail; i++) {
      const angle = tau * i / detail;
      const u = Math.cos(angle), v = Math.sin(angle);
      const mass = 1 + .115 * Math.sin(3 * angle + .55) + .072 * Math.cos(5 * angle - 1.2)
        + .042 * Math.sin(8 * angle + elevation * 4) + .026 * Math.cos(14 * angle + index * .45);
      const chips = .024 * Math.sin(angle * 22 + level * 3 + index)
        + .011 * Math.cos(angle * 39 - level * 3.2);
      const taper = 1 - (elevation + .79) * .16 + .027 * Math.sin(elevation * 18);
      const extent = radius * ((mass + chips) * taper + rim);
      const x = Math.sign(u) * Math.abs(u) ** .76 * extent * 1.54 + .12 * elevation;
      const z = Math.sign(v) * Math.abs(v) ** .82 * extent * .98 - .12 * elevation;
      const bedding = .095 * Math.cos(x * 2.8 + z * 1.8) + .045 * Math.sin(z * 6.2 - x * 3.6)
        + .020 * Math.sin(x * 13 - z * 8.3) + .012 * Math.sin(x * 26 + z * 18)
        - .09 * x + .04 * z;
      const fracture = .019 * Math.sin(angle * 11 + level * 9 + index) * Math.sin(Math.PI * level) * radius;
      positions.push(x, elevation + bedding + fracture - center, z);
      const shade = .88 + .13 * level + .07 * Math.cos(x * 3.1 + z * 2.8 + elevation * 3);
      colors.push(tone.r * shade, tone.g * shade, tone.b * shade);
    }
  }

  insetRadii.forEach(radius => ring(radius, 0));
  for (const level of levels) {
    const chamfer = level === 0 || level === 1 ? .944 : 1;
    ring(chamfer, level);
  }
  [...insetRadii].reverse().forEach(radius => ring(radius, 1));

  const ringCount = levels.length + 2 * insetRadii.length;
  for (let r = 0; r < ringCount - 1; r++) {
    for (let i = 0; i < detail; i++) {
      const a = r * detail + i;
      const b = r * detail + (i + 1) % detail;
      indices.push(a, a + detail, b, b, a + detail, b + detail);
    }
  }
  for (let i = 1; i < detail - 1; i++) {
    const top = (ringCount - 1) * detail;
    indices.push(0, i, i + 1, top, top + i + 1, top + i);
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function photographPixels(photo: CanvasImageSource, width: number, height: number) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  ctx.drawImage(photo, 0, 0, width, height);
  return { canvas, ctx, pixels: ctx.getImageData(0, 0, width, height) };
}

export function photoRelief(photo: HTMLImageElement, low: boolean) {
  const width = low ? 192 : 320;
  const height = Math.round(width * photo.height / photo.width);
  const { canvas, ctx, pixels } = photographPixels(photo, width, height);
  const { data } = pixels;
  for (let offset = 0; offset < data.length; offset += 4) {
    const light = MathUtils.clamp(.26 + .86 * (data[offset] * .2126 + data[offset + 1] * .7152
      + data[offset + 2] * .0722) / 255, 0, 1);
    data.fill(light * 255, offset, offset + 3);
  }
  ctx.putImageData(pixels, 0, 0);

  function heightAt(u: number, v: number) {
    const x = Math.round(u * (width - 1));
    const y = Math.round((1 - v) * (height - 1));
    return data[(y * width + x) * 4] / 255;
  }
  return { bump: new CanvasTexture(canvas), heightAt };
}

export function tileFace(width: number, depth: number, detail: number, relief: ReturnType<typeof photoRelief>, amplitude: number) {
  const geometry = new PlaneGeometry(width, depth, detail, Math.round(detail * depth / width));
  geometry.rotateX(-Math.PI / 2);
  const coordinates = geometry.getAttribute('position');
  const uv = geometry.getAttribute('uv');
  for (let i = 0; i < coordinates.count; i++) {
    const u = uv.getX(i), v = uv.getY(i);
    const rim = MathUtils.smoothstep(Math.min(u, v, 1 - u, 1 - v), 0, .022);
    coordinates.setY(i, .003 + (relief.heightAt(u, v) - .50) * amplitude * rim);
  }
  geometry.computeVertexNormals();
  return geometry;
}

export function cobogoGeometry(low: boolean) {
  const half = .365, opening = .228;
  const outline = new Shape();
  outline.moveTo(-half, -half);
  outline.lineTo(half, -half);
  outline.lineTo(half, half);
  outline.lineTo(-half, half);
  outline.closePath();
  const hole = new Path();
  const radius = .037;
  hole.moveTo(-opening, -opening + radius);
  hole.lineTo(-opening, opening - radius);
  hole.quadraticCurveTo(-opening, opening, -opening + radius, opening);
  hole.lineTo(opening - radius, opening);
  hole.quadraticCurveTo(opening, opening, opening, opening - radius);
  hole.lineTo(opening, -opening + radius);
  hole.quadraticCurveTo(opening, -opening, opening - radius, -opening);
  hole.lineTo(-opening + radius, -opening);
  hole.quadraticCurveTo(-opening, -opening, -opening, -opening + radius);
  hole.closePath();
  outline.holes.push(hole);
  const geometry = new ExtrudeGeometry(outline, {
    depth: .26, bevelEnabled: true, bevelSize: .018, bevelThickness: .018,
    bevelSegments: low ? 2 : 3, curveSegments: low ? 3 : 5,
  });
  geometry.translate(0, 0, -.13);
  return geometry;
}

export function softFloor() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 96;
  const ctx = canvas.getContext('2d')!;
  const shade = ctx.createRadialGradient(48, 48, 2, 48, 48, 47);
  shade.addColorStop(0, '#3c302044');
  shade.addColorStop(.35, '#4c3d2a31');
  shade.addColorStop(.65, '#55412e14');
  shade.addColorStop(1, '#5a443300');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, 96, 96);
  return new CanvasTexture(canvas);
}
