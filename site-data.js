// ============================================================
//  CONCREET SITE DATA — edit via /admin or directly here
// ============================================================

var SITE_DATA = {

  shop: {
    hero: {
      badge: "The Signature Collection",
      heading: "Concrete, reimagined for your home.",
      subheading: "Handcrafted in the North East of England. Each piece made in small batches, with ingredients you can feel good about.",
      bgImage: "images/soap.webp"
    },
    products: [
      {
        id: "diffuser-essential",
        name: "Concrete Essential Oil Diffuser",
        price: 36.50,
        category: "candles",
        badge: "Handmade",
        badgeType: "new",
        image: "images/concrete-essential-diffuser.webp",
        size: "10cm Dia × 6cm H",
        description: "A minimalist pedestal bowl filled with porous lava rocks and clay spheres. Add a few drops of essential oil to the natural stones — passive diffusion, no heat, no fuss."
      },
      {
        id: "bespoke-floating-shelves",
        name: "Bespoke Floating Shelves (Set) — Made to Your Sizes",
        price: 290.00,
        category: "shelves",
        badge: "Bespoke · US Shipping Included",
        badgeType: "new",
        image: "images/floating-shelf-smooth-minimal.webp",
        size: "Bespoke sizes agreed before making | approx 6kg / 13lb per shelf",
        description: "Bespoke floating shelves made to your sizes in Gateshead, Tyne and Wear. Wood-based core coated in Microcement (not solid concrete), approx 6kg / 13lb per shelf. Wall rail (A) supplied; each shelf (B) has a recessed back that clips onto the rail, hiding the bracket. Screws, plugs and anchors are not supplied, as the correct fixings depend on your wall type. Sizes and Microcement finish are confirmed with Ian by email before making. £290 includes shipping to the USA; US import duty and taxes are the buyer's responsibility and may be charged on arrival."
      },
      {
        id: "bundle-nordic-zen",
        name: "Nordic Zen Luxury Gift Box (Volcanic Diffuser + Concrete Candle)",
        price: 59.00,
        category: "bundles",
        badge: "Holiday Star · Save £21",
        badgeType: "sale",
        image: "images/bonsai-crimson-diffuser.webp",
        size: "Natural Basalt Diffuser + 45h Soy Candle + 10ml Essential Oil",
        description: "Our signature luxury holiday gift set. Raw volcanic basalt stone aromatherapy diffuser with pure organic botanical essential oil, paired with a 45+ hour burn hand-cast concrete soy candle. Handcrafted in Gateshead, Tyne and Wear with guaranteed UK Christmas delivery."
      },
      {
        id: "bundle-shelf-duo",
        name: "Microcement Floating Shelf Duo (2× 60cm)",
        price: 119.00,
        category: "shelves",
        badge: "Save £19",
        badgeType: "sale",
        image: "images/floating-shelf-smooth-minimal.webp",
        size: "Two 60cm Floating Shelves (18cm Deep, 5cm Thick)",
        description: "Pair of handcrafted 60cm architectural microcement floating shelves. Velvety smooth stone texture, triple-sealed against moisture and stains. Includes two full sets of heavy-duty concealed floating wall brackets."
      },
      {
        id: "bundle-stocking-filler",
        name: "The Artisan Stocking Filler Duo (Volcanic Candle + Botanical Soap)",
        price: 22.00,
        category: "bundles",
        badge: "Gift Duo · Save £7",
        badgeType: "sale",
        image: "images/concrete-candle-artisan.webp",
        size: "Small Volcanic Candle (140g) + Cold-Pressed Botanical Soap",
        description: "The quintessential handcrafted British stocking filler. Best-selling Small Volcanic Candle hand-poured in reusable volcanic basalt concrete paired with a nourishing botanical cold-pressed soap bar in luxury gift wrap."
      },
      {
        id: "shelf-smooth-60",
        name: "Microcement Floating Shelf — Smooth Minimal (60cm)",
        price: 69.00,
        category: "shelves",
        badge: "Best Seller",
        badgeType: "new",
        image: "images/floating-shelf-smooth-minimal.webp",
        size: "60cm L × 18cm D × 5cm H | ~4.1kg",
        description: "Handcrafted architectural microcement floating shelf with clean geometric edges and a silky smooth concrete texture. Concealed heavy-duty mounting fixings included. Heat, stain, and moisture resistant."
      },
      {
        id: "shelf-rough-60",
        name: "Microcement Floating Shelf — Rough Chiseled Edge (60cm)",
        price: 69.00,
        category: "shelves",
        badge: "Artisan Edge",
        badgeType: "new",
        image: "images/floating-shelf-rough-chiseled.webp",
        size: "60cm L × 18cm D × 5cm H | ~4.2kg",
        description: "Artisan microcement shelf pairing a brutalist chiseled rock front profile with a smooth, level top surface. Sealed against moisture and oils. Heavy-duty concealed floating mounting brackets included."
      },
      {
        id: "shelf-trio-bundle",
        name: "Floating Shelf Trio Gallery Set (40cm + 60cm + 90cm)",
        price: 195.00,
        category: "shelves",
        badge: "Save £22",
        badgeType: "sale",
        image: "images/floating-shelf-smooth-minimal.webp",
        size: "3-Piece Set: 40cm, 60cm & 90cm Shelves (18cm Deep, 5cm Thick)",
        description: "Curated 3-piece floating gallery shelf set containing 40cm, 60cm, and 90cm matching shelves. Choose between Crisp Smooth Minimal or Raw Chiseled Rock edge during checkout. Includes heavy-duty concealed floating wall mounting brackets for all 3 shelves."
      },
      {
        id: "shelf-smooth-40",
        name: "Microcement Floating Shelf — Smooth Minimal (40cm)",
        price: 49.00,
        category: "shelves",
        badge: "Minimalist",
        badgeType: "new",
        image: "images/floating-shelf-smooth-minimal.webp",
        size: "40cm L × 18cm D × 5cm H | ~2.8kg",
        description: "Handcrafted architectural microcement floating shelf featuring crisp minimalist 90-degree lines and a velvety smooth matte stone finish. Concealed floating wall mounting fixings included. Engineered core with multi-coat waterproof polyurethane seal."
      },
      {
        id: "shelf-rough-40",
        name: "Microcement Floating Shelf — Rough Chiseled Edge (40cm)",
        price: 49.00,
        category: "shelves",
        badge: "Raw Rock",
        badgeType: "new",
        image: "images/floating-shelf-rough-chiseled.webp",
        size: "40cm L × 18cm D × 5cm H | ~2.9kg",
        description: "Handcrafted microcement floating shelf with a dramatic natural fractured rock chiseled front edge and silky smooth level top deck. Invisible floating wall fixings included. Adds organic luxury to any wall."
      },
      {
        id: "shelf-smooth-90",
        name: "Microcement Floating Shelf — Smooth Minimal (90cm)",
        price: 99.00,
        category: "shelves",
        badge: "Statement",
        badgeType: "new",
        image: "images/floating-shelf-smooth-minimal.webp",
        size: "90cm L × 18cm D × 5cm H | ~5.9kg",
        description: "Substantial 90cm architectural floating shelf finished in warm grey microcement. Seamless clean profile with concealed floating support fixings. Ideal for framed artwork, ceramics, and books."
      },
      {
        id: "shelf-rough-90",
        name: "Microcement Floating Shelf — Rough Chiseled Edge (90cm)",
        price: 99.00,
        category: "shelves",
        badge: "Trending",
        badgeType: "new",
        image: "images/floating-shelf-rough-chiseled.webp",
        size: "90cm L × 18cm D × 5cm H | ~6.1kg",
        description: "90cm statement organic floating shelf featuring a hand-chiseled fractured slate-look front edge. Perfectly level top shelf for decor, candles, and ceramics. Completely hidden wall fixings included."
      },
      {
        id: "shelf-smooth-120",
        name: "Microcement Floating Shelf — Smooth Minimal (120cm)",
        price: 139.00,
        category: "shelves",
        badge: "Grand Mantel",
        badgeType: "new",
        image: "images/floating-shelf-smooth-minimal.webp",
        size: "120cm L × 18cm D × 5cm H | ~7.8kg",
        description: "Grand 1.2m architectural floating shelf and fireplace mantel beam. Monolithic microcement finish over an engineered lightweight core. Features heavy-duty concealed floating wall brackets."
      },
      {
        id: "shelf-rough-120",
        name: "Microcement Floating Shelf — Rough Chiseled Edge (120cm)",
        price: 139.00,
        category: "shelves",
        badge: "Fireplace Mantel",
        badgeType: "new",
        image: "images/floating-shelf-rough-chiseled.webp",
        size: "120cm L × 18cm D × 5cm H | ~8.0kg",
        description: "Grand 1.2m architectural floating shelf and fireplace mantel with an authentic chiseled quarry-stone front edge. Velvety smooth level top deck. Heavy-duty concealed floating support brackets included."
      },
      {
        id: "sample-box",
        name: "Artisan Microcement & Concrete Sample Box",
        price: 19.00,
        category: "homeware",
        badge: "£19 credited to your order",
        badgeType: "new",
        image: "images/concrete-candle-natural.webp",
        size: "3 Hand-Cast Stone Swatches + Polyurethane Sealant Tester",
        description: "Touch, feel, and test real architectural microcement finishes in your home before commissioning your kitchen worktops or custom furniture. Includes 3 hand-trowelled stone swatches (Natural Concrete, Industrial Charcoal, Sandstone Slate), satin polyurethane sealant tester, and finish guide. The £19 is 100% credited toward your worktop installation or furniture order!"
      },
      {
        id: "candle",
        name: "The Concrete Candle",
        price: 39.99,
        category: "candles",
        badge: "Best Seller",
        badgeType: "new",
        image: "images/concrete-candle-original.webp",
        size: "10cm Dia × 11cm H | 750g",
        description: "Hand-poured 100% natural soy wax encased in a heavy, hand-cast raw concrete vessel. Infused with calming lavender, sage and amber. Long 45+ hour burn time. Reusable weighted concrete pot doubles as a permanent planter or desk organizer."
      },
      {
        id: "sml-candle",
        name: "Small Volcanic Concrete Candle",
        price: 13.99,
        category: "candles",
        badge: "New In",
        badgeType: "new",
        image: "images/concrete-candle-artisan.webp",
        size: "7.5cm Dia × 8cm H | 320g",
        description: "Hand-poured plant-based wax housed in a raw, reusable volcanic basalt concrete vessel. The porous stone texture creates mesmerizing flickering shadows. Clean burning and non-toxic."
      },
      {
        id: "nat-candle",
        name: "Handmade Natural Concrete Candle",
        price: 19.99,
        category: "candles",
        badge: "Natural",
        badgeType: "new",
        image: "images/concrete-candle-natural.webp",
        size: "8.5cm Dia × 9.5cm H | 500g",
        description: "Signature natural pale concrete candle with subtle botanical notes of Eucalyptus & Wild Bergamot. Hand-cast in the North East with crushed aggregates for a marble-like texture."
      },
      {
        id: "vol-candle",
        name: "Volcanic Concrete Candle",
        price: 19.99,
        category: "candles",
        badge: "Eco-friendly",
        badgeType: "new",
        image: "images/concrete-candle-lifestyle.webp",
        size: "9cm Dia × 10cm H | 600g",
        description: "Large volcanic concrete candle featuring a textured, tactile stone exterior. Scented with Cedarwood & Warm Vanilla for cozy evenings. 40+ hour burn time."
      },
      {
        id: "ying-yang-candle",
        name: "Ying Yang Concrete Candle",
        price: 21.99,
        category: "candles",
        badge: "Trending",
        badgeType: "new",
        image: "images/ying-yang-candle.webp",
        size: "14cm Dia × 6.5cm H | 850g",
        description: "A striking two-piece interlocking concrete candle set representing harmony and balance. Features contrasting charcoal and cream concrete vessels with complementary aromatherapy scents."
      },
      {
        id: "diffuser",
        name: "Reed Diffuser",
        price: 24.99,
        category: "candles",
        badge: "Limited Stock",
        badgeType: "sale",
        image: "images/concrete-diffuser-lifestyle.webp",
        size: "8.5cm Dia × 14cm H (Reeds 24cm) | 650g",
        description: "A concrete base, natural rattan reeds and a long-lasting fragrance oil (Fig & Vetiver) that continuously fills your room for up to 3 months. Alcohol-free oil blend."
      },
      {
        id: "diffuser-volcanic",
        name: "Concrete Diffuser with Volcanic Rocks",
        price: 29.99,
        category: "candles",
        badge: "New In",
        badgeType: "new",
        image: "images/diffuser-volcanic.webp",
        size: "12cm Dia × 8cm H | 900g",
        description: "A passive flame-free diffuser. Raw concrete bowl filled with porous volcanic rocks that absorb and slowly release essential oils. Includes 15ml essential oil dropper bottle."
      },
      {
        id: "bonsai-crimson-diffuser",
        name: "Autumn Crimson Bonsai Volcanic Diffuser",
        price: 58.99,
        category: "candles",
        badge: "New In",
        badgeType: "new",
        image: "images/bonsai-crimson-diffuser.jpg",
        size: "14cm Dia × 22cm H | 950g",
        description: "Passive flame-free aromatherapy meets artisan sculpture. Features a vibrant autumn crimson Japanese maple bonsai nestled in porous black volcanic basalt rocks inside a hand-cast geometric faceted concrete bowl. Simply add 5–8 drops of essential oil onto the lava stones for a continuous, gentle scent throw. No electricity, no water, no flame."
      },
      {
        id: "bonsai-golden-diffuser",
        name: "Golden Zen Bonsai Volcanic Diffuser",
        price: 58.99,
        category: "candles",
        badge: "Artisan Zen",
        badgeType: "new",
        image: "images/bonsai-golden-diffuser.jpg",
        size: "14cm Dia × 20cm H | 920g",
        description: "A calming flame-free desktop oasis. Sculpted evergreen chartreuse bonsai rooted in natural porous volcanic lava stone, seated in a minimalist hand-cast round concrete vessel. The volcanic basalt stones naturally diffuse your favourite organic essential oils without heat or cables. Includes 10ml aromatherapy oil dropper."
      },
      {
        id: "soap",
        name: "Concrete Soap Bar",
        price: 9.99,
        category: "skincare",
        badge: "Best Seller",
        badgeType: "new",
        image: "images/concrete-soap-botanical.webp",
        size: "8cm × 6cm × 3cm | 120g",
        description: "Cold-pressed with nourishing shea butter, olive oil and coconut oil. Molded in a textured concrete dish. 100% natural, palm-oil free, and gently exfoliating with charcoal & oats."
      },
      {
        id: "lipbalm",
        name: "Botanical Lip Balm",
        price: 3.99,
        category: "skincare",
        badge: "Pocket Essential",
        badgeType: "new",
        image: "images/lip-balm.webp",
        size: "5ml Reusable Tin | 25g",
        description: "Rich, nourishing lip care in a signature concrete tin. Enriched with organic UK beeswax, raw shea butter and sweet almond oil for deep, long-lasting hydration."
      },
      {
        id: "lipbalm10",
        name: "Concrete Kiss Lip Balm 10ml",
        price: 7.99,
        category: "skincare",
        badge: "10ml Concrete Pot",
        badgeType: "new",
        image: "images/concrete-lipbalm-lifestyle.webp",
        size: "4.5cm Dia × 2.5cm H | 60g | 10ml",
        description: "Beeswax, shea butter and natural botanicals in a compact 10ml custom concrete tin with magnetic wooden cap. Deeply moisturizing lip protection."
      },
      {
        id: "lipbalm14",
        name: "Concrete Kiss Lip Balm 14ml",
        price: 10.99,
        category: "skincare",
        badge: "14ml Deluxe",
        badgeType: "new",
        image: "images/lip-balm.webp",
        size: "5.2cm Dia × 2.8cm H | 80g | 14ml",
        description: "Our signature moisturizing beeswax and shea butter lip balm in a larger 14ml reusable concrete tin. Protective care against wind and weather."
      },
      {
        id: "jewellery-tray",
        name: "Concrete Jewellery Tray",
        price: 24.99,
        category: "bowls",
        badge: "New In",
        badgeType: "new",
        image: "images/jewellery-tray.avif",
        size: "20cm L × 11cm W × 2cm H | 420g",
        description: "A minimal, hand-cast oval concrete tray designed for holding rings, earrings, bracelets, watches, and everyday essentials. Features a protective cork underside."
      },
      {
        id: "bowl-large",
        name: "Display Bowl — Cream",
        price: 44.99,
        category: "bowls",
        badge: "Best Seller",
        badgeType: "new",
        image: "images/bowl-display.webp",
        size: "22cm Dia × 7cm D | 1.4kg",
        description: "Wide, shallow centerpiece bowl featuring a sandy raw exterior and a satin-polished warm cream interior. Ideal key dish, fruit bowl, or dining table center accent."
      },
      {
        id: "bowl-grey",
        name: "Decorative Bowl — Grey",
        price: 34.99,
        category: "bowls",
        badge: "Key Dish",
        badgeType: "new",
        image: "images/bowl-grey.webp",
        size: "15cm Dia × 5cm D | 750g",
        description: "The smaller, darker catch-all bowl. Deep enough to hold keys, coins, and daily trinkets without spilling over. Smooth interior won't scratch watches."
      },
      {
        id: "bowl-deep",
        name: "Deep Set Bowl",
        price: 39.99,
        category: "bowls",
        badge: "Gift Idea",
        badgeType: "new",
        image: "images/bowl-set.webp",
        size: "20cm Dia × 11cm D | 1.6kg",
        description: "A taller profile with real capacity behind it — works as an actual fruit bowl rather than just an ornament. Heavy base ensures stability."
      },
      {
        id: "bowl-offset",
        name: "Handmade Concrete Bowl",
        price: 34.99,
        category: "bowls",
        badge: "Sculptural",
        badgeType: "new",
        image: "images/concrete-bowl-offset.jpg",
        size: "18cm Dia × 6.5cm D | 950g",
        description: "A unique sculptural concrete bowl featuring an off-center inner reservoir design. Hand-cast and hand-waxed, perfect as an eye-catching coffee table accent."
      },
      {
        id: "bowl-set",
        name: "Concrete Bowl Set",
        price: 49.99,
        category: "bowls",
        badge: "Nesting Set",
        badgeType: "new",
        image: "images/concrete-bowl-set.jpg",
        size: "Small (10cm), Medium (15cm), Large (20cm) | 2.2kg total",
        description: "A set of three hand-cast concrete nesting bowls in complementary tones (White, Grey, Charcoal). Highly tactile and versatile storage dishes."
      },
      {
        id: "bowl-mini",
        name: "Mini Concrete Bowl",
        price: 18.99,
        category: "bowls",
        badge: "New In",
        badgeType: "new",
        image: "images/concrete-bowl-mini.webp",
        size: "9cm Dia × 3.5cm H | 220g",
        description: "A small, versatile concrete dish perfect for storing rings, small trinkets, or keys. Minimalist and beautifully weighted."
      },
      {
        id: "clock-copper",
        name: "Concrete Wall Clock — Copper",
        price: 85.99,
        category: "clocks",
        badge: "Gift Idea",
        badgeType: "new",
        image: "images/clock-copper.webp",
        size: "30cm Dia × 3cm D | 2.1kg",
        description: "A solid concrete clock face with hour markers recessed into the surface. Features slim brushed copper hands and a silent sweep quartz movement (AA battery included)."
      },
      {
        id: "clock-wood",
        name: "Concrete Wall Clock — Oak",
        price: 85.99,
        category: "clocks",
        badge: "New In",
        badgeType: "new",
        image: "images/clock-wood.webp",
        size: "30cm Dia × 3cm D | 2.1kg",
        description: "The same solid concrete clock dial paired with hands turned from natural English oak. Silent sweep quartz mechanism."
      },
      {
        id: "planter-hex",
        name: "Hexagonal Planter",
        price: 49.00,
        category: "clocks",
        badge: "Handmade",
        badgeType: "new",
        image: "images/hexagonal-concrete-planter-geometric.webp",
        size: "18cm W × 13cm H (Internal 14cm) | 1.6kg",
        description: "A chunky faceted vessel cast in pale natural concrete, each angled face catching light differently. Sealed interior safe for indoor plants and succulents."
      },
      {
        id: "planter",
        name: "Faceted Planter — Charcoal",
        price: 29.99,
        category: "clocks",
        badge: "Limited Stock",
        badgeType: "sale",
        image: "images/planter-geo.webp",
        size: "16cm W × 12cm H (Internal 12cm) | 1.2kg",
        description: "Faceted geometric planter finished in deep charcoal stone. Built-in drainage hole and matching concrete drainage dish included."
      },
      {
        id: "plant-pot-holder",
        name: "Concrete plant pot/ candle holder",
        price: 19.99,
        category: "clocks",
        badge: "Dual Purpose",
        badgeType: "new",
        image: "images/concrete-plant-pot-holder.webp",
        size: "11cm Dia × 10cm H (Internal 9cm) | 700g",
        description: "A handmade concrete vessel that works beautifully as both a plant pot (fits 9cm nursery pots) and a pillar candle holder."
      },
      {
        id: "holder",
        name: "Concrete Candle Holder",
        price: 20.99,
        category: "clocks",
        badge: "Minimalist",
        badgeType: "new",
        image: "images/candle.webp",
        size: "9cm Base Dia × 12cm H | 650g",
        description: "Hand-cast concrete taper candle holder with a heavy, weighted base that will never tip. Fits standard 22mm taper candles."
      },
      {
        id: "concrete-chopping-board",
        name: "Concrete Chopping Board",
        price: 21.99,
        category: "homeware",
        badge: "Artisan Kitchen",
        badgeType: "new",
        image: "images/concrete-chopping-board.webp",
        size: "30cm L × 20cm W × 1.8cm Thickness | 1.8kg",
        description: "Handmade ultra-smooth food-safe concrete serving board and platter. Sealed with natural beeswax and mineral oil. Features integrated solid brass hanging loop."
      },
      {
        id: "bundle",
        name: "The Complete Concreet Gift Set",
        price: 54.99,
        category: "giftsets",
        badge: "Save £6.97",
        badgeType: "sale",
        image: "images/gift-set.webp",
        size: "Luxury Rigid Concrete Gift Box | 2.4kg",
        description: "The ultimate concrete luxury experience. Contains our four signature items: Concrete Soy Candle (300g), Artisan Soap Bar, Reed Diffuser (150ml), and Botanical Lip Balm elegantly packaged in a rigid gift box with ribbon."
      },
      {
        id: "coffee-block-float",
        name: "The Floating Block Coffee Table",
        price: 895.00,
        category: "furniture",
        badge: "Signature Piece",
        badgeType: "new",
        image: "images/concrete-block-coffee-table-floating.webp",
        size: "120cm L × 80cm W × 38cm H | ~65kg",
        description: "A single monolithic block of storm-grey trowelled concrete supported by a hidden recessed pedestal base. Appears to levitate 1 inch above the floor."
      },
      {
        id: "coffee-rect",
        name: "The Low Slab Coffee Table",
        price: 449.00,
        category: "furniture",
        badge: "Best Seller",
        badgeType: "new",
        image: "images/concrete-coffee-table-candle-styling.webp",
        size: "110cm L × 60cm W × 25cm H | ~40kg",
        description: "Low-profile concrete coffee table that maintains sightlines across smaller rooms. Placed on a discreet recessed plinth."
      },
      {
        id: "coffee-grand-sq",
        name: "The Grand Square Coffee Table",
        price: 895.00,
        category: "furniture",
        badge: "For Larger Rooms",
        badgeType: "new",
        image: "images/large-concrete-coffee-table-luxury-room.webp",
        size: "120cm L × 120cm W × 40cm H | ~85kg",
        description: "Commanding square coffee table crafted in deep charcoal concrete. Designed as an architectural focal point for spacious living rooms."
      },
      {
        id: "coffee-drum-round",
        name: "The Round Drum Coffee Table",
        price: 895.00,
        category: "furniture",
        badge: "No Corners",
        badgeType: "new",
        image: "images/round-concrete-drum-coffee-table-living-room.jpg",
        secondaryImage: "images/round-concrete-coffee-table-colourful-rug.webp",
        size: "90cm Dia × 35cm H | ~55kg",
        description: "Seamless cylindrical concrete coffee table with zero sharp edges—ideal for high-traffic rooms and family homes."
      },
      {
        id: "dining-table",
        name: "Concrete Dining Table — Steel Base",
        price: 1195.00,
        category: "furniture",
        badge: "Commission Only",
        badgeType: "sale",
        image: "images/dining-table-steel.webp",
        size: "180cm L × 90cm W × 76cm H (Seats 6) | ~110kg",
        description: "Industrial luxury dining table with a 40mm thick hand-trowelled micro-concrete top supported by a heavy-gauge powder-coated black steel frame."
      },
      {
        id: "coffee-table-wood",
        name: "Concrete Coffee Table — Wood Base",
        price: 495.99,
        category: "furniture",
        badge: "Artisan Classic",
        badgeType: "new",
        image: "images/coffee-table-wood.webp",
        size: "90cm L × 50cm W × 42cm H | ~32kg",
        description: "Hand-cast polished pale concrete slab mounted on solid turned English oak legs. Perfect warm-meets-cool aesthetic."
      },
      {
        id: "coffee-table-round",
        name: "Round Concrete Coffee Table",
        price: 299.00,
        category: "furniture",
        badge: "Compact Living",
        badgeType: "new",
        image: "images/coffee-table-round.webp",
        size: "70cm Dia × 40cm H | ~24kg",
        description: "Polished circular concrete top resting on a tripod black steel base. Compact design for apartments and snug sitting rooms."
      },
      {
        id: "coffee-strata-tiered",
        name: "The Strata Dual-Tier Floating Coffee Table",
        price: 695.00,
        category: "furniture",
        badge: "New Design",
        badgeType: "new",
        image: "images/tiered-floating-concrete-coffee-table.jpg",
        size: "100cm × 100cm Base, 60cm × 60cm Tier | 35cm Total Height | ~42kg",
        description: "An architectural dual-tier floating coffee table featuring an elevated cantilevered square platform offset over a wide low-profile base. Built with a structural timber core and hand-trowelled in velvety, storm-grey microcement. Sealed for stain and heat resistance."
      },
      {
        id: "coffee-block-beige",
        name: "The Floating Block — Warm Sand Beige",
        price: 895.00,
        category: "furniture",
        badge: "Penthouse Edition",
        badgeType: "new",
        image: "images/floating-block-warm-beige.jpg",
        size: "120cm L × 80cm W × 38cm H | ~48kg",
        description: "A monolithic cantilevered coffee table hand-trowelled in warm sand beige Italian microcement. Featuring a deeply recessed hidden plinth, the architectural block appears to float effortlessly above the floor. Sealed with a 3-layer matte polyurethane nano-membrane for complete wine, coffee, and oil resistance."
      },
      {
        id: "coffee-cylinders-trio",
        name: "The Triptych Cylindrical Coffee Table Trio",
        price: 1650.00,
        category: "furniture",
        badge: "Architectural Trio",
        badgeType: "new",
        image: "images/cylindrical-coffee-tables-trio.jpg",
        size: "3-Piece Set: 105cm, 85cm & 60cm Diameters (30–42cm Heights) | ~92kg total",
        description: "A monumental 3-piece grouping of nesting cylindrical monoliths designed to anchor spacious living rooms. Hand-trowelled in graduated natural mineral tones (Cream Stone, Smoky Grey, and Warm Taupe). Seamless circular geometry with zero hard corners, hand-waxed and fully sealed."
      },
      {
        id: "coffee-rock-edge",
        name: "The Chiseled Rock-Face Coffee Table",
        price: 895.00,
        category: "furniture",
        badge: "Live Rock Edge",
        badgeType: "new",
        image: "images/chiseled-edge-coffee-table-living-room.jpg",
        size: "120cm L × 65cm W × 40cm H (70mm chiseled edge profile) | ~46kg",
        description: "An architectural microcement coffee table defined by a dramatic, hand-pitched natural rock-face perimeter paired with a silky smooth trowelled stone surface. Handcrafted in Gateshead, Tyne and Wear around an engineered lightweight structural core, offering real stone presence without excessive floor loading (~46kg). Finished with a commercial 3-layer polyurethane nano-membrane that resists red wine, espresso, and heat. Available on brushed industrial steel legs or matching monolithic chiseled stone block pedestals."
      },
      {
        id: "large-concrete-vase",
        name: "The Monumental Concrete Floor Vase",
        price: 495.00,
        category: "furniture",
        badge: "Architectural Sculpture",
        badgeType: "new",
        image: "images/monumental-concrete-urn-living-room.jpg",
        size: "100cm H × 55cm Max Dia (32cm Rim Dia) | ~34kg",
        description: "An arresting architectural statement floor vase inspired by ancient Mediterranean amphora vessels. Sculpted by hand in Gateshead, Tyne and Wear around an engineered composite structural core and finished in multi-pass weathered mineral microcement. Standing a full 1 metre tall with a dramatic 55cm shoulder silhouette and classical rolled lip, it commands attention in entrance halls, living room corners, and open-plan spaces. Sealed against moisture, making it suitable for tall dried botanicals, faux olive stems, or as a standalone architectural sculpture."
      },
      {
        id: "architectural-monolith",
        name: "The Architectural Monolith Coffee Table",
        price: 945.00,
        category: "furniture",
        badge: "New Design",
        badgeType: "new",
        image: "images/concrete-table-industrial-living-room.jpg",
        size: "130cm L × 90cm W × 36cm H | ~48kg",
        description: "A deep, low-profile concrete block coffee table featuring soft radius corners and a warm natural grey trowelled microcement finish. Engineered around a rigid structural timber core to appear like a solid block of quarried stone hovering 1 inch off the floor, without excessive floor weight (~48kg). Multi-layer satin polyurethane nano-seal makes it highly resistant to red wine, coffee, oils and heat."
      },
      {
        id: "industrial-dining-table",
        name: "Industrial Microcement Dining Table",
        price: 1350.00,
        category: "furniture",
        badge: "Popular Commission",
        badgeType: "new",
        image: "images/concrete-dining-table-industrial-kitchen.jpg",
        size: "200cm L × 100cm W × 76cm H (Seats 8-10) | ~95kg",
        description: "Full 8-seater concrete dining table with a thick hand-burnished grey microcement slab on welded industrial steel box legs. Commercial-grade food-safe polyurethane seal ensures it resists hot plates, wine, curries, and daily family dining without staining or etching."
      },
      {
        id: "sculptural-pedestal-round",
        name: "The Sculptural Pedestal Round Coffee Table",
        price: 995.00,
        category: "furniture",
        badge: "Live Rock Edge",
        badgeType: "new",
        image: "images/pedestal-rock-edge-coffee-table.jpg",
        secondaryImage: "images/pedestal-coffee-table-timber-top.jpg",
        size: "110cm Dia × 42cm H (70mm chiseled edge slab) | ~54kg",
        description: "A monumental circular coffee table marrying a raw hand-chiseled rock edge with a classical flared architectural pedestal base. Handcrafted in Gateshead, Tyne and Wear from multi-pass microcement over an engineered structural core. Features an ultra-durable commercial matte polyurethane seal resistant to wine, hot coffee, and spills. Also available with an optional live-edge rustic solid burl timber top."
      }
    ],
    bundle: {
      name: "The Complete Concreet Gift Set",
      description: "All four pieces. One beautiful concrete gift box. Perfect for birthdays, anniversaries, and people who deserve something genuinely special.",
      price: 54.99,
      saving: "Save £6.97 — Free Gift Wrapping Included"
    }
  },

  furniture: {
    hero: {
      badge: "Made to order · North East England",
      heading: "Concrete furniture, cast for one room only.",
      subheading: "Solid, hand-trowelled tables with a surface no two of which are ever the same. We build to the dimensions of your room, not to a warehouse size chart.",
      bgImage: "images/large-concrete-coffee-table-luxury-room.webp"
    },
    homeware: [
      {
        id: "planter-hex",
        name: "Hexagonal Planter",
        price: 49.00,
        badge: "Handmade",
        badgeType: "new",
        image: "images/hexagonal-concrete-planter-geometric.webp",
        description: "A chunky faceted vessel cast in pale natural concrete, each angled face catching the light differently as you move past it. The surface is left raw and lightly pitted. Approx. 18cm across, 13cm tall. No drainage hole, so it's safe on furniture — we'll drill one on request."
      },
      {
        id: "bowl-large",
        name: "Display Bowl — Cream",
        price: 44.99,
        badge: "Best Seller",
        badgeType: "new",
        image: "images/bowl-display.webp",
        description: "Wide, shallow and deceptively simple. The outside keeps the sandy texture of raw cast concrete while the inside is polished smooth to a warm cream, so the two surfaces catch light completely differently across a day. Approx. 22cm diameter, 7cm deep."
      },
      {
        id: "clock-copper",
        name: "Concrete Wall Clock — Copper",
        price: 85.99,
        badge: "Gift Idea",
        badgeType: "new",
        image: "images/clock-copper.webp",
        description: "A solid concrete face with the hour markers recessed into the surface rather than printed on it, so it reads as one piece of stone from across the room. Slim brushed copper hands. Approx. 30cm diameter, silent sweep movement, one AA battery."
      },
      {
        id: "clock-wood",
        name: "Concrete Wall Clock — Oak",
        price: 85.99,
        badge: "New In",
        badgeType: "new",
        image: "images/clock-wood.webp",
        description: "The same concrete face with hands turned from natural oak — a noticeably softer thing in a room, sitting more comfortably alongside wooden floors than the copper does. Approx. 30cm diameter, silent sweep movement, one AA battery."
      },
      {
        id: "bowl-grey",
        name: "Decorative Bowl — Grey",
        price: 34.99,
        badge: "",
        badgeType: "",
        image: "images/bowl-grey.webp",
        description: "The smaller, darker cousin of the cream bowl, and the one that tends to end up by the front door. Deep enough to swallow keys and coins without anything sliding back out, with a smooth interior that won't scratch a watch. Approx. 15cm diameter."
      },
      {
        id: "bowl-deep",
        name: "Deep Set Bowl",
        price: 39.99,
        badge: "Gift Idea",
        badgeType: "new",
        image: "images/bowl-set.webp",
        description: "A taller profile with real capacity behind it — this is the one that works as an actual fruit bowl rather than an ornament that occasionally holds fruit. Heavy enough that it doesn't shift when you dig about in it. Approx. 20cm diameter, 11cm deep."
      },
      {
        id: "planter",
        name: "Faceted Planter — Charcoal",
        price: 29.99,
        badge: "Limited Stock",
        badgeType: "sale",
        image: "images/planter-geo.webp",
        description: "The darker, more angular planter in the range — cut into sharp facets and finished almost black, which makes the green of whatever you put in it look twice as green. Approx. 16cm across, 12cm tall. Drainage hole included."
      },
      {
        id: "bowl-offset",
        name: "Handmade Concrete Bowl",
        price: 34.99,
        badge: "Sculptural",
        badgeType: "new",
        image: "images/concrete-bowl-offset.jpg",
        description: "A unique sculptural concrete bowl featuring an offset center design. Hand-cast and finished, perfect as an eye-catching key dish or modern mantelpiece accent."
      },
      {
        id: "bowl-set",
        name: "Concrete Bowl Set",
        price: 49.99,
        badge: "Nesting Set",
        badgeType: "new",
        image: "images/concrete-bowl-set.jpg",
        description: "A set of three hand-cast concrete nesting bowls of varying sizes and tones. Highly tactile and sculptural, suitable as a decorative collection or organizing dishes."
      },
      {
        id: "bowl-mini",
        name: "Mini Concrete Bowl",
        price: 18.99,
        badge: "New In",
        badgeType: "new",
        image: "images/concrete-bowl-mini.webp",
        description: "A small, versatile concrete bowl perfect for storing rings, small trinkets, or keys. Minimalist and beautifully weighted with a smooth interior finish."
      },
      {
        id: "concrete-chopping-board",
        name: "Concrete Chopping Board",
        price: 21.99,
        badge: "New In",
        badgeType: "new",
        image: "images/concrete-chopping-board.webp",
        description: "A handmade concrete chopping board / serving board, beautifully crafted in the UK."
      }
    ],
    tables: [
      {
        id: "coffee-strata-tiered",
        name: "The Strata Dual-Tier",
        price: 695.00,
        badge: "New Release",
        badgeType: "new",
        image: "images/tiered-floating-concrete-coffee-table.jpg",
        description: "An architectural two-tier floating coffee table with an elevated cantilevered square tier offset over an expansive low-profile square base. Built around an engineered structural timber core and hand-trowelled in velvety storm-grey microcement. 100×100cm base, 60×60cm upper tier, 35cm high as shown. 4–6 weeks."
      },
      {
        id: "coffee-block-float",
        name: "The Floating Block",
        price: 895.00,
        badge: "Signature Piece",
        badgeType: "new",
        image: "images/concrete-block-coffee-table-floating.webp",
        description: "A single deep block of storm-grey concrete on a base set well inside its own footprint — so from any seated angle the plinth vanishes and the whole thing reads as solid mass hovering an inch off the floor. 120×80×38cm as shown, made to any size. 4–6 weeks."
      },
      {
        id: "coffee-grand-sq",
        name: "The Grand Square",
        price: 895.00,
        badge: "For Larger Rooms",
        badgeType: "new",
        image: "images/large-concrete-coffee-table-luxury-room.webp",
        description: "Built for the rooms that swallow ordinary furniture whole. A metre and a bit square in our deepest charcoal, it reads as architecture rather than furniture and gives a big wrap-around sofa something to gather round. 120×120×40cm as shown. 4–6 weeks."
      },
      {
        id: "coffee-drum-round",
        name: "The Round Drum",
        price: 895.00,
        badge: "No Corners",
        badgeType: "new",
        image: "images/round-concrete-drum-coffee-table-living-room.jpg",
        secondaryImage: "images/round-concrete-coffee-table-colourful-rug.webp",
        description: "One continuous cylinder — no legs, no frame, no edges. In a bay window or a narrow through-lounge, losing the corners changes how the room feels to walk through, and with small children it's the one we recommend without hesitation. 90cm across, 35cm high as shown."
      },
      {
        id: "coffee-rect",
        name: "The Low Slab",
        price: 449.00,
        badge: "Best Seller",
        badgeType: "new",
        image: "images/concrete-coffee-table-candle-styling.webp",
        description: "The same hovering silhouette drawn at half the height. At 25cm it sits below the seat line of most sofas, so your eye passes straight over it and the room stays open — our first suggestion for smaller front rooms and flats. 110×60×25cm as shown."
      },
      {
        id: "dining-table",
        name: "Concrete Dining Table — Steel Base",
        price: 1195.00,
        badge: "Commission Only",
        badgeType: "sale",
        image: "images/dining-table-steel.webp",
        description: "A hand-trowelled concrete top on a spare black steel frame, sealed harder than the coffee tables because a dining table takes daily wine, oil and hot plates. 180×90cm seats six comfortably; any length to 300cm, with benches to match. 4–6 weeks."
      },
      {
        id: "coffee-block-beige",
        name: "The Floating Block — Warm Sand Beige",
        price: 895.00,
        badge: "Penthouse Edition",
        badgeType: "new",
        image: "images/floating-block-warm-beige.jpg",
        description: "A monumental floating block hand-trowelled in warm Mediterranean sand beige microcement. Engineered with a hidden shadow plinth so the solid volume reads as hovering weightlessly 1 inch off your floor. Sealed with a 3-layer velvet matte nano-membrane for real living. 120×80×38cm as shown, made to any dimension. 4–6 weeks."
      },
      {
        id: "coffee-cylinders-trio",
        name: "The Triptych Cylindrical Trio",
        price: 1650.00,
        badge: "Architectural Trio",
        badgeType: "new",
        image: "images/cylindrical-coffee-tables-trio.jpg",
        description: "An architectural cluster of three graduated monolithic cylinders (105cm, 85cm, and 60cm diameters at staggered 42cm, 36cm, and 30cm heights). Hand-trowelled in tonal Cream Stone, Smoky Grey, and Warm Taupe. Fluid, organic arrangement with zero sharp edges. Complete 3-piece commission, or enquire for single cylinders. 4–6 weeks."
      },
      {
        id: "coffee-rock-edge",
        name: "The Chiseled Rock-Face Coffee Table",
        price: 895.00,
        badge: "Live Rock Edge",
        badgeType: "new",
        image: "images/chiseled-edge-coffee-table-living-room.jpg",
        description: "An authentic, hand-chiseled rock edge perimeter contrasting with a silky smooth trowelled microcement top. Hand-pitched in our Gateshead workshop. Standard 120×65×40cm with 70mm thick edge profile, or made to measure. Choice of brushed industrial metal legs or monolithic chiseled stone block pedestals. Triple polyurethane sealed. 4–6 weeks."
      },
      {
        id: "large-concrete-vase",
        name: "The Monumental Concrete Floor Vase",
        price: 495.00,
        badge: "Architectural Sculpture",
        badgeType: "new",
        image: "images/monumental-concrete-urn-living-room.jpg",
        description: "A monumental 1-metre tall Mediterranean amphora floor vase sculpted by hand in Gateshead, Tyne and Wear. Multi-pass weathered mineral microcement over an engineered structural core (~34kg). Sealed against moisture. 4–6 weeks."
      },
      {
        id: "architectural-monolith",
        name: "The Architectural Monolith Coffee Table",
        price: 945.00,
        badge: "New Design",
        badgeType: "new",
        image: "images/concrete-table-industrial-living-room.jpg",
        description: "A deep, low-profile concrete block coffee table featuring soft radius corners and a warm natural grey trowelled microcement finish. Engineered around a rigid structural timber core to appear like a solid block of quarried stone hovering 1 inch off the floor (~48kg). Multi-layer satin polyurethane nano-seal makes it completely stain and spill proof. 130×90×36cm, bespoke sizes available. 4–6 weeks."
      },
      {
        id: "industrial-dining-table",
        name: "Industrial Microcement Dining Table",
        price: 1350.00,
        badge: "Popular Commission",
        badgeType: "new",
        image: "images/concrete-dining-table-industrial-kitchen.jpg",
        description: "Full 8-seater concrete dining table with a thick hand-burnished grey microcement slab on welded industrial steel box legs. Commercial-grade food-safe polyurethane seal ensures it resists hot plates, wine, curries, and daily family dining without staining or etching. 200×100×76cm (Seats 8-10). 4–6 weeks."
      },
      {
        id: "sculptural-pedestal-round",
        name: "The Sculptural Pedestal Round Coffee Table",
        price: 995.00,
        badge: "Live Rock Edge",
        badgeType: "new",
        image: "images/pedestal-rock-edge-coffee-table.jpg",
        secondaryImage: "images/pedestal-coffee-table-timber-top.jpg",
        description: "A monumental circular coffee table marrying a raw hand-chiseled rock edge with a classical flared architectural pedestal base. Handcrafted in Gateshead, Tyne and Wear from multi-pass microcement over an engineered structural core (~54kg). Features a stain and spill-proof polyurethane shield. Also available with an optional live-edge rustic solid burl timber top. 110cm diameter × 42cm height. 4–6 weeks."
      }
    ]
  }

};
