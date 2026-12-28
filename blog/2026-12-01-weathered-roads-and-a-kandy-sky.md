# Day 33: Weathered roads and a Kandy sky

1 December 2026 · LankaVerse · https://lankaverse.meshydra.com/blog/2026-12-01-weathered-roads-and-a-kandy-sky

> The roads were too black and too clean. Now they are pale, sun-bleached and cracked like the real ones, the walls have rain streaks, and the sky is softer and cheaper.

Looking at street photos of Kandy next to the simulation, the roads were the most obvious lie. Real Kandy asphalt is pale, sun-bleached grey, not black. Town streets mostly have no painted lines. There are black and white kerbs, like the one [outside Seylan Bank](/blog/2026-11-28-looking-through-the-shop-windows), tar-sealed cracks, and trench patches along the kerb where something was dug up and filled in.

So I rebuilt the road material, the same way I have been [matching the real street](/blog/2026-11-15-matching-the-real-street) for buildings:

- **Colour:** a pale grey from a new free (CC0) asphalt texture. The first try was too light, washed out in the sun and hid the zebra crossings. It settled a little darker.
- **Wear:** tar-sealed joints, cracks and patches, kept small so they read as wear and not as white blobs.
- **Depth:** the surface gets a cheap trick that makes cracks and patches look sunken without adding geometry, because the simulation's rendering mode can't use the expensive kind.

The walls got the same treatment: dark rain and mould streaks under each floor line, like real Kandy walls after a few monsoons. Both took three rounds of tuning against before and after captures from nine cameras.

Then the sky. It was too strong a blue, with volumetric clouds that are expensive to draw. It is now a cheaper fake dome with a flat deck of cumulus about 1.4 km up, roughly 45% cover, which is about right for a Kandy afternoon.
Still to fix: square black spots on the roads. They turned out to be old repair-patch decals that look near-black on the new asphalt. Lighter, ragged patches are built and waiting for the next import. Night sky, monsoon weather and lighting are all still to come.

![A Kandy street with the new road](https://lankaverse.meshydra.com/media/e7-road-street.webp "A town street with the pale, weathered asphalt")
![Cracks and patches](https://lankaverse.meshydra.com/media/e7-road-cracks.webp "Tar-sealed cracks and patches")
![The kerb and the road edge](https://lankaverse.meshydra.com/media/e7-road-kerb.webp "The road edge and kerb")
![Sky before and after](https://lankaverse.meshydra.com/media/e7-sky-before-after.webp "Sky, before (left) and after (right)")
![The new sky over town](https://lankaverse.meshydra.com/media/e7-sky-town.webp "The new sky over town")
![Haze on the hills](https://lankaverse.meshydra.com/media/e7-sky-hills.webp "The distant hills under the new sky")

> The black squares were old repair patches that did not show on dark asphalt. Making the road right is what made them wrong.

> A cheaper sky that looks closer to the real one is the best kind of change right now.
