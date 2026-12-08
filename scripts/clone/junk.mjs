// The single accessory and wrong-category filter, shared by compact.mjs and
// prefilter.mjs. Phrase based only.
//
// ─── READ THIS BEFORE A NEW CATEGORY'S FETCH ─────────────────────────────────
// The lists are now validated against waves 1 to 3 of this site, which cost
// four separate bugs to do. THREE of the four were the same shape, and that
// shape is predictable from this file alone in about thirty seconds:
//
//   A PRODUCT CLASS WHOSE OWN NAME CONTAINS A WORD SOME LIST HERE REJECTS.
//
//   KVM is Keyboard Video Mouse        -> "keyboard" and "laptop" rejected it,
//                                         45 of 47 real switches destroyed.
//   A surge protector IS a power strip -> "power strip" rejected it, 77 drops
//                                         and all five pools emptied.
//   A docking station is a laptop dock -> "laptop" would have rejected it.
//
// So before `fetch.mjs` on any wave with a product type this file has not met:
//   a. Write down what the class is literally called, expanded.
//   b. Grep this file for each of those words.
//   c. Any hit is the bug. Add a junkProfile BEFORE fetching, not after.
//
// A profile may carry its own WRONG_CATEGORY list rather than inheriting from
// the real category, which is what makes the fix possible. A profile key must
// also appear in ACCESSORY_EXEMPT, even as an empty array, or junkReason will
// not recognise it at all.
//
// An over-filtered pool and a thin market print the SAME item count, so the
// count never tells you. Print junkReason per candidate.
//
// ─── READ THIS BEFORE ADDING A PHRASE ────────────────────────────────────────
// Every costly mistake on the predecessor site came from a phrase that looked
// obviously safe, and so did ours. The procedure is fixed and not optional:
//
//   1. Prefer the narrowest phrase that does the job. "remote" would one day
//      drop a real TV that ships one; "replacement remote" cannot.
//   2. Test the candidate against EVERY title the filter currently keeps, not
//      against a guess. Required result: catches every accessory you are
//      targeting, matches zero real products.
//   3. Diff old against new junkReason over the whole corpus and state the
//      number. "3,682 candidates, 0 verdicts changed" is what a safe category
//      change looks like.
//
// The pattern that holds across categories: a phrase naming a thing the product
// HAS, or a thing it converts into, always matches real products. A phrase
// naming a connector spec, a pin count, or "only", "without" and "replacement"
// almost never does. Reach for the second kind. "with remote" is a real TV
// feature; "remote only" is a spare part.
//
// The best phrase shape found on this site is a product DECLARING IT IS NOT THE
// PRODUCT in its own title: "non-heated" on a blanket, in an electric blanket
// pool. One hit in 96 items, zero risk. Look for that first in any category
// whose real product has an obvious unpowered or decorative twin.
//
// A phrase cannot reach a term the title interpolates. "replacement battery
// for" could not catch "Replacement UPS Battery for APC", because the product
// name sits inside the phrase. When a phrase fails on an obvious accessory,
// check for interpolation before you widen it, and pick a fragment the split
// cannot break: "ah replacement" caught all three cells and nothing else.
//
// SCOPE a phrase to a profile whenever the word is a real product elsewhere on
// this site. Light-fixture terms are junk in a motion sensor pool and products
// in home-appliances. "hdmi switch" is junk everywhere except the kvm profile.
// Tested and REJECTED, because they matched real products: "lumens" and "lm,"
// (dozens of real projectors), bare "no drill" (an install claim a real battery
// doorbell could make), bare "ceiling mount" (four real projectors list ceiling
// mounting as a feature they have).
//
// Some product-class lines CANNOT be drawn by a phrase and belong in the
// writer's brief instead: a plain power strip against a surge protector (the
// test is a joule rating), a plain HDMI switch against a KVM, a 50x60 heated
// throw which is right for a recliner guide and wrong for a queen bed guide.
// When you loosen the filter to rescue a class, write down what the writer now
// has to reject by hand.
//
// Before the first wave, run Stage A, print junkReason per candidate for every
// pool, and read the KEPT titles as well as the dropped ones. A thin pool and
// an over-filtered pool look identical in the item count.

// Phrases that make an item the real product whatever else the title says.
// Checked first, because a product that names the accessory it replaces or
// ships with reads exactly like that accessory.
const DEFINITELY_A_PRODUCT = [
  "with remote included",
  "includes carrying case",
];

