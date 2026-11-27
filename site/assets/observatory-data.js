/* Frontend integration contract. Keep real publications separate from the visual reservation grid.
   Each real record: {id, title, thumbnail, url, type?, subtitle?, publishedAt?}.
   Empty by design; there are no fabricated articles. Use a secure server for account, offer,
   price, payment and membership authority. The figures here are display configuration only. */
window.ObservatoryData = { publications: [], previewSlots:16, offer:{price:23.99,months:12,monthlyPrice:23.99,monthlyAvailability:'coming-soon',currency:null,renewal:null,commencement:null}, account:null, membership:null };
