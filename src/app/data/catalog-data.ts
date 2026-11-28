// ============================================
// ALD BEATS — catalog data
// Update links, titles or add new releases here.
// Everything on the page is driven from this file.
// ============================================

export interface Release {
  title: string;
  type: 'Álbum' | 'EP' | 'Single';
  spotifyAlbumId: string;
  year?: string;
  /** Optional credit line for collabs / features */
  note?: string;
}

export interface Platform {
  label: string;
  href: string;
  handle: string; // short descriptor shown under the label
}

export const artist = {
  name: 'ALD BEATS',
  tagline: 'Beatmaker, rapero y productor.',
  bio:
    'Produzco, mezclo y escribo. Trabajo con artistas que buscan un sonido con identidad propia, ' +
    'desde el beat hasta el master.',
  contactEmail: 'aldbmkstorage@gmail.com'
};

export const spotifyArtistId = '0fDlJbzyhrKrOvPBuw4LHW';

export const releases: Release[] = [
  {
    title: "I don't make tiraderas",
    type: 'EP',
    spotifyAlbumId: '5OGV5QHH2gh6vQS0RQXTvB',
    year: '2026',
    note: 'Con Dababydeserteagle'
  },
  {
    title: 'TDP',
    type: 'Single',
    spotifyAlbumId: '31VkimnwtubEtSzqXQf5SC',
    year: '2026'
  },
  {
    title: 'Terapia de choque',
    type: 'Single',
    spotifyAlbumId: '0qHR7HhpkRkK959AUjX6Rd',
    year: '2025',
    note: 'Con Waires'
  },
  {
    title: 'RAWMANCE',
    type: 'Álbum',
    spotifyAlbumId: '3DGGpEUs3tVYqQjsFxhcXA'
  },
  {
    title: 'ALD TIME',
    type: 'Álbum',
    spotifyAlbumId: '7DSceNIqReZTUbbuzfCDyT'
  },
  {
    title: 'AUX',
    type: 'EP',
    spotifyAlbumId: '2YJj02ZodIwDi4UEoHQSJF',
    year: '2026',
    note: 'Colaboración · JayOh · track Mensch'
  },
  {
    title: 'VOLUMENES',
    type: 'Single',
    spotifyAlbumId: '70EOm7xRIwZxq5ay5cu1yy',
    year: '2026',
    note: 'Colaboración · Dababydeserteagle'
  }
];

export const featuredVideo = {
  title: 'RAWMANCE LIVE — Primer Aniversario',
  youtubeId: 'pPNodh1uUPQ'
};

export const platforms: Platform[] = [
  {
    label: 'Spotify',
    href: `https://open.spotify.com/artist/${spotifyArtistId}`,
    handle: 'Sigue el perfil de artista'
  },
  {
    label: 'Apple Music',
    href: 'https://music.apple.com/cl/artist/ald-beats/1644821774?l=en-GB',
    handle: 'Escucha en Apple Music'
  },
  {
    label: 'YouTube',
    href: `https://youtu.be/${featuredVideo.youtubeId}`,
    handle: 'Videos y sesiones en vivo'
  }
];

export const beatstore = {
  href: 'https://www.beatstars.com/aldbmkstorage',
  label: 'Catálogo Beatstars'
};

export interface PricingItem {
  name: string;
  price: string;
  note?: string;
}

export interface PricingGroup {
  title: string;
  items: PricingItem[];
}

export const pricingGroups: PricingGroup[] = [
  {
    title: 'Beats',
    items: [
      { name: 'Licencia — 1 beat', price: '$40.000 CLP', note: 'No exclusiva · MP3 + WAV' },
      { name: 'Licencia — 2 beats', price: '$60.000 CLP', note: '$30.000 c/u · No exclusiva · MP3 + WAV' },
      { name: 'Exclusiva — 1 beat', price: '$100.000 CLP', note: 'Incluye trackout (stems)' }
    ]
  },
  {
    title: 'Estudio',
    items: [
      { name: 'Pauta de mezcla / Grabación de voces', price: '$20.000 CLP', note: 'Por día' },
      { name: 'Mezcla y Master', price: '$60.000 CLP', note: 'Por canción' },
      { name: 'Pack: Beat + Mezcla y Master', price: '$100.000 CLP', note: 'Licencia de beat incluida' }
    ]
  }
];

export interface LicenseTerm {
  label: string;
  lease: string;
  exclusive: string;
}

export const licenseTerms: LicenseTerm[] = [
  {
    label: 'Exclusividad',
    lease: 'No — el beat sigue a la venta para otros artistas',
    exclusive: 'Sí — se retira de la venta apenas la compras'
  },
  {
    label: 'Archivos incluidos',
    lease: 'MP3 + WAV',
    exclusive: 'MP3 + WAV + Trackout (stems)'
  },
  {
    label: 'Uso en streaming',
    lease: 'Ilimitado en Spotify, YouTube y demás plataformas',
    exclusive: 'Ilimitado en Spotify, YouTube y demás plataformas'
  },
  {
    label: 'Crédito requerido',
    lease: 'Sí — "Prod. by ALD BEATS"',
    exclusive: 'No es obligatorio'
  },
  {
    label: 'Reventa del beat',
    lease: 'No permitida',
    exclusive: 'No permitida'
  }
];
