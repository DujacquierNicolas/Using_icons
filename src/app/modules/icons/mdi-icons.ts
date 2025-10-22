import * as Mdi from '@mdi/js';

export interface MdiIcon {
  name: string;
  data: string;
}

export function createMdiIcon(iconName: keyof typeof Mdi): MdiIcon {
  return {
    name: iconName,
    data: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
      <path d="${Mdi[iconName]}" />
    </svg>`
  };
}
