// Header nav links — single source shared by index.astro (the real site) and
// styleguide.astro (which renders GulHeader to document it), so they can't drift.
export const navLinks = [
  // `icon` es el estado compacto del enlace en md+: el texto sólo aparece al
  // pasar el ratón. Un nombre de archivo de src/icons/header/ si existe; si
  // no, una clave de los placeholders de ICONS en gul-Nav.astro.
  // Temporal: la LAN party tiene su propia web en /tuxland/. Quitar esta línea y
  // src/icons/header/tuxland.svg cuando pase (16 de marzo de 2027).
  { label: 'Tuxland', href: '/tuxland/', icon: 'tuxland' },
  { label: 'Actividades', href: '/actividades/', icon: 'actividades' },
  { label: 'Guía', href: '/guia/', icon: 'guia' },
  { label: 'FTP', href: '/ftp/', icon: 'ftp' },
  // { label: 'Jornadas', href: '/jornadas/', icon: 'calendar' },
];
