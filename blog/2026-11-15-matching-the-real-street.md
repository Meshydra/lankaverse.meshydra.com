# Day 17: Matching the real street

15 November 2026 · LankaVerse · https://lankaverse.meshydra.com/blog/2026-11-15-matching-the-real-street

> Down Sri Dalada Veediya and Yatinuwara Veediya one building at a time: floors, roof, colour, shop. Then the flat-box problem.

With [every street, lane and footpath](/blog/2026-11-14-every-street-lane-and-footpath) in place, I went down Sri Dalada Veediya and Yatinuwara Veediya today with street-level photos open beside the simulation. One building at a time: how many floors, what roof, what colour, what shop. The photos are only for looking at. Nothing from them goes into the simulation.

Doing that by memory would fall apart after the third building, so I wrote a small tool that marks a point every 45 m along a street and lists the building facing the road on each side. Sri Dalada Veediya gives 19 points and 14 buildings. Each finding (floors, roof, style, wall colour) goes into one corrections file, and only that street's tiles get rebuilt.

The first street gave 12 buildings their real floor count, roof and colour. It also showed up a mistake. Shop fronts and boards were landing on the back-lane side of some buildings, because nothing checked which wall faced the street. Now the build does.

All of it goes into one progress sheet: a row per street, a column per job (road, pavements, lights, buildings checked, boards, shop rooms). Progress shows on the [map](/map).

> The back-lane bug was easy to miss from above, where most of [the first city pass](/blog/2026-11-13-the-kandy-city-pass) was looked at. It only showed once I stood in the street with the photos.

First result: the right buildings in the right places, with the real shop names on the boards. Queen's Hotel and Cargills went white and colonial, and the banks got their floors.

![Sri Dalada Veediya after the first corrections](https://lankaverse.meshydra.com/media/s-d3-p7-01.webp "Sri Dalada Veediya: right heights and colours, still boxes")
![Shop names on a flat wall](https://lankaverse.meshydra.com/media/s-d3-c2-01.webp "Three real shop names on one flat red wall")

That second picture is the problem. One red box for what is really a row of different shops, and flat walls with pictures of windows stuck on them. It looked like the backdrop on a model railway.

> Getting the numbers right made the boxes look worse, oddly. A wrong building you ignore. A right one with no depth looks fake.
