# Day 15: The Kandy city pass

13 November 2026 · LankaVerse · https://lankaverse.meshydra.com/blog/2026-11-13-the-kandy-city-pass

> Buildings got a style, a height and a proper roof. The lake has water, its wall and a walk round it.

Four runs after midnight, the first full day of [Kandy first](/blog/2026-11-12-kandy-first). Buildings got a style, a height and a proper roof, the lake has water and its wall, and there is a walk round it with trees.

The first Kandy pass, one thing at a time:

- Windows, doors and shop fronts finally draw on the buildings. They were there before, just not showing.
- The lake no longer has [trees growing out of the water](/blog/2026-11-11-flying-over-kandy).
- The cloud wall, the Walakulu Bemma, runs along the temple side of the lake.
- The clock tower is in place.
- The town streets have street lights on both sides.
- The lake got a paved walk against its wall all the way round, with a row of big shade trees behind it. The road round the lake follows the real one, except in front of the temple, where it is closed to traffic in real life.

Then the whole area inside the loop was rebuilt in one go: the road network for every street, the terrain, 241 tiles of buildings, street props and 15.4 million plants across 825 tiles.

That run also showed why everything was so slow. The import into Unreal was redoing every single tile on every run, because of a wrong check for whether a tile already existed. Each run took over two hours. Now only new or changed tiles go in, and tests run on a few tiles at a time instead of the whole map.

> Over two hours a run, for one wrong check. I should have timed the import long before this.

> Windows that existed all along and just weren't drawing. Not the first time that has happened on this project, after [Nanite](/blog/2026-11-05-nanite-off).

![Kandy city pass, run 5: view 1](https://lankaverse.meshydra.com/media/s-k5-00.webp "Run 5, the town from above")
![Kandy city pass, run 5: view 4](https://lankaverse.meshydra.com/media/s-k5-03.webp "Run 5, by the lake")
![Kandy city pass, run 5: view 6](https://lankaverse.meshydra.com/media/s-k5-05.webp "Run 5, in the streets")
