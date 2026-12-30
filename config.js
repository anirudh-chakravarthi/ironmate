// EDIT THIS FILE to update the website. Save, then refresh the page.
window.IRONMATE = {
  whatsapp: "",          // digits with country code, e.g. "919999999999". Empty: WhatsApp asks the visitor to choose a contact.
  address: "Nizampet, Hyderabad",
  hours: "",             // e.g. "8 am to 9 pm, all days"
  samplePrices: true,    // set to false once every price below is final
  sampleOffers: true,    // set to false once the offers below are final

  // Only the pair price (15) is confirmed. The rest are samples.
  rates: [
    { id: "pair",     name: "A pair",      note: "One top and one bottom", price: 15, img: ["tshirt", "trousers"], start: 4 },
    { id: "tshirt",   name: "T-shirt",     note: "Round neck or polo",     price: 8,  img: ["tshirt"] },
    { id: "shirt",    name: "Shirt",       note: "Casual, half or full sleeve", price: 8, img: ["shirt"] },
    { id: "formal",   name: "Formal shirt", note: "Sharp collar and cuffs", price: 10, img: ["formal"] },
    { id: "trousers", name: "Trousers",    note: "Pants, jeans, chinos",   price: 8,  img: ["trousers"] },
    { id: "sari",     name: "Sari",        note: "Borders handled gently", price: 40, img: ["sari"] }
  ],

  offers: [
    { big: "20% off", title: "Your first order", text: "Try us once. See the difference." },
    { big: "₹12 a pair", title: "Hostels and hotels", text: "For lots of 50 pairs or more." },
    { big: "5 pairs free", title: "Bring a friend", text: "When their first order is done." }
  ]
};
