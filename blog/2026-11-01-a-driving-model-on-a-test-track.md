# Day 3: A driving model on a test track

1 November 2026 · LankaVerse · https://lankaverse.meshydra.com/blog/2026-11-01-a-driving-model-on-a-test-track

> An empty C++ project, then a bus that drives on a flat test track: Pacejka tyres, dual rear wheels, leaf springs, air brakes and a 6-speed gearbox.

An empty C++ project this morning, and by tonight the first thing that moves: a driving model for the bus on a flat test track.

- Pacejka tyres
- dual rear wheels
- leaf springs
- air brakes
- a 6-speed gearbox

Ten tests on the track, and what it does:

- 0 to 50 km/h in 21 s loaded, 13 s empty
- stops from 50 km/h in 17.5 m, with ABS
- top speed 88 km/h
- turning circle 20.1 m
- about 0.5 g in corners
- hill starts on 8% and 13%, loaded, with under 5 cm of roll-back

I also started the bus model itself in Blender tonight. Nothing worth showing yet.

![The bus on the flat test track with the two ramps ahead](https://lankaverse.meshydra.com/media/s-tt-chase.webp "The test track: 2 km of flat ground, an 8% and a 13% ramp")
![The bus from above on the test track](https://lankaverse.meshydra.com/media/s-tt-orbit.webp "The bus that drives the tests")

> A flat track hides a lot. The real test is the hills on the [115.7 km of the A1](/blog/2026-10-31-map-data-115-7-km-of-road), and those are not in the engine yet.

> The hill start is the one I cared about. A bus that rolls back on a slope would be no good on Kandy roads.
