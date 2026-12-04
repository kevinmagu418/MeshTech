export type ProductCategory = 'Printer' | 'Spare part' | 'Consumable';
export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: ProductCategory;
  description: string;
  image?: string;
  imageAlt: string;
  modelNumber?: string;
  group?: string;
};

const sparePartImages = {
  fuser: '/images/products/spare-parts/fuserassemblies.webp',
  drum: '/images/products/spare-parts/fuser-units/drumunits.webp',
  pickupRollers: '/images/products/spare-parts/pickupandfeedrollers.webp',
  transferRoller: '/images/products/spare-parts/transferrollers.webp',
  maintenanceKit: '/images/products/spare-parts/maintenance.webp',
  wasteInkPads: '/images/products/spare-parts/ink-pads.webp',
  inkPump: '/images/products/spare-parts/ink-pumps.webp',
  formatterBoard: '/images/products/spare-parts/formatter.webp',
  motor: '/images/products/spare-parts/motorandsensors.webp',
  paperTray: '/images/products/spare-parts/papertrays.webp',
  lcdDisplay: '/images/products/spare-parts/fuser-units/lcd-display.webp',
} as const;

export const products: Product[] = [
  {id:'p1',slug:'kyocera-printer',name:'Kyocera Printer',brand:'Kyocera',category:'Printer',description:'Contact us to confirm current availability and product details.',image:'/images/products/printers/kyocera/kycoera.jpeg',imageAlt:'Kyocera printer example; exact model not specified'},
  {id:'p2',slug:'ricoh-printer',name:'Ricoh Printer',brand:'Ricoh',category:'Printer',description:'Contact us to confirm current availability and product details.',image:'/images/products/printers/ricoh/ricoh.jpeg',imageAlt:'Ricoh printer example; exact model not specified'},
  {id:'p3',slug:'konica-minolta-printer',name:'Konica Minolta Printer',brand:'Konica Minolta',category:'Printer',description:'Contact us to confirm current availability and product details.',image:'/images/products/printers/bizhub/bizhubc33501.jpeg',imageAlt:'Konica Minolta bizhub C3350i printer'},
  {id:'p4',slug:'bizhub-c308',name:'bizhub C308',brand:'Konica Minolta',category:'Printer',description:'Contact Mesh Tech Solutions for current pricing, availability and further details.',image:'/images/products/printers/bizhub/bizhub-c308.jpg',imageAlt:'Konica Minolta bizhub C308 printer',modelNumber:'bizhub C308'},
  {id:'s1',slug:'fuser-assembly',name:'Fuser Assembly',brand:'',category:'Spare part',group:'Fuser assemblies',description:'Share your printer make and model so Mesh Tech can confirm a suitable fuser assembly.',image:sparePartImages.fuser,imageAlt:'Printer fuser assembly example'},
  {id:'s2',slug:'drum-imaging-unit',name:'Drum / Imaging Unit',brand:'',category:'Spare part',group:'Drum and imaging units',description:'Representative image only. Share your printer make and model so Mesh Tech can confirm a suitable unit.',image:sparePartImages.drum,imageAlt:'Brother drum unit shown as a general example; confirm printer compatibility.'},
  {id:'s3',slug:'pickup-roller-kit',name:'Pickup and Feed Rollers',brand:'',category:'Spare part',group:'Rollers',description:'Share your printer make and model so Mesh Tech can confirm the correct rollers.',image:sparePartImages.pickupRollers,imageAlt:'Printer pickup and feed rollers'},
  {id:'s4',slug:'transfer-roller',name:'Transfer Roller',brand:'',category:'Spare part',group:'Transfer units and belts',description:'Share your printer make and model so Mesh Tech can confirm the correct transfer part.',image:sparePartImages.transferRoller,imageAlt:'Printer transfer roller'},
  {id:'s5',slug:'maintenance-kit',name:'Maintenance Kit',brand:'',category:'Spare part',group:'Maintenance kits',description:'Share your printer make and model so Mesh Tech can confirm the suitable maintenance kit.',image:sparePartImages.maintenanceKit,imageAlt:'Printer maintenance kit with rollers'},
  {id:'s6',slug:'waste-ink-pads',name:'Waste Ink Pads',brand:'',category:'Spare part',group:'Waste ink pads / service boxes',description:'Share your printer make and model so Mesh Tech can confirm the correct replacement pads.',image:sparePartImages.wasteInkPads,imageAlt:'Printer waste ink pads'},
  {id:'s7',slug:'ink-pump',name:'Ink Pump',brand:'',category:'Spare part',group:'Ink pumps',description:'Share your printer make and model so Mesh Tech can confirm pump compatibility.',image:sparePartImages.inkPump,imageAlt:'Printer ink pump'},
  {id:'s8',slug:'formatter-board',name:'Formatter Board',brand:'',category:'Spare part',group:'Boards and electronic components',description:'Share your printer make and model so Mesh Tech can confirm the correct electronic board.',image:sparePartImages.formatterBoard,imageAlt:'Printer formatter board'},
  {id:'s9',slug:'printer-motor',name:'Printer Motor',brand:'',category:'Spare part',group:'Motors and sensors',description:'Share your printer make and model so Mesh Tech can confirm the correct motor or sensor part.',image:sparePartImages.motor,imageAlt:'Printer motor'},
  {id:'s10',slug:'paper-tray-unit',name:'Paper Tray Unit',brand:'',category:'Spare part',group:'Trays and duplex units',description:'Share your printer make and model so Mesh Tech can confirm the correct tray or duplex part.',image:sparePartImages.paperTray,imageAlt:'Printer paper tray unit'},
  {id:'s11',slug:'lcd-display',name:'LCD Display',brand:'',category:'Spare part',group:'Control panels and displays',description:'Share your printer make and model so Mesh Tech can confirm the correct display or control panel.',image:sparePartImages.lcdDisplay,imageAlt:'Printer LCD display panel'},
  {id:'c1',slug:'toner-cartridge',name:'Toner Cartridge',brand:'',category:'Consumable',group:'Toner cartridges',description:'Representative image only. Share your printer make and model so Mesh Tech can confirm a suitable cartridge.',image:'/images/products/consumables/tonercatridges.webp',imageAlt:'Brother toner cartridge example; confirm brand and printer compatibility with Mesh Tech Solutions.'},
  {id:'c2',slug:'ink-cartridge',name:'Ink Cartridge',brand:'',category:'Consumable',group:'Ink cartridges',description:'Representative image only. Share your printer make and model so Mesh Tech can confirm a suitable cartridge.',image:'/images/products/consumables/inkcatridges.webp',imageAlt:'HP 952XL remanufactured ink cartridge example; confirm suitability with Mesh Tech Solutions.'},
  {id:'c3',slug:'toner-refill-powder',name:'Toner Refill Powder',brand:'',category:'Consumable',group:'Toner refill powder',description:'Representative image only. Share your printer make and model so Mesh Tech can confirm a suitable refill.',image:'/images/products/consumables/tonerrefill.jpg',imageAlt:'Toner refill product example; confirm suitability with Mesh Tech Solutions.'},
  {id:'c4',slug:'drum-cartridge',name:'Drum Cartridge',brand:'',category:'Consumable',group:'Drum cartridges',description:'Representative image only. Share your printer make and model so Mesh Tech can confirm a suitable drum cartridge.',image:'/images/products/consumables/drumcartridges.avif',imageAlt:'Brother drum cartridge example; confirm printer compatibility with Mesh Tech Solutions.'},
];

export const productGroups = {
  printers: ['Kyocera', 'Ricoh', 'Konica Minolta'],
  spareParts: ['Fuser assemblies', 'Drum and imaging units', 'Rollers', 'Transfer units and belts', 'Maintenance kits', 'Waste ink pads / service boxes', 'Ink pumps', 'Boards and electronic components', 'Motors and sensors', 'Trays and duplex units', 'Control panels and displays', 'Other parts'],
  consumables: ['Ink cartridges', 'Toner cartridges', 'Toner refill powder', 'Drum cartridges'],
} as const;
