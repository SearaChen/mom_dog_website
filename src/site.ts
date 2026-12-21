// Business details used across the site. Edit them here, in one place.
export const site = {
  // While this is true, visitors only see a short "opening soon" note with the
  // phone number and email, and the full site waits at /preview/ for us to check.
  // Change it to false (and save) to open the site to everyone.
  comingSoon: true,
  name: 'Mama Paws',
  // Shown in the browser tab and as the headline in Google results.
  tagline: 'Family-home dog boarding in Milton, Ontario',
  description:
    "Family-home dog boarding, daycare and drop-in visits in Milton, Ontario. One family's dogs at a time.",
  ownerName: 'Weiping',
  partnerName: 'Kevin',
  town: 'Milton, Ontario',
  // The same town again, split up the way Google wants it (used in the page's
  // hidden business details for search engines, see BusinessInfo.astro).
  address: { town: 'Milton', province: 'ON', country: 'CA' },
  phoneDisplay: '(647) 522-6803',
  phoneLink: '+16475226803', // same number, digits only
  email: 'hello@mamapaws.ca',
  // Time zone the booking calendar is kept in, so days line up for every visitor.
  timeZone: 'America/Toronto',
  // ID of the Google Sheet holding the price table (the long code in the sheet's
  // address, between /d/ and /edit). The sheet must be shared as
  // "Anyone with the link can view". Leave empty to show placeholder prices.
  pricesSheetId: '',
  // Weiping's Rover profile, where the reviews on this site come from.
  roverUrl: 'https://www.rover.com/members/weiping-c-love-and-care-for-your-dog/',
};

// Sections in page order. The header nav is built from this list.
export const nav = [
  { href: '#about', label: 'About us' },
  { href: '#services', label: 'Services' },
  { href: '#prices', label: 'Prices' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#good-to-know', label: 'Good to know' },
];
