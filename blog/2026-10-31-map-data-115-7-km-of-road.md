# Day 2: Map data: 115.7 km of road

31 October 2026 · LankaVerse · https://lankaverse.meshydra.com/blog/2026-10-31-map-data-115-7-km-of-road

> The road from OpenStreetMap and the ground from Copernicus height data. The route came out at 115.7 km.

Today was data. The road came from OpenStreetMap, using the Geofabrik Sri Lanka extract, because the public Overpass server kept timing out on a request that size. Heights came from Copernicus 30 m data, four tiles of it.

Joined into one line, Kandy to Colombo came out at **115.7 km**. That is the length the simulation has to hold, 1:1.

I also pulled 49,145 building outlines from Google Open Buildings within 200 m of the road (CC BY) and 26 material sets from ambientCG (CC0). Each one is logged with its credit and licence, as [yesterday's rule](/blog/2026-10-30-the-idea-kandy-1-1) says.

Still nothing in the engine to look at.

![The road network around Kandy drawn over real heights](https://lankaverse.meshydra.com/media/m-network.webp "Kandy from the map data: every road, on Copernicus heights. The A1 leaves town in red")

> Overpass is fine for a town. For a whole national road it gave up every time, so the country extract it is.

> Thirty metres between height samples is coarse for a mountain road. Good enough to start with.