// Not the product, however the title is worded. Applied to every category and
// deliberately NOT to a category where these ARE the product, which is what the
// per-category exemptions below are for.
const NOT_A_PRODUCT = [
  // Protection and carry. None of these has the device in the box.
  "screen protector", "tempered glass", "carrying case only", "case only",
  "hard shell case", "travel case for", "sleeve for", "dust cover for",
  "skin for", "decal", "wall mount bracket", "mounting bracket",
  // Cables, adapters and power. "with power adapter" is a real feature, so the
  // phrases name the part sold alone.
  "replacement power supply", "replacement power cord", "replacement adapter",
  "charging cable only", "cable only", "ac adapter for", "charger for",
  "power strip", "extension cord", "wall plate",
  // Spare parts and consumables. A product legitimately says "HEPA filter";
  // only "replacement filter" and "filter for" name the part sold alone.
  "replacement filter", "filter for", "replacement brush", "brush roll for",
  "replacement battery for", "replacement remote", "remote only", "remote replacement",
  "replacement gasket", "replacement carafe", "replacement basket", "replacement blade",
  "replacement lid", "spare parts", "repair kit", "replacement pad",
  // Controls and connectors. No real product title names its own pin count.
  "5 pin", "5-pin", "4 pin", "4-pin", "handset", "hand control",
  // Media, software and services. These match a search for the device and are
  // never the device.
  "user manual", "instruction book", "activation card", "gift card",
  // Wave 6: the smart home hub pools returned six Kindle and paperback guides,
  // because a book about a hub is titled after the hub. Tested over all 2,004
  // kept titles of the whole corpus: 4 hits for "user guide" and 2 for "for
  // beginners 20", every one a book, zero real products. "for beginners 20"
  // carries the year on purpose: a bare "for beginners" is a real product's
  // marketing.
  "user guide", "for beginners 20",
  "subscription card", "license key", "software only",
  // Furniture and fixtures that a device search returns.
  "tv stand", "monitor arm", "monitor stand", "laptop stand", "desk pad",
  "cleaning kit", "cleaning cloth",

  // ── Added 2026-12-04, wave 1, tested against the 806 kept titles of the
  // wave 1 corpus. Every phrase below matched accessories only and zero real
  // products. See docs/WAVE-STATE.md for the verdicts-changed count.

  // Doorbell mounting hardware. The video doorbell pools are half mounts: the
  // keyword "doorbell" is in every one of their titles, so only the mount word
  // separates them. "wall mount" is a real doorbell feature, hence the noun.
  "doorbell mount", "adhesive mount", "mount for ring", "mount compatible with",
  // Doorbell power and chime parts, sold without a camera.
  "doorbell power supply", "hardwired power transformer", "doorbell extender",
  "door chime kit",
  // Projector hardware. NOT the bare "ceiling mount": that matched four real
  // projectors (ViewSonic LS740HD, HAPPRUN 3000 ANSI and others) whose titles
  // list ceiling mounting as a feature they have. The noun must be present.
  "projector ceiling mount", "projector mount",
  // Projection screens. A screen is the single largest false pool here: every
  // item returned for a 120 inch screen topic was a screen, not a projector.
  "projector screen", "projection screen", "alr screen",
  // HDMI plumbing returned by AV receiver searches. None of these has an
  // amplifier in it, and an AV receiver never titles itself a switch or an
  // emulator.
  "edid emulator", "hdmi switch", "hdmi extender", "hdmi transmitter",
  // Second pass, same day: the AV receiver pool still held two AV Access boxes
  // after the first pass, because neither says "HDMI extender". They are a KVM
  // extender and an eARC audio extender. "extender over cat" names the Cat5e
  // run that no receiver, speaker or projector has; "kvm extender" names a
  // product class we do not rank.
  "kvm extender", "extender over cat",
  // Third pass, wave 2 follow-up. A fresh search on an exhausted AV receiver
  // pool returned HDMI plumbing that the earlier phrases could not reach,
  // because the titles interpolate the version: "HDMI 2.1 Switch" is not
  // "hdmi switch". Same shape as the UPS battery that defeated "replacement
  // battery for". TESTED AND REJECTED: "hdmi splitter" (four real USB-C docks
  // advertise an HDMI splitter function), "hdmi cable" (31 real KVM switches
  // ship cables) and "in 1 out" (20 real KVMs describe their ports that way).
  "audio extractor", "hdmi 2.1 switch", "splitter 1 in 2 out", "hdmi 2.1 cable",
  // Bluetooth dongles returned by receiver searches. A real receiver says
  // "with Bluetooth"; these say they are the Bluetooth part.
  "bluetooth receiver for", "bluetooth adapter for", "rca to bluetooth",
  // Books. They match the device keyword exactly and are never the device.
  "handbook", "buyers guide", "buyer's guide",

  // ── Added wave 2, tested against the 1,427 kept titles then in the corpus.
  // Decorative ceiling lights that answer a projector search. 19 of the 100
  // items in wave 2's portable-projector pools were these. A video projector
  // never calls itself a galaxy or star projector.
  "galaxy projector", "star projector", "planetarium", "astronaut galaxy",
  // The sensor head sold on its own to repair a security light. Narrow on
  // purpose: "motion sensor" alone is the product class.
  "replacement motion sensor", "replacement motion detector",

  // ── Added wave 3, tested against the 2,123 kept titles then in the corpus.
  // Spare UPS batteries. The inherited "replacement battery for" could not
  // reach them because the titles put the product name in the middle:
  // "Replacement UPS Battery for APC". These four match the three Mighty Max
  // cells and the RBC4 pack and zero real units.
  "ah replacement", "compatible battery replacement",
  "replacement ups battery", "replacement for apc",
  // Wave 3: a battery sold to go INSIDE or ALONGSIDE the product. An extended
  // battery module bolts onto a rack UPS and a standby AGM battery feeds a
  // sump pump backup; neither is the product a reader is choosing between.
  // Both matched 2 and 1 items and zero real units.
  "battery module", "standby battery for",
  // A blanket that labels itself Non-Heated in its own title, which is the
  // single cleanest junk phrase found on this site so far: the product states
  // that it is not the product. One hit in 96 electric blanket items.
  "non-heated", "non heated",

  // ── Added wave 4, tested against the 1,597 kept titles of the corpus after
  // the wave 4 fetch. Every phrase below matched accessories only and zero
  // real products, corpus wide. Counts are hits at the time of adding.
  //
  // In-flight audio adapters. The wired headphone pools for the armrest-jack
  // topics came back mostly adapters, because the keyword was adapter shaped.
  // NOT the bare "airplane adapter": "ANC Travel Headphones with Airplane
  // Adapter" is a real Avantree headphone. The noun must be present. 6 and 2.
  "headphone adapter", "jack converter",
  // A wireless audio dongle answering a wired headphone search. 1.
  "bluetooth transmitter",
  // Mop fluid sold by the gallon, including one Roborock branded bottle. A
  // robot mop never titles itself a solution. 2.
  "floor cleaning solution",
  // Bare M.2 heatsinks, covers and coolers with no drive in the box. These are
  // safe only because a real drive writes "with Heatsink" or "w/Heatsink"
  // AFTER the word SSD: "Samsung 990 PRO w/Heatsink SSD 2TB" and "SSD for PS5
  // with Heatsink" match none of these. 13, 3, 4 and 6.
  "ssd heatsink", "m.2 heatsink", "heatsink cooler", "ssd cooler",
  // A camera worn on the animal, answering a pet camera search. 2.
  "collar camera",
  // A coffee maker, a griddle and a toaster bolted together, returned by
  // toaster oven searches. Four Nostalgia variants, zero real ovens. 4.
  "breakfast station",
  // A bare Breville pan, and a dedicated pizza machine. NOT the bare "pizza
  // maker": "Hamilton Beach Countertop Toaster Oven & Pizza Maker" is a real
  // toaster oven, and so are three of that phrase's five hits. 1 and 1.
  "pizza pan", "pizza maker machine",
  // Robot mop consumables. The broadening searches for brand diversity pulled
  // in whole racks of these. NOT the bare "mop pad": its 24 hits include real
  // iRobot Roomba Combo units. The directional "for" is what makes the phrase
  // safe, which is the same shape as "replacement filter" against "HEPA
  // filter". 12, 2, 2, 1, 3 and 1.
  "mop pads for", "mop cloths for", "pad plate", "multi-surface solution",
  "replacement parts", "accessories kit for",
  // An electronic treat toy with no camera in it, answering a treat dispenser
  // search. NOT the bare "pet feeder": an Arenti and two SKYMEE feeders carry
  // a real 1080p camera and are legitimate candidates. 1.
  "puzzle feeder",
  // Under-desk cable trays that advertise hanging a surge protector. 2.
  "cable management tray",
  // An industrial camera memory card answering an NVMe search. 1.
  "cfexpress",
  //
  // TESTED AND REJECTED this wave, because each matched real products. Kept
  // here because the rejects are the more useful half of a phrase pass:
  //   "ear pads"          the beyerdynamic DT 770 PRO, twice. A real
  //                       headphone advertises its ear pads.
  //   "crumb tray"        five real toaster ovens. Same shape.
  //   "baking pan"        three real toaster ovens, plus one real Breville
  //                       pan that now needs a different catch.
  //   "pet feeder"        an Arenti cat feeder WITH a 2K camera, which is a
  //                       legitimate candidate for the treat dispenser guides.
  //   "ssd enclosure",    a real Avoety NVMe drive and two real docks.
  //   "nvme enclosure"
  //   "thermal pad"       matched no real product, but it names a thing a
  //                       drive can ship with, which is the shape that has
  //                       cost this project every time. The four heatsink
  //                       phrases above cover the same items.
  //   "male to 3.5mm      a clean connector spec, but every hit is already
  //    female"            caught by "headphone adapter". Narrowest wins.
  // Zero hits and so not added: "spin mop", "mop bucket", "mop pads for",
  // "pizza stone", "oven rack", "m.2 adapter", "replacement ear",
  // "headphone stand".
];

