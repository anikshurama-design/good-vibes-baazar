// =====================================================================
//  GOOD VIBES BAZAAR: SHOP SETTINGS
//  This is the only file you need to edit to change what you sell.
//  The website AND the payment code both read it.
// =====================================================================
globalThis.GVB = {
  // Keep this false while testing. While it is false, the site refuses to
  // take real payments. Change it to true when everything below is right.
  readyToSell: false,

  // Delivery price in dollars, for example 6 or 5.99. Use 0 for free.
  // null means "not decided yet".
  deliveryFee: null,

  // Tax: "undecided", "none", or "stripe" (Stripe Tax works it out;
  // you have to turn on Stripe Tax in your Stripe account first).
  tax: "undecided",

  // Price of every goodie, in dollars. Bags are always free.
  goodiePrice: 7,

  // The most of one single item a customer can add to one order.
  maxOfEach: 12,

  // GOODIES
  // soldOut: change to true when you run out.
  goodies: [
    { id: "leaf-lid-bowl", soldOut: false, name: "Leaf Lid Bowl", about: "Silver-tone bowl with a leaf lid and bird on top." },
    { id: "kolam-plate", soldOut: false, name: "Kolam Plate", about: "Brass plate with a green kolam design." },
    { id: "painted-lotus-jar", soldOut: false, name: "Painted Lotus Jar", about: "Green lotus-painted jar with a crystal knob." },
    { id: "brass-cup", soldOut: false, name: "Brass Cup", about: "Small polished brass cup set." },
    { id: "pichwai-cow-plate", soldOut: false, name: "Pichwai Cow Plate", about: "Brass plate with a painted cow on deep red." },
    { id: "goddess-brass-box", soldOut: false, name: "Goddess Brass Box", about: "Brass box with a painted goddess lid." },
    { id: "floral-tin", soldOut: false, name: "Floral Tin", about: "Tin with a blue floral lid." },
    { id: "brocade-pouch", soldOut: false, name: "Brocade Pouch", about: "Shiny brocade zip pouch in pink, blue (light or dark), or gold." },
    { id: "sunny-cow-plate", soldOut: false, name: "Sunny Cow Plate", about: "Brass plate with a painted cow on yellow." },
    { id: "lotus-garden-plate", soldOut: false, name: "Lotus Garden Plate", about: "Brass plate with pink lotuses on yellow." },
    { id: "brass-spice-box", soldOut: false, name: "Brass Spice Box", about: "Brass box with small containers and spoons inside." },
    { id: "kolam-trinket-boxes", soldOut: false, name: "Kolam Trinket Boxes", about: "Small colorful boxes with kolam designs." },
    { id: "pink-water-bottle", soldOut: false, name: "Pink Water Bottle", about: "Pink bottle with a rabbit design and carry loop." },
    { id: "floral-brass-box", soldOut: false, name: "Floral Brass Box", about: "Round brass-tone box with a floral lid and knob." },
    { id: "cow-motif-tray", soldOut: false, name: "Cow Motif Tray", about: "Decorative gold-tone tray with a cow design on green." },
    { id: "mandala-plates", soldOut: false, name: "Mandala Plates", about: "Colorful round plates with intricate mandala patterns." },
    { id: "patchwork-arch-decor", soldOut: false, name: "Patchwork Arch Decor", about: "An arched design with multicolor checks and a patterned border." },
    { id: "red-drawstring-pouch", soldOut: false, name: "Red Drawstring Pouch", about: "A bright red pouch with drawstring ties." },
    { id: "peacock-round", soldOut: false, name: "Peacock Round", about: "A round decorative piece with a peacock on a red background." },
    { id: "multicolor-loop-strand", soldOut: false, name: "Multicolor Loop Strand", about: "A red tie strand with loops in red, gold, and black." },
    { id: "cow-lotus-round", soldOut: false, name: "Cow & Lotus Round", about: "A round piece with a cow and pink lotus on yellow." },
    { id: "silver-pedestal-diya", soldOut: false, name: "Silver-Tone Pedestal Diya", about: "A pedestal lamp with an embossed figure above the bowl." },
    { id: "gold-leaf-tray", soldOut: false, name: "Gold-Tone Leaf Tray", about: "A long, leaf-shaped tray with a raised decorative pattern." },
    { id: "silver-lidded-bowl-set", soldOut: false, name: "Silver-Tone Lidded Bowl Set", about: "Two lidded bowls on a matching silver-tone tray." },
    { id: "gold-figure-diya", soldOut: false, name: "Gold-Tone Figure Diya", about: "A sculpted figure above a petal-shaped lamp bowl." },
  ],

  // GIFT BAGS (free, one per order). Use soldOut: true for any you don't have.
  styles: [
    { id: "thank-you-peacock", soldOut: false, name: "Thank You Bag (Peacock)", about: "Pink, white, and green peacock 'Thank You' gift bag." },
    { id: "thank-you-blue-gold", soldOut: false, name: "Thank You Bag (Blue & Gold)", about: "Blue and gold 'Thank You' gift bag." },
    { id: "yellow-cow-tote", soldOut: false, name: "Yellow Cow Tote", about: "Yellow tote with a cow, lotus and bell design." },
    { id: "cream-gift-tote", soldOut: false, name: "Cream Gift Tote", about: "Cream-colored tote with textured trim and a front pocket." },
    { id: "kolam-tote-bag", soldOut: false, name: "Kolam Tote Bag", about: "Tote bag with a kolam design." },
    { id: "red-floral-tote", soldOut: false, name: "Red Floral Tote", about: "A red-handled tote with a multicolor floral pattern." },
    { id: "pink-paisley-tote", soldOut: false, name: "Pink Paisley Tote", about: "A pink and cream paisley tote with cream handles." },
    { id: "blue-paisley-tote", soldOut: false, name: "Blue Paisley Tote", about: "A light blue and cream paisley tote with cream handles." },
    { id: "blue-floral-thank-you-tote", soldOut: false, name: "Blue Floral Thank You Tote", about: "A gold-tone tote with blue flowers, blue handles, and a Thank You design." },
  ],
};
