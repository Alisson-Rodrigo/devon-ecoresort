let renderer: Promise<typeof import('../components/exhibit/model-canvas')> | undefined;

export function loadSpecimenRenderer() {
  renderer ??= import('../components/exhibit/model-canvas').catch(error => {
    renderer = undefined;
    throw error;
  });
  return renderer;
}

export function warmSpecimenRenderer() {
  void loadSpecimenRenderer().catch(() => undefined);
}