// The real product, but from a different category than the guide. One list per
// category, kept deliberately short: a term is only here when it names a
// product the guide can never legitimately rank.
//
// These lists are the least validated part of this file. An electronics
// category boundary is softer than a furniture one: a soundbar is a speaker, a
// NAS is a computer, a robot vacuum is both a smart home device and an
// appliance. Expect to move terms between these lists after reading the first
// corpus, and expect some topics to need a junkProfile rather than a category.
const WRONG_CATEGORY = {
  // ── Profile lists. A profile named here uses this instead of inheriting. ──
  // A KVM switch shares a keyboard, a mouse and a monitor between computers,
  // so none of those three words can disqualify it. What it is never is an
  // audio or appliance product, and never a bare cable or dock.
  "kvm": [
    "soundbar", "wireless earbuds", "smart tv", "projector",
    "air purifier", "air fryer", "blender", "robot vacuum", "video doorbell",
  ],
  // A motion sensor reports movement to a hub or an alarm. A motion sensor
  // LIGHT is a light fixture, and wave 2 found whole pools of them: the
  // for-hallway-lights pools were 100 percent fixtures. Every term here names
  // a luminaire, never a sensor. NOT tested as a global phrase, because
  // "ceiling light" and "garage light" belong in their own categories, and NOT
  // including "lumens" or "lm," which match real projectors.
  // A streaming device pool is the accessory aisle for the four devices it
  // holds. Every phrase below was tested against all 88 kept titles of the
  // wave 7 streaming pools and hit off-class items only. REJECTED there:
  // "screencast", which matched the H96MAX, a real Android stick that lists
  // screencasting as a feature it has. NOT present, and it cannot be: "smart
  // tv", because half of these sticks sell themselves as the thing that turns
  // a TV into a smart TV, so the televisions in these pools are the writer's
  // hand rejection and are named as such in the brief.
  "streaming-device": [
    // Casting receivers. An AirPlay or Miracast dongle has no apps and no
    // platform: it mirrors a phone. Real product, different class.
    "screen mirroring", "display adapter", "display dongle", "anycast",
    // Capture hardware goes the other way down the cable.
    "capture card", "video capture", "video streaming hdmi device", "streameez",
    // Remotes, cases, mounts and power leads for the devices themselves.
    "universal remote", "remote control replacement", "replacement tv remote",
    // Second pass, found by writer C: four accessories sat in the under-30
    // pool, where they are the difference between a lineup and a skip, because
    // none of the first-pass phrases reaches the way these title themselves.
    // "voice remote control" was TESTED AND REJECTED: it matches the ONN, the
    // Xiaomi Mi TV Stick and two Android sticks, all real, which name the
    // remote they ship with. The phrases that work name the direction of the
    // compatibility instead: a remote FOR a device is not the device.
    "remote control for", "voice replacement", "cover for", "6-device",
    "backlit voice remote", "replacement voice remote", "remote fit for",
    "mounting kit",
    // TESTED AND REJECTED in the same pass: "ir extender", which matched
    // "Fire TV Cube with Amazon IR Extender Cable", a real Cube bundle.
    "remote cover", "silicone case", "usb power cable", "power supply cable",
    "otg cable", "device holder", "totalmount", "universal mount",
    "mount for apple", "cables & adapters",
    // Cables. NOT a bare "hdmi cable": three real Roku players ship one and
    // say so in the title. "braided" catches all three cables in the corpus.
    "braided", "ultra high speed hdmi", "usb c to hdmi",
    // Televisions. The Apple-shaped keyword retry pulled in three Roku TV sets,
    // and their titles read almost exactly like a stick's. "smart tv" cannot be
    // the phrase, so the panel words are: both of these hit the same three sets
    // and no real device. The writer still rejects any that get through.
    "television", "flat screen",
    // AUDIO streamers. A WiiM, a Sonos Port or an iEAST is a real product that
    // streams to a stereo and never to a TV. "siri remote" was TESTED AND
    // REJECTED: the real Apple TV 4K names the Siri Remote in its own title.
    "music streamer", "your stereo", "audio receiver", "streaming component",
    "apple tv siri remote", "carplay",
    // Network hardware a streaming search returns.
    "ethernet adapter for", "to ethernet", "mobile hotspot", "wifi extender",
    // Other Apple and Amazon hardware, which these keywords pull in by the
    // dozen because the brand matches.
    "macbook", "ipad", "airpods", "mac mini", "mini pc", "hd 8 tablet",
    "smart speaker", "selfie stick", "charging station",
    // Inherited from audio-video.
    "laptop", "desktop computer", "keyboard", "computer mouse",
    "wifi router", "mesh system", "external hard drive",
    "air purifier", "air fryer", "blender", "vacuum cleaner",
  ],
  // A laptop stand pool is three product classes wearing one keyword, and only
  // a dimension or a mechanism separates them. Every phrase below was tested
  // against all 97 kept titles of the wave 6 stand pools. REJECTED there:
  // "laptop table" (hit the real ElfAnt stand, whose title reads "Laptop
  // Tablet"), "standing desk converter" and "desk converter" (both hit the
  // real Urmust rotating stand), "printer stand" (hit the real GleYo stand)
  // and "monitor riser" (hit the WALI, which does state a laptop riser and is
  // the writer's call, not the filter's).
  "laptop-stand": [
    // Lap desks and bed tables. A padded board does not raise a screen, which
    // is the entire mechanism this category exists for. 16 hits on "lap desk"
    // alone, which is a sixth of the pool.
    "lap desk", "lap table", "bed desk", "bed table", "bed tray",
    "serving tray", "tv tray", "overbed", "rolling laptop",
    "rolling standing desk", "desktop riser sit stand",
    // Cooling pads. A powered pad is a product class this site already ranks in
    // 14 published laptop-cooling-pad guides, so one here both mis-sorts the
    // reader and collides with those lineups. "quiet fans" is needed as well
    // as "cooling pad": the YICOSUN calls itself a cooling STAND.
    "cooling pad", "quiet fans",
    // Vehicle mounts and a projector tripod, 1 hit each, all correct.
    "car mount", "truck laptop mount", "projector stand",
    // Inherited from computers-laptops, minus nothing: a stand names no
    // appliance.
    "soundbar", "wireless earbuds", "over ear headphones", "projector screen",
    "wifi router", "mesh wifi", "air purifier", "air fryer", "blender",
    "robot vacuum", "smart plug", "video doorbell",
  ],
  // A handheld vacuum pool inherits home-appliances minus "keyboard", for the
  // reason in the exemption above.
  "handheld-vacuum": [
    // A stick vacuum is not a handheld, and 8 are in these pools. One of the
    // eight is a 3-in-1 that converts, named stick first, and it goes with
    // them: the briefs note the loss. A pet hair removal TOOL is a lint brush.
    "stick vacuum", "hair removal tool",
    "laptop", "desktop computer", "soundbar", "wireless earbuds", "smart tv",
    "projector", "wifi router", "mesh wifi", "external hard drive",
    "air fryer", "blender", "coffee maker", "computer mouse",
  ],
  // An LED strip pool inherits smart-home minus "smart tv", because a TV
  // backlight strip names the set it sticks to.
  "led-strip-lights": [
    // A light BAR is a rigid fixture, not tape on a reel, and 6 are in these
    // pools including two Govee gaming bars. TESTED AND REJECTED: "shelf
    // light", which hit the real PAUTIX COB strip.
    "light bar",
    "laptop", "desktop computer", "soundbar", "wireless earbuds",
    "projector", "external hard drive", "air fryer", "blender",
    "robot vacuum", "keyboard", "computer mouse",
  ],
  // A mini PC pool is clean by the standards of this site: 135 distinct items
  // and six contaminants. Every phrase below tested against all 135 kept
  // titles. TESTED AND REJECTED: "vesa mount", which hit 8 items of which
  // SEVEN are real mini PCs advertising VESA mounting as a feature they have.
  // That is section 4b's rule exactly: a phrase naming a thing the product HAS
  // always matches real products. Also rejected: "bay nas", because the
  // AOOSTAR WTR PRO is a NAS-shaped mini PC and a legitimate candidate for the
  // home server guides. "nas storage" was rejected for the same reason on the
  // second try, because it hit the AOOSTAR too; "bay nas storage" matches the
  // Asustor's "2 Bay NAS Storage" and not the AOOSTAR's "4+2 Bay NAS Mini PC".
  "mini-pc": [
    "server rack", "dummy plug", "bay nas storage", "back-to-back",
    "wall mount or vesa", "smart tv box",
    // Inherited from computers-laptops.
    "soundbar", "wireless earbuds", "over ear headphones", "projector screen",
    "wifi router", "mesh wifi", "air purifier", "air fryer", "blender",
    "robot vacuum", "smart plug", "video doorbell",
  ],
  // A microwave pool is the accessory and cookware aisle, plus whatever the
  // modifier in the slug drags in. "quiet microwave" returned three novelty
  // COFFEE MUGS with the word quiet on them, which is wave 7's hiking-trousers
  // lesson arriving in a kitchen: a keyword carrying an adjective searches the
  // whole catalogue. All tested against the 107 kept titles.
  "microwave": [
    // Furniture a dorm microwave search returns.
    "fridge stand", "microwave stand", "microwave organizer",
    // Novelty goods the adjective pulled in, plus a book, a market report and
    // a music album titled Microwave Dreams.
    "coffee mug", "ceramic mug", "cookbook", "world outlook",
    "microwave dreams",
    // Cookware, which is the single largest false pool in this category.
    "splatter cover", "splatter guard",
    // Spare parts for the ovens themselves.
    "light bulb", "grease filter", "turntable motor",
    // Accessibility aids, found in the seniors-with-large-buttons pools where
    // they were four of the six under-cap items and so the difference between
    // a lineup and a skip: large-character stickers, a braille overlay for
    // appliance controls, a caregiver wrist pager and a toilet flush helper.
    // The modifier in the slug fetched the whole mobility-aid aisle.
    "character stickers", "control stickers", "wrist call", "flush assistant",
    // Inherited from kitchen-electronics. NOT "air fryer": a microwave with an
    // air fry mode is a real product here and the writer decides whether it is
    // primarily a microwave.
    "laptop", "desktop computer", "soundbar", "wireless earbuds", "smart tv",
    "projector", "wifi router", "mesh wifi", "external hard drive",
    "air purifier", "robot vacuum", "keyboard", "computer mouse",
  ],
  // A smoke detector pool is the cleanest of the three: 62 distinct items and
  // four contaminants, of which THREE are hidden cameras disguised as smoke
  // detectors. Ranking one of those would be both off class and, in a safety
  // category, materially misleading. All tested against the 62 kept titles.
  "smart-smoke-detector": [
    "nanny cam", "security camera", "detector camera", "air quality monitor",
    // Inherited from smart-home.
    "laptop", "desktop computer", "soundbar", "wireless earbuds", "smart tv",
    "projector", "external hard drive", "air fryer", "blender",
    "robot vacuum", "keyboard", "computer mouse",
  ],
  // A smart lock pool is the cleanest new category this site has fetched: 144
  // distinct items and five contaminants. Every phrase tested against all 144
  // kept titles. Not present because they matched NOTHING in this corpus, and
  // so would be untested guesses: "bike lock", "cabinet lock", "gun safe",
  // "strike plate", "key fob". Add them the day one appears.
  "smart-lock": [
    // Locks that are not door locks. Four padlocks, one of them a gym locker.
    "padlock", "locker lock",
    // A key safe holds a key beside the door and is not a lock.
    "lock box",
    // Weather shields and child guards that fit OVER a lock. Found by a Stage A
    // retry on retrofit keywords, which is where the accessory aisle for this
    // class lives: six of them, and in a renters cap they are the difference
    // between a lineup and a skip. All tested against the 152 kept titles.
    "lock cover", "flip-cover", "guard cover", "deadbolt cover",
    "childproof", "child proof",
    // An add-on keypad for a lock the reader already owns. Nuki labels it in
    // its own title, which is the shape worth reaching for.
    "smart home accessory",
    // A pair of fleece-lined hiking trousers, returned by the cold-weather
    // keyword. One hit, and a reminder that a keyword with a season in it
    // searches the whole catalogue.
    "hiking pants",
    // Inherited from smart-home. "keyboard" stays, because a keypad lock never
    // says keyboard, but note what is deliberately absent: nothing here names
    // a door, a bolt or a key.
    "laptop", "desktop computer", "soundbar", "wireless earbuds", "smart tv",
    "projector", "external hard drive", "air fryer", "blender",
    "robot vacuum", "keyboard", "computer mouse",
  ],
  // A smart home hub names in its own title every device class it controls:
  // "works with Alexa, smart plugs, robot vacuum, TV". Inheriting smart-home
  // would reject it on those words, so the list keeps only the classes a hub
  // is never itself. Note what is absent: "smart plug", "robot vacuum" and
  // "smart tv" cannot be here for that reason, so a smart plug returned by a
  // hub search is a hand reject named in the brief.
  "smart-home-hub": [
    "soundbar", "wireless earbuds", "air purifier", "air fryer", "blender",
    "coffee maker", "electric blanket", "projector",
    // Every phrase below tested against all 81 kept titles of the wave 6 hub
    // pools: zero real hubs hit by any of them.
    // The devices a hub controls, returned by a hub search because their own
    // titles say "hub required". That phrase is the best of them, 9 hits and
    // all nine a plug, bulb, button, siren or sensor: a product declaring in
    // its own title that it is not the product.
    "hub required", "smart plug", "smart outlet", "wifi outlet",
    "light bulbs", "smart dimmer", "smart switch", "smart button",
    "scene button", "smart siren", "door sensor", "window contact",
    "zigbee repeater", "starter kit",
    // USB radio coordinators. A stick has no processor and no automation
    // engine: it needs a computer, so it is not a hub.
    "dongle", "usb adapter", "usb stick", "z-stick", "zi-stick",
    // Speakers, clocks and displays. An Echo Hub wall panel is a legitimate
    // Matter controller and survives all of these on purpose; an Echo Dot sold
    // as a "compact smart speaker" and a Nest Mini do not.
    "smart speaker", "bluetooth speaker", "smart clock", "smart display",
    // Camera and alarm bases that call themselves a hub and control only
    // their own brand, plus a wall calendar that a hub search returns.
    "security camera", "alarm system", "ptz", "digital calendar",
  ],
  "motion-sensor": [
    "night light", "stair light", "ceiling light", "garage light",
    "closet light", "under cabinet", "cabinet lighting", "wall light",
    "puck light", "toilet bowl", "light switch", "floodlight", "flood light",
    "shop light", "deck/stair", "wall sconce",
    "soundbar", "wireless earbuds", "smart tv", "projector", "laptop",
    "air fryer", "blender", "robot vacuum",
  ],
  // A surge protector sits on a desk among computers and a home theatre rack,
  // so it names both. What it is never is the appliance plugged into it.
  "surge-protector": [
    "air purifier", "air fryer", "blender", "robot vacuum", "coffee maker",
    "electric blanket", "video doorbell", "soundbar",
    // Wave 4: the pools came back holding CyberPower and APC units that are a
    // UPS with surge protection built in. They are a product class this site
    // already ranks in 17 published ups-battery-backup guides, so ranking them
    // here would both mis-sort the reader and collide with those lineups.
    // Profile scoped and not global for exactly that reason: 50 and 25 hits
    // corpus wide, and all but a handful sit in the ups-battery-backup pools
    // where they ARE the product.
    "ups battery backup", "uninterruptible power",
  ],
  // Same reasoning: a dock names laptops, monitors, keyboards and card readers
  // because that is what it connects. It is still not an audio product.
  "docking-station": [
    "soundbar", "wireless earbuds", "smart tv", "projector",
    "air purifier", "air fryer", "blender", "robot vacuum", "video doorbell",
  ],

  // ── Wave 4 profiles. All five predicted from this file before the fetch, by
  // the thirty-second procedure at the top: write the class's full name, grep
  // this file, any hit is the bug. ─────────────────────────────────────────
  // A pair of wired headphones is sold to PC and laptop owners and its title
  // says so: "Wired Headphones with Mic for PC Laptop Computer" is the house
  // style of the whole class. The audio-video list rejects "laptop",
  // "keyboard" and "computer mouse", which is the KVM bug exactly. What a
  // headphone is never is an appliance or a network box. "smart tv" is NOT
  // here: "Wired Headphones for Smart TV" is a real product.
  "wired-headphones": [
    "wifi router", "mesh system", "mesh wifi", "external hard drive",
    "air purifier", "air fryer", "blender", "vacuum cleaner", "robot vacuum",
    "video doorbell",
    // Added after writer I reported that the under-200 pool held no wired
    // studio headphone: the pool was largely WIRELESS. This list had no
    // wireless term at all, which was a gap in the original profile. These are
    // real products and are junk only in a WIRED headphone pool, so they are
    // profile scoped and a later ANC or Bluetooth wave can rank them.
    // TESTED AND REJECTED as too broad: "bluetooth 5" (39 hits, mostly real
    // projectors and AV receivers) and "playtime" (20 hits across receivers).
    "bluetooth headphones", "wireless headphones", "wireless over ear",
    "wireless earbuds", "bone conduction", "active noise cancelling headphones",
  ],
  // An NVMe drive is sold as a laptop and desktop upgrade and titles itself
  // that way, and one of this wave's own topics is the laptop upgrade. The
  // networking-storage list rejects "laptop" and "keyboard"; both are removed
  // here. Storage terms were never rejected there, so nothing else changes.
  "nvme-ssd": [
    "soundbar", "wireless earbuds", "smart tv", "projector",
    "air purifier", "air fryer", "blender", "robot vacuum", "computer mouse",
  ],
  // The home-appliances list, which is where a robot mop belongs and which
  // does NOT reject "robot vacuum", plus the manual mops the pools returned.
  // A Shark steam mop and an O-Cedar flat mop are real products and the wrong
  // class: nothing drives itself. Profile scoped, because a future
  // home-appliances wave may well rank a steam mop on purpose. 2, 1 and 1.
  // A toaster oven is not a microwave, and the pools came back holding six
  // Toshiba and Galanz countertop microwaves. "microwave" cannot be global:
  // the Fosmon refrigerator surge protector lists the microwave it protects,
  // which is a real product in the surge-protector pools. Profile scoped, so
  // a later kitchen wave can still rank a microwave on purpose.
  "toaster-oven": [
    "laptop", "desktop computer", "soundbar", "wireless earbuds", "smart tv",
    "projector", "wifi router", "mesh wifi", "external hard drive",
    "air purifier", "robot vacuum", "keyboard", "computer mouse",
    "microwave",
  ],
  "robot-mop": [
    "laptop", "desktop computer", "soundbar", "wireless earbuds", "smart tv",
    "projector", "wifi router", "mesh wifi", "external hard drive",
    "air fryer", "blender", "coffee maker", "keyboard", "computer mouse",
    "steam mop", "flat mop", "spray mop",
  ],

  "audio-video": [
    "laptop", "desktop computer", "keyboard", "computer mouse",
    "wifi router", "mesh system", "external hard drive",
    "air purifier", "air fryer", "blender", "vacuum cleaner",
  ],
  "computers-laptops": [
    "soundbar", "wireless earbuds", "over ear headphones", "projector screen",
    "wifi router", "mesh wifi", "air purifier", "air fryer", "blender",
    "robot vacuum", "smart plug", "video doorbell",
  ],
  // External drives and NAS live here, so storage terms are not rejected.
  "networking-storage": [
    "laptop", "soundbar", "wireless earbuds", "smart tv", "projector",
    "air purifier", "air fryer", "blender", "robot vacuum",
    "keyboard", "computer mouse",
  ],
  // Robot vacuums sit in home-appliances, not here, so the term is rejected.
  "smart-home": [
    "laptop", "desktop computer", "soundbar", "wireless earbuds", "smart tv",
    "projector", "external hard drive", "air fryer", "blender",
    "robot vacuum", "keyboard", "computer mouse",
  ],
  // Robot vacuums, purifiers, fans, humidifiers and irons live here.
  "home-appliances": [
    "laptop", "desktop computer", "soundbar", "wireless earbuds", "smart tv",
    "projector", "wifi router", "mesh wifi", "external hard drive",
    "air fryer", "blender", "coffee maker", "keyboard", "computer mouse",
  ],
  "kitchen-electronics": [
    "laptop", "desktop computer", "soundbar", "wireless earbuds", "smart tv",
    "projector", "wifi router", "mesh wifi", "external hard drive",
    "air purifier", "robot vacuum", "keyboard", "computer mouse",
  ],
};

