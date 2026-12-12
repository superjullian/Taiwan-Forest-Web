// Shared navigation and control glyphs. Accessible names belong to the controls.
const paths = {
  search: '<circle cx="10.5" cy="10.5" r="6.8"/><path d="m16 16 5 5"/>',
  arrow: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  external: '<path d="M5 19 19 5M6 5h13v13"/>',
  down: '<path d="M12 4v16m7-7-7 7-7-7"/>',
  previous: '<path d="m15 5-7 7 7 7"/>',
  next: '<path d="m9 5 7 7-7 7"/>',
  expand: '<path d="m5 9 7 7 7-7"/>',
  bookmark: '<path d="M6.8 3h10.4A1.8 1.8 0 0 1 19 4.8V21l-7-4.5L5 21V4.8A1.8 1.8 0 0 1 6.8 3Z"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  close: '<path d="m5 5 14 14M19 5 5 19"/>',
  pin: '<path d="M20 10c0 5.8-8 12-8 12S4 15.8 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
  day: '<circle cx="12" cy="12" r="4.3"/><path d="M12 1.5V4m0 16v2.5M1.5 12H4m16 0h2.5M4.5 4.5l1.8 1.8m11.4 11.4 1.8 1.8m0-15-1.8 1.8M6.3 17.7l-1.8 1.8"/>',
  overnight: '<path d="M10 3 21.5 21H2.5L14 3M9 21l3-5 3 5"/>',
  alert: '<path d="M10.5 4a1.72 1.72 0 0 1 3 0l8.2 14.5a1.7 1.7 0 0 1-1.5 2.5H3.8a1.7 1.7 0 0 1-1.5-2.5Z"/><path d="M12 9v5m0 3h.01"/>',
  mountain: '<path d="m1.5 20 8-16 5 10 3-5 5 11ZM7 9l2.5 2L12 9"/>',
  road: '<path d="M8 3 3 21M16 3l5 18M12 4v2m0 5v2m0 5v2"/>',
  weather: '<path d="M7 19a5 5 0 1 1 .6-10 6.5 6.5 0 0 1 12.2 3A3.55 3.55 0 0 1 19 19Z"/>'
};

export function icon(name) {
  if (!paths[name]) throw new Error(`Unknown icon: ${name}`);
  return `<svg aria-hidden="true" focusable="false" class="icon icon-${name}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
}
