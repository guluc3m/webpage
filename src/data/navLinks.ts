// Header nav links — single source shared by index.astro (the real site) and
// styleguide.astro (which renders GulHeader to document it), so they can't drift.
export const navLinks = [
  // `icon` es el estado compacto del enlace en md+: el texto sólo aparece al
  // pasar el ratón. Un nombre de archivo de src/icons/header/ si existe; si
  // no, una clave de los placeholders de ICONS en gul-Nav.astro.
  // Temporal: la LAN party tiene su propia web en /tuxland/. `until` lo oculta
  // solo al acabar el evento (16 de marzo de 2027), pero una vez pasado se
  // recomienda quitar esta línea y src/icons/header/tuxland.svg.
  {
    label: 'Tuxland',
    href: '/tuxland/',
    icon: 'tuxland',
    highlight: true,
    until: '2027-03-17T00:00:00+01:00',
  },
  { label: 'Actividades', href: '/actividades/', icon: 'actividades' },
  { label: 'Guía', href: '/guia/', icon: 'guia' },
  { label: 'FTP', href: '/ftp/', icon: 'ftp' },
  // { label: 'Jornadas', href: '/jornadas/', icon: 'calendar' },
];