// Phrases from NOT_A_PRODUCT that one profile must not apply, because there the
// phrase names what the product is for rather than naming an accessory. Each
// entry here needs the same corpus test as a new phrase: state how many real
// products it recovers and how many accessories it lets back in.
//
// A junkProfile is a FILTER profile, not a site category. Set it on the topic
// and leave categorySlug on the real category. Use one when a topic's own
// products title themselves after the accessory they replace, which is the
// shape that cost the predecessor site a pool of real products.
const ACCESSORY_EXEMPT = {
  // A guide about laptop and monitor stands ranks the stand itself.
  "desk-accessories": ["laptop stand", "monitor stand", "monitor arm", "desk pad", "tv stand"],
  // A guide about cases or screen protectors ranks the case itself.
  "device-protection": ["screen protector", "tempered glass", "hard shell case", "sleeve for", "skin for", "decal", "dust cover for"],
  // A guide about cables, chargers or surge protection ranks the cable itself.
  "power-cables": ["power strip", "extension cord", "charger for", "ac adapter for", "cable only", "charging cable only", "wall plate"],
  // A guide about replacement filters ranks the filter itself.
  "filters-consumables": ["replacement filter", "filter for", "replacement brush", "brush roll for"],
  // A KVM switch IS a switch, and every real one names the keyboard and mouse
  // it shares. Added wave 2 after the inherited list dropped 45 of 47 real
  // switches. "hdmi switch" is exempt here and nowhere else.
  "kvm": ["hdmi switch"],
  // A motion sensor profile exists for its WRONG_CATEGORY list, not to exempt
  // anything, but the key must be present for the profile to be recognised.
  "motion-sensor": [],
  // A surge protector IS a power strip. Wave 3 found 77 of them dropped under
  // that global phrase, which emptied all five surge protector pools: two
  // reached one item and one reached zero. Same shape as the kvm bug, which is
  // why it was predicted from the phrase list before the fetch rather than
  // found in the counts afterwards. "extension cord" is exempt here too,
  // because a surge protected extension lead is the product.
  "surge-protector": ["power strip", "extension cord", "wall plate"],
  // A docking station is sold to laptop owners and its title says so, and it
  // legitimately names the ports and peripherals it adds.
  "docking-station": [],

  // ── Wave 4 profiles. ───────────────────────────────────────────────────────
  // A laptop cooling pad IS a laptop stand with fans in it, and the global
  // "laptop stand" phrase would reject the ones that say so. Same shape as the
  // surge protector against "power strip". The line a phrase CANNOT draw, and
  // which the brief must therefore carry: a passive riser with no fan is not a
  // cooling pad.
  "laptop-cooling-pad": ["laptop stand", "desk pad", "monitor stand"],
  // A robot mop exists for its WRONG_CATEGORY list, which it takes from
  // home-appliances rather than smart-home. Nearly every real one titles
  // itself "Robot Vacuum and Mop Combo", and smart-home rejects "robot
  // vacuum" on purpose because robot vacuums live in home-appliances. Left
  // alone this would have emptied all fourteen pools, which is the largest
  // collision predicted on this site so far.
  "robot-mop": [],
  // Both exist for their own WRONG_CATEGORY lists above, not to exempt
  // anything, but the key must be present or junkReason ignores the profile.
  "wired-headphones": [],
  "nvme-ssd": [],
  "toaster-oven": [],

  // ── Wave 6 profiles. ───────────────────────────────────────────────────────
  // A laptop stand IS the thing the global "laptop stand" phrase throws away,
  // and that phrase sits in NOT_A_PRODUCT because a device search returns desk
  // furniture. Predicted from the phrase list before the fetch, the third time
  // this site has done that (kvm found late, surge protector predicted). Real
  // riser titles also call themselves a monitor stand or riser and name the
  // desk pad they sit on, so those go too. The line a phrase CANNOT draw, and
  // which the brief must therefore carry: a monitor-only riser with no laptop
  // fit stated, and a cooling pad with fans, are both a different purchase
  // from a passive laptop riser.
  // "mount compatible with" is the tenth instance of 4b's one gate shape, found
  // in the drop reasons rather than the counts: it is a doorbell-mount phrase
  // and the house style of this whole class is "Notebook Riser, Laptop Mount
  // Compatible with Air, Pro, Dell, HP". It dropped 11 items across the wave 6
  // pools, including the BESIGN LS03, which is a real stand. Profile scoped,
  // because it still has to drop doorbell mounts everywhere else.
  "laptop-stand": ["laptop stand", "monitor stand", "monitor arm", "desk pad", "tv stand", "mount compatible with"],
  // A smart home hub exists for its WRONG_CATEGORY list, which has to keep
  // rejecting the appliances a hub's title lists as things it controls while
  // not rejecting the hub itself. The key must be present or the profile is
  // not recognised at all.
  "smart-home-hub": [],

  // ── Wave 7 profiles. ───────────────────────────────────────────────────────
  // Both exist for their own WRONG_CATEGORY lists. Note what is NOT in either,
  // and why, because each is a collision the lists would otherwise cause:
  // "smart tv" cannot filter a streaming device pool, since half of these
  // sticks sell themselves as the thing that turns a TV into a smart TV; and
  // "keyboard" stays out of the lock list because a keypad lock is one letter
  // away from it in a careless phrase.
  // Same shape as wave 6's "mount compatible with", and the eleventh instance of
  // it: "extension cord" is global because a lead sold alone is not a product,
  // and three REAL Roku players title themselves "with USB Extension Cord and
  // HDMI" because that is what is in the box. The Roku Ultra Ultimate, the
  // Ultra LT and the Premiere were all dropped by it. "hdmi extender" is NOT
  // exempt here: all three of its hits in these pools are genuine cables, and
  // no real stick calls itself an extender.
  "streaming-device": ["extension cord"],
  "smart-lock": [],

  // ── Wave 8 profiles. ───────────────────────────────────────────────────────
  // All three predicted from the phrase list BEFORE the fetch, and two of them
  // by the question wave 7 added to the procedure: not only what the class is
  // CALLED, but WHAT SHIPS IN ITS BOX. "mounting bracket" and "wall mount
  // bracket" are global, and a mini PC ships a VESA bracket and says so in its
  // own title, as does a smoke alarm with its mounting plate. Left alone this
  // is the Roku "extension cord" bug again.
  "mini-pc": ["mounting bracket", "wall mount bracket"],
  "smart-smoke-detector": ["mounting bracket", "wall mount bracket"],
  // A microwave is an oven, and "microwave" is already a reject term in the
  // toaster-oven profile with a comment saying it can never be global. This is
  // the later kitchen wave that comment anticipated.
  "microwave": [],

  // ── Wave 9 profiles. Both predicted from the phrase list before the fetch,
  // by both questions: what the class is CALLED and WHAT SHIPS IN ITS BOX.
  //
  // An LED strip kit ships an AC adapter, in-line connectors and mounting
  // clips, and its title says so. "mounting bracket", "ac adapter for" and
  // "extension cord" are all global, and "extension" is the word these kits
  // use for the extra strip you join on.
  "led-strip-lights": ["mounting bracket", "wall mount bracket", "ac adapter for", "extension cord"],
  // "smart tv" also has to go, and for the mirror image of the streaming
  // reason: a TV backlight strip is sold FOR a smart TV and says so, so the
  // Govee RGBIC backlight was dropped by the smart-home list. The streaming
  // profile cannot use the phrase because the sticks make a TV smart; this one
  // cannot use it because the strips stick to one.
  // A handheld vacuum ships a crevice tool, a brush head and a washable
  // filter, and the house style is "with HEPA filter for pet hair". That
  // contains the global phrase "filter for", which names a filter sold alone.
  // Same shape as the Roku "extension cord" bug: the bundle names the part.
  // "keyboard" is the one the box question did not reach, and it was the
  // biggest: a handheld vacuum advertises "for Desk, Keyboard, Car & Crumbs"
  // because a keyboard is what you point it at, and home-appliances rejects
  // the word. TEN real vacuums dropped, including the Fanttik Slim V8 and V10
  // and the FAOGO. The rule it belongs to is 4b's: a phrase naming a thing the
  // product acts ON matches real products, exactly like a phrase naming a thing
  // it HAS. "cleaning kit" is global and the Torlaist car vacuum calls its
  // bundle one.
  "handheld-vacuum": ["filter for", "replacement brush", "charger for", "mounting bracket", "cleaning kit"],
};

