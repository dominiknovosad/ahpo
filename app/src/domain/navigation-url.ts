export function navigationUrl(app: 'Google Maps' | 'Waze' | 'Apple Maps', place: string): string {
  const q = encodeURIComponent(place);
  switch (app) {
    case 'Google Maps':
      return `https://www.google.com/maps/dir/?api=1&destination=${q}`;
    case 'Waze':
      return `https://waze.com/ul?q=${q}&navigate=yes`;
    case 'Apple Maps':
      return `https://maps.apple.com/?daddr=${q}`;
  }
}
