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
    title: 'RAWMANCE',
    type: 'Álbum',
    spotifyAlbumId: '3DGGpEUs3tVYqQjsFxhcXA'
  },
  {
    title: 'ALD TIME',
    type: 'Álbum',
    spotifyAlbumId: '7DSceNIqReZTUbbuzfCDyT'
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

// TODO: ajustar precio de licencia exclusiva ($180 individual / $150 c/u en pack de 2)
// son valores sugeridos de mercado, no confirmados por el artista.
export const pricingGroups: PricingGroup[] = [
  {
    title: 'Beats',
    items: [
      { name: 'Licencia — 1 beat', price: '$40 USD', note: 'No exclusiva · MP3 + WAV' },
      { name: 'Licencia — 2 beats', price: '$35 USD c/u', note: 'No exclusiva · MP3 + WAV' },
      { name: 'Exclusiva — 1 beat', price: '$180 USD', note: 'Incluye trackout (stems)' },
      { name: 'Exclusiva — 2 beats', price: '$150 USD c/u', note: 'Incluye trackout (stems) · Pack de 2' }
    ]
  },
  {
    title: 'Estudio',
    items: [
      { name: 'Grabación', price: '$15.000 CLP', note: 'Por hora' },
      { name: 'Mezcla y Master', price: '$60.000 CLP', note: 'Por canción' },
      { name: 'Pack: Grabación + Mezcla y Master', price: 'Desde $75.000 CLP', note: '1 hora de grabación incluida' },
      { name: 'Pack: Solo Mezcla y Master', price: '$60.000 CLP', note: 'Traes tu grabación ya lista' }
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
