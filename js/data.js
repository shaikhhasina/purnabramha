/* ==========================================================
   PURNABRAMHA – product data.  Edit this file only.
   price: null  = "price on WhatsApp" (cart still works).
   Put the real number (rupees) when the price list arrives.
   ml: 1000 = 1 L.  All sizes below are PLACEHOLDERS except
   almond (50/100/200) and coconut (100/200/500/1L/5L).
   ========================================================== */
window.PB = {
  wa: "919175592433",      // WhatsApp number, country code first, no + or spaces. CONFIRM with client.
  music: false,            // set true after adding audio/ambient.mp3
  order: ["groundnut","coconut","sesame","mustard","safflower","almond","walnut","flaxseed"],
  oils: {
    groundnut: { name:"Groundnut", mr:"शेंगदाणा तेल", color:"#e0a93a",
      desc:"Golden and nutty, with the warm aroma of fresh groundnuts. The oil from the story above.",
      uses:["Daily cooking","Frying","Tadka"],
      sizes:[{ml:200,price:null},{ml:500,price:null},{ml:1000,price:null}] },
    coconut: { name:"Coconut", mr:"खोबरेल तेल", color:"#9bbd6a",
      desc:"Pale, sweet and fragrant, pressed from dried coconut.",
      uses:["Curries","Frying","Hair & skin (traditional use)"],
      sizes:[{ml:100,price:null},{ml:200,price:null},{ml:500,price:null},{ml:1000,price:null},{ml:5000,price:null}] },
    sesame: { name:"Sesame", mr:"तीळ तेल", color:"#d9b27a",
      desc:"Deep, toasty flavour from whole sesame seeds.",
      uses:["Tadka & pickles","Winter cooking","Massage (traditional use)"],
      sizes:[{ml:100,price:null},{ml:200,price:null},{ml:500,price:null}] },
    mustard: { name:"Mustard", mr:"मोहरी तेल", color:"#c9a227",
      desc:"Sharp, pungent and bold. The taste of real mustard oil.",
      uses:["Pickles","Curries","Frying"],
      sizes:[{ml:200,price:null},{ml:500,price:null},{ml:1000,price:null}] },
    safflower: { name:"Safflower", mr:"करडई तेल", color:"#e8742a",
      desc:"Light and mild, a favourite in Maharashtrian kitchens.",
      uses:["Daily cooking","Light frying"],
      sizes:[{ml:500,price:null},{ml:1000,price:null}] },
    almond: { name:"Almond", mr:"बदाम तेल", color:"#e6c48f",
      desc:"A delicate, nutty oil in small bottles.",
      uses:["Drizzle on desserts","Skin & hair (traditional use)"],
      sizes:[{ml:50,price:null},{ml:100,price:null},{ml:200,price:null}] },
    walnut: { name:"Walnut", mr:"अक्रोड तेल", color:"#b98c5a",
      desc:"Rich and buttery. Best used raw, not for high heat.",
      uses:["Salad dressing","Drizzle"],
      sizes:[{ml:50,price:null},{ml:100,price:null},{ml:200,price:null}] },
    flaxseed: { name:"Flaxseed", mr:"जवस तेल", color:"#d9862a",
      desc:"Earthy, golden oil with a distinct flavour. Best used raw, not for frying.",
      uses:["Salad drizzle","On rotis & chutneys"],
      sizes:[{ml:100,price:null},{ml:200,price:null}] }
  }
};
