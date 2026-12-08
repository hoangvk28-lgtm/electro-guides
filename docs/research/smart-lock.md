# Research: smart locks

Written 2026-12-08 for wave 7. Terse facts. Nothing invented. Read once.

## The product-class line a phrase filter cannot draw

A door hardware search returns every lock ever made. These are yours:

- **A padlock, a bike lock, a cabinet or drawer lock, a locker lock and a gun
  safe are not door locks.** They are the bulk of the contamination.
- **A key safe or lock box is not a lock.** It holds a key beside the door.
- **A door handle or lever with no locking mechanism** is trim.
- **A replacement cylinder, strike plate, latch or thumbturn** is a part.
- **A smart lock's own key fob, RFID card or Thread module** is an accessory,
  and the module matters: a Bluetooth lock plus a sold-separately module is a
  two-part purchase and has to be described as one.
- A **retrofit** unit that bolts to the inside of an existing deadbolt is a
  real and different product from a full deadbolt replacement, and that
  distinction is the whole argument of the renters guides.

## The content gap worth owning: the measurement everyone forgets

Competing pages rank locks on app features. Two mechanical facts decide whether
the lock fits the reader's door at all, and most pages bury them:

- **Backset is the distance from the door edge to the centre of the bore hole,**
  and it is the figure buyers forget. A lock that does not fit cannot be fixed
  in software. Door thickness is the second such figure.
- **Bolt throw length matters** because a short bolt can be shimmed. Where a
  record gives neither backset nor throw, say so and judge the lock on what it
  publishes.
- So the verdict no competing page writes: **measure the door before you
  compare apps.** Then the protocol question, then the keypad.

## ANSI/BHMA grade, and why a grade claim needs care

- The grade is the security standard these listings reach for, Grade 1 being the
  strongest and Grade 3 the residential entry level. Most of these records name
  Grade 3 or name nothing.
- **Independent sources disagree about the grade of the same lock family**, so a
  grade is only ours to state when that product's own record states it. Never
  carry a grade across from a sibling model, and never upgrade a Grade 3 claim
  into a sentence about security in general. Where no grade is published, say so
  and judge the lock on the bolt, the material and the fixings.
- `asin-provenance` cannot see a grade claim, because it has no digit in the
  sense the gate reads. That makes this the single most likely unflagged
  fabrication in the cluster. Same for "ANSI certified" with no grade after it.

## Protocols, which is where the buying decision actually sits

- **WiFi, Bluetooth, Z-Wave, Thread and Matter are five different purchases.**
  A Bluetooth-only lock needs a phone at the door or a bridge sold separately.
  A WiFi lock drinks batteries. Thread is the low-power mesh, which is why a
  Thread lock's battery claim can be believed where a WiFi lock's cannot.
- **Matter is not a radio.** A Matter lock still needs a controller and, if it
  joins over Thread, a border router in the building. The published
  `best-smart-home-hub-for-matter-devices` guide owns that argument; cite it in
  a clause and do not rebuild it.
- The ecosystem guides (`for-alexa`, `for-google-home`, `for-apple-homekit`,
  `for-smartthings`, `for-home-assistant`, `for-matter`) must each turn on what
  that ecosystem specifically needs, not on a compatibility logo. Apple Home Key
  and tap-to-unlock, a required hub or bridge per ecosystem, local control and
  an API or integration for Home Assistant.
- Say plainly where remote unlocking, guest codes or a history log need a
  subscription or a cloud account. On this class that is common and it is what
  the reader acts on.

## Figures and their conditions

- **Battery life is a claim with no condition unless the record states one.**
  Months at how many openings a day, and on which radio, is the question. Quote
  a range where the record gives one, and name the cell type: a CR2, four AAs
  and a rechargeable pack are three different maintenance stories.
- **An operating temperature range is a range**, and the cold-weather guide
  lives on it. One class of record publishes something like -22 to 158 F; most
  publish nothing. No reviewer data exists for cold-weather behaviour, so the
  honest axis is which locks publish a range at all, plus the mechanical point
  that a motor driving a stiff, swollen or frosted bolt is where failures start.
- **Fingerprint readers:** the figures are capacity (how many prints) and
  whether a failed read falls back to a code or a key. A reader on an outward
  face in winter is the hard case.
- **A key backup is a yes or no**, and on a keypad lock it is the difference
  between a flat battery being an inconvenience and a locksmith call.
- `for-sliding-doors` is a mechanism, not a size: a sliding patio door takes a
  different lock entirely, and most of what a search returns will not fit one.
  If five picks that actually suit a sliding door cannot be found, say so.

## Who these do not suit
Rotate the KIND of sentence: a renter facing a landlord who forbids drilling, a
Bluetooth lock bought by someone who wanted remote entry, a WiFi lock on a door
nobody can reach with a charger, an Airbnb host who needs codes that expire, a
household that wanted no app at all.
