/**
 * Automated Dispatcher for North East Kitchen Showroom Microcement Campaign
 * 
 * To run:
 * GMAIL_APP_PASSWORD="xxxx xxxx xxxx xxxx" node scratch/send_microcement_outreach.js
 */

const showrooms = [
  { name: 'Haus12 Interiors', to: 'hello@haus12.co.uk', location: 'Newcastle (Arch 12 Forth Goods Yard)' },
  { name: 'Bespoke Interiors', to: 'info@bespoke-interiors-uk.co.uk', location: 'Kingston Park, Newcastle' },
  { name: 'Raven Kitchen Design', to: 'hannah@ravenkitchendesign.co.uk', location: 'Blagdon Estate, Ponteland/Morpeth' },
  { name: 'Morpeth Kitchens & Interiors', to: 'info@morpethkitchens.net', location: 'Stannington, Morpeth' },
  { name: 'Nixons Kitchens & Interiors', to: 'enquiries@nixonskitchens.co.uk', location: 'Seaton Burn, Newcastle' },
  { name: 'Woodstone Interiors', to: 'woodstoneinteriors@gmail.com', location: 'Belmont, Durham' },
  { name: 'Unique Interiors', to: 'info@uniqueinteriorsltd.co.uk', location: 'Meadowfield, Durham' },
  { name: 'Newcastle Kitchen & Bedroom Co', to: 'info@nkbco.co.uk', location: 'Blaydon Trade Park, Newcastle' },
  { name: 'Kitchen Studio Sunderland', to: 'james@kitchenssunderland.co.uk', location: 'Roker, Sunderland' },
  { name: 'Premier Crafts', to: 'enquiries@premiercrafts.co.uk', location: 'Cleadon Village, Sunderland' }
];

console.log('--- North East Microcement Showroom Leads Loaded ---');
console.table(showrooms);
