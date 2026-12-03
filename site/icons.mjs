const shapes = {
  book: '<path d="M12 6.5C9.4 4.6 6.1 4.3 3 4.8v13.7c3.2-.6 6.7-.1 9 1.8 2.3-1.9 5.8-2.4 9-1.8V4.8c-3.1-.5-6.4-.2-9 1.7Z"/><path d="M12 6.5v13.8"/>',
  overview: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.2"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.2"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.2"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.2"/>',
  context: '<path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z"/><path d="m3 12 9 4.5 9-4.5M3 16.5l9 4.5 9-4.5"/>',
  intent: '<path d="M13.5 3.5H6a1 1 0 0 0-1 1v15a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-11Z"/><path d="M13.5 3.5v5h5M8.5 12h7M8.5 16h5"/>',
  build: '<path d="m12 2.7 8.5 4.8v9L12 21.3l-8.5-4.8v-9L12 2.7Z"/><path d="m3.5 7.5 8.5 5 8.5-5M12 12.5v8.8M7.5 5.2l8.8 5"/>',
  verify: '<path d="M12 2.7c2.8 2.1 5.4 2.9 8 3.1v6.1c0 4.3-3 7.2-8 9.5-5-2.3-8-5.2-8-9.5V5.8c2.6-.2 5.2-1 8-3.1Z"/><path d="m8.4 11.8 2.4 2.5 4.9-5"/>',
  approve: '<circle cx="12" cy="5" r="2.5"/><circle cx="5.5" cy="18" r="2.5"/><circle cx="18.5" cy="18" r="2.5"/><path d="M12 7.5v2a2 2 0 0 1-2 2H7.5a2 2 0 0 0-2 2v2M12 9.5a2 2 0 0 0 2 2h2.5a2 2 0 0 1 2 2v2"/>',
  release: '<path d="M3 13h4.3l2.6-7.4 4.2 13.2 2.7-7.2h4.3"/>',
  learn: '<path d="M4.6 9.2a7.8 7.8 0 0 1 13-3.5l2 2M19.5 3.5v4.4H15M19.4 14.8a7.8 7.8 0 0 1-13 3.5l-2-2M4.5 20.5v-4.4H9"/>',
  example: '<path d="M8 5H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-2"/><rect x="8" y="2.5" width="12" height="14.5" rx="2"/><path d="M11 7.5h6M11 11.5h4"/>',
  glossary: '<path d="M5 4h13.5a1 1 0 0 1 1 1v14H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2M4 16.5c0-1 .9-1.7 2-1.7h13.5M8 11l2-4.5 2 4.5M8.6 9.8h2.8"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 4.8 4.8"/>',
  sun: '<circle cx="12" cy="12" r="3.8"/><path d="M12 2v2.2M12 19.8V22M22 12h-2.2M4.2 12H2M19.1 4.9l-1.5 1.5M6.4 17.6l-1.5 1.5M19.1 19.1l-1.5-1.5M6.4 6.4 4.9 4.9"/>',
  moon: '<path d="M20.4 15.1A8.8 8.8 0 0 1 8.9 3.6a8.9 8.9 0 1 0 11.5 11.5Z"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  chevron: '<path d="m9 5 7 7-7 7"/>',
  handoff: '<path d="M5 20V7a2 2 0 0 1 2-2h11l-2.5 3.6L18 12H5"/>',
  terminal: '<rect x="2.7" y="4" width="18.6" height="16" rx="2.1"/><path d="m6.8 9 2.8 2.5L6.8 14M12 14h4"/>',
};
export function icon(name, size = 20) {
  return `<svg aria-hidden="true" class="icon icon-${name}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${shapes[name]}</svg>`;
}
export const brandMark = '<svg aria-hidden="true" width="33" height="33" viewBox="0 0 36 36" fill="none"><rect x="1" y="1" width="34" height="34" rx="9" fill="#5954cc"/><path d="m7.5 15.5 10.5-6 10.5 6L18 21.6 7.5 15.5Z" fill="#fff"/><path d="m7.5 20.9 3.2-1.9 7.3 4.2 7.3-4.2 3.2 1.9-10.5 6.2-10.5-6.2Z" fill="#d4d2ff"/></svg>';
