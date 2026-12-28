# Day 1: The idea: Kandy, 1:1

30 October 2026 · LankaVerse · https://lankaverse.meshydra.com/blog/2026-10-30-the-idea-kandy-1-1

> A driving simulation in the real Sri Lanka, built 1:1 from open map data, starting with the A1 from Kandy to Colombo.

It started as a bus simulator. The A1 from Kandy to Colombo is 115.7 km, and the plan is to build all of it 1:1, so you can free roam the real road the way it really is.

Today was deciding how. There is nothing to drive and nothing to look at in the simulation yet.

- The engine is Unreal 5.8. Cesium, which handles real-world terrain, supports it and does not support 5.9 yet.
- Assets are free only (CC0, CC BY or open data), and every one gets credited.
- Real data comes first. Roads, heights and buildings come from open map data, not from guessing.

![Map of the A1 from Kandy to Colombo over the hills](https://lankaverse.meshydra.com/media/m-route.webp "The whole idea on one map: the A1, Kandy to Colombo, 115.7 km")

> 5.9 was right there in the launcher. I took 5.8.4 anyway, because a newer engine is no use to me if the terrain plugin will not run in it.

> The asset rule will cost me time. I would still rather be able to say where every tree and sign came from.
