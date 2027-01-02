# Road Game

Road Game is a basketball travel lab. Select a starting arena and up to 13 visiting arenas, then compare the nearest-neighbor strategy with the shortest trip under the same assumptions. The URL preserves the starting arena, stops, and return setting so trips can be shared. The schematic map, route sequences, and leg-by-leg mileage show where their choices diverge.

[Try Road Game](https://aveeks-dev.github.io/website/road-game/)

[What does a Miami opener cost?](https://aveeks-dev.github.io/website/road-game/?arena=MIA&visit=1#comparison) In the example round trip from Detroit, visiting Miami first adds 439 miles. Choose stop 4 to remove that detour. The nearest-neighbor route reserves the same game so the comparison stays fair. The URL keeps the featured arena and locked stop.

For a chosen arena, the optimizer divides all other destinations into two groups. The first group comes before the featured game and the rest come after. The first path runs backwards over reversed edges to the starting arena. The second path ends wherever the trip ends, or returns home for a round trip. Two memoized searches share subproblems across every possible split. The size of the first group determines the stop number. Keeping the cheapest split at each position gives the entire chart in O(n² · 2ⁿ) time and O(n · 2ⁿ) space.

The unrestricted Held–Karp solver stores the minimum distance for each visited subset and terminal arena, then reconstructs the optimal path through recorded predecessors. For n visiting arenas it takes O(n² · 2ⁿ) time and O(n · 2ⁿ) memory. Great-circle distances use approximate arena coordinates. Totals and savings are independently rounded to whole miles after solving. Calendar availability, rest requirements, and ground travel are outside the model.

Run the verification with `node --test solver.test.mjs`. The tests compare the dynamic program with exhaustive search for both route types and exercise all 13 stops. To preview the browser app, run `python3 -m http.server 8000` and open http://localhost:8000. The static app requires no installation or API key.

### A second objective

[Finish in Miami](https://aveeks-dev.github.io/website/road-game/?return=0&arena=MIA&visit=7&map=balanced#balance). The shortest trip has a 748-mile leg. Adding 96 miles overall cuts the longest leg to 606 miles.

First minimize the largest single edge, including the return if selected. Then discard edges above that optimum and minimize total distance among the remaining routes. Both searches enforce the same fixed game. A single best prefix chosen by peak then distance could lose the best total if a later edge sets a larger peak. Two passes keep the same asymptotic time and space as the slot chart.
