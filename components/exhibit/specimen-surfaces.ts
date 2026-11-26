import { MeshStandardMaterial, RepeatWrapping, SRGBColorSpace, Texture } from 'three';

export function colorTexture(texture: Texture) {
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export function sandstoneMaterial(surface: Texture) {
  surface.wrapS = surface.wrapT = RepeatWrapping;
  const material = new MeshStandardMaterial({
    map: colorTexture(surface), bumpMap: surface, bumpScale: .36, roughness: .96, vertexColors: true,
  });
  material.onBeforeCompile = shader => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 rockPosition;\nvarying vec3 rockNormal;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nrockPosition = position;\nrockNormal = normal;');
    // Projeta a fotografia pelas três faces da malha para preservar os veios nas paredes e no topo.
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 rockPosition;\nvarying vec3 rockNormal;')
      .replace('#include <map_fragment>', `
        vec3 weights = pow(abs(normalize(rockNormal)), vec3(5.0));
        weights /= dot(weights, vec3(1.0));
        vec3 p = rockPosition;
        vec3 grain = texture2D(map, p.zy * vec2(.86, 1.36) + vec2(.29, .31)).rgb * weights.x
          + texture2D(map, p.xz * vec2(.74, 1.18) + vec2(.07, .29)).rgb * weights.y
          + texture2D(map, p.xy * vec2(.81, 1.36) + vec2(.15, .53)).rgb * weights.z;
        diffuseColor.rgb *= mix(vec3(.38), grain * 1.35, .72);
      `)
      .replace('#include <normal_fragment_maps>', `
        float relief = dot(grain, vec3(.2126, .7152, .0722));
        normal = perturbNormalArb(-vViewPosition, normal, bumpScale * vec2(dFdx(relief), dFdy(relief)), faceDirection);
      `);
  };
  return material;
}