// A profile inherits its wrong-category list from the real category it serves.
const PROFILE_CATEGORY = {
  "desk-accessories": "computers-laptops",
  "device-protection": "computers-laptops",
  "power-cables": "networking-storage",
  "filters-consumables": "home-appliances",
  "kvm": "networking-storage",
  "motion-sensor": "smart-home",
  "surge-protector": "networking-storage",
  "docking-station": "computers-laptops",
  "laptop-cooling-pad": "computers-laptops",
  // Not smart-home, which is where the guides are filed: smart-home rejects
  // "robot vacuum" and every real robot mop names one.
  "robot-mop": "home-appliances",
  "wired-headphones": "audio-video",
  "nvme-ssd": "networking-storage",
  "toaster-oven": "kitchen-electronics",
  "laptop-stand": "computers-laptops",
  "smart-home-hub": "smart-home",
  "streaming-device": "audio-video",
  "smart-lock": "smart-home",
  "mini-pc": "computers-laptops",
  "smart-smoke-detector": "smart-home",
  "microwave": "kitchen-electronics",
  "led-strip-lights": "smart-home",
  "handheld-vacuum": "home-appliances",
};

const norm = (s) => String(s || "").toLowerCase().replace(/\s+/g, " ");

const DEFAULT_CATEGORY = "audio-video";

