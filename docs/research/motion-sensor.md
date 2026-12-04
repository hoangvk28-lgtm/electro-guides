# Research: motion sensors

Written 2026-12-04 for wave 2. Terse facts for writers. No sources, nothing
invented. Every product figure comes off that product's own compact record.

## What the product is

- A sensor that reports movement or presence to a hub, an alarm or an app, so
  something else can act on it: lights, a siren, a notification, a scene.
- **A motion sensor LIGHT is a light fixture, not a sensor.** Wave 2's pools
  were full of them and the junk filter now rejects them for this cluster. A
  night light, a stair light, a garage shop light, an under cabinet strip and a
  wall sconce are all luminaires.
- A motion sensor LIGHT SWITCH is a wall switch with a sensor in it, which is
  an electrical fitting and a different purchase again.
- A replacement sensor head, sold to repair a security light, is a spare part.
- A driveway alarm with its own receiver and chime is a legitimate product
  class here, and it is not a hub-connected sensor. Say which it is.
- A standalone siren sensor with no hub is also legitimate and reports to
  nothing but itself.

## The two detection technologies, which is the real axis

- **PIR, passive infrared.** Reads heat moving across zones. Cheap, very low
  power, which is why PIR sensors run years on a coin cell or AA batteries.
- PIR's weakness is stillness: a person sitting still stops crossing zones and
  the sensor eventually reports the room empty. That is the cause of lights
  going out on someone reading on a sofa.
- PIR also false-triggers on rapid heat change: direct sun on the sensor, a
  heating vent, a radiator coming on.
- **mmWave radar.** Detects micro-movement, including breathing, so it reports
  genuine presence rather than motion. It also passes through light materials
  such as drywall and curtains, which is a placement advantage and a privacy
  consideration.
- mmWave costs more and generally needs constant power, because the radar is
  active rather than passive. A battery mmWave sensor is unusual and its
  runtime claim deserves scrutiny.
- mmWave is immune to heat sources and NOT immune to moving objects, so a
  ceiling fan or a blowing curtain will trigger it unless zones are configured.
- **Hybrids** use PIR as a low-power trigger that wakes the mmWave radar, which
  then watches for static presence. That is the arrangement that solves both
  problems and it is worth naming when a record describes it.

## Pet immunity, which is mostly a configuration question

- PIR pet immunity is usually achieved by lens masking or a weight or height
  threshold, and a sensor claiming it should say how. Where no mechanism is
  named, say the claim has nothing behind it.
- On mmWave the tool is zone exclusion: the area where the cat sleeps is
  excluded in software. That requires an app with zone support, which not every
  sensor has.
- Mounting height and angle do more for pet immunity than any badge. A sensor
  aimed above an animal's height does not see it.
- A "pet friendly" label with no weight figure, no masking and no zones is not
  a specification.

## Protocols and what each costs you

- Zigbee needs a hub and gives long battery life and local operation. The hub
  requirement is absolute: a Zigbee sensor without a compatible hub does
  nothing at all.
- Thread and Matter are newer, and Matter's device support for sensors varies by
  controller. A Matter badge is narrower than it reads.
- WiFi sensors need no hub and cost far more battery, which is why WiFi sensor
  runtime claims are months where Zigbee claims are years.
- Bluetooth sensors need something nearby to relay, often the brand's own hub or
  another of its devices.
- Named ecosystems (SmartThings, Home Assistant, Alexa, Google, Apple Home) are
  separate claims from the protocol. A Zigbee sensor is not automatically a
  SmartThings sensor.
- A sensor that works with no cloud account at all is worth naming when it
  exists, and so is one that stops working without one.

## Battery and physical

- Battery figures in years are PIR on a low report rate. The stated figure
  rarely names the report interval it assumes.
- Coin cells (CR2450, CR2032) against AA and AAA against USB-C rechargeable:
  the first is cheapest to run and the hardest to find in a drawer at midnight.
- Detection range in feet and detection angle in degrees are both published and
  both matter. A 120 degree sensor in a hallway corner misses half the hallway.
- Mounting: magnetic, adhesive, screw, and a ball joint. A magnet on a radiator
  is a false trigger waiting to happen.
- For a garage or anywhere unheated, the operating temperature range decides it
  and is often published. Coin cells lose capacity in the cold.
- An outdoor sensor needs an IP rating. IP65 and IP44 are not the same.

## Ownership

- The report interval and the cooldown period decide how a sensor behaves in an
  automation, and a long cooldown is why a light sometimes does not come back on.
- Firmware updates for a sensor come through its hub, so the hub's support
  window matters more than the sensor's warranty.
- A sensor's battery warning arrives through the app, and a sensor on a dead
  battery reports nothing, which looks identical to a quiet house.

## What the ranking pages do badly, the openings

- They rank motion sensor lights and hub-connected sensors in one list.
- They never explain why PIR turns the lights off on someone sitting still.
- They repeat pet immunity claims without asking for the mechanism.
- They treat a hub requirement as a footnote rather than a purchase decision.