export function junkReason(item, categorySlug = DEFAULT_CATEGORY) {
  const profile = ACCESSORY_EXEMPT[categorySlug] ? categorySlug : null;
  // A profile with its own WRONG_CATEGORY list uses that list. Without one it
  // inherits from the real category it serves. The kvm profile exists because
  // a KVM switch is a Keyboard Video Mouse switch: its own product class is
  // named after two things the networking-storage list rejects, so inheriting
  // that list discarded 45 of 47 real switches in wave 2.
  const cat = profile
    ? (WRONG_CATEGORY[profile] ? profile : PROFILE_CATEGORY[profile])
    : (WRONG_CATEGORY[categorySlug] ? categorySlug : DEFAULT_CATEGORY);

  const t = norm(item.title);
  if (!t) return "no title";

  const definitelyProduct = DEFINITELY_A_PRODUCT.some((p) => t.includes(p));
  const exempt = profile ? ACCESSORY_EXEMPT[profile] : [];

  if (!definitelyProduct) {
    for (const p of NOT_A_PRODUCT) {
      if (exempt.includes(p)) continue;
      if (t.includes(p)) return `accessory: ${p}`;
    }
  }

  for (const p of WRONG_CATEGORY[cat]) if (t.includes(p)) return `wrong category: ${p}`;
  if (!item.imageUrl) return "no image";
  return null;
}

export const isOnTopic = (item, categorySlug) => junkReason(item, categorySlug) === null;

// Kept as an alias so compact.mjs and prefilter.mjs read the same on both
// sites. Nothing new should call it.
export const isChair = isOnTopic;
