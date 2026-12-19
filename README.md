# Road Game

Road Game is a basketball travel lab. Select a starting arena and up to 13 visiting arenas, then compare the nearest-neighbor strategy with the shortest trip under the same assumptions. The URL preserves the starting arena, stops, and return setting so trips can be shared. The schematic map, route sequences, and leg-by-leg mileage show where their choices diverge.

[Try Road Game](https://aveeks-dev.github.io/website/road-game/)

The Held–Karp solver stores the minimum distance for each visited subset and terminal arena, then reconstructs the optimal path through recorded predecessors. For n visiting arenas it takes O(n² · 2ⁿ) time and O(n · 2ⁿ) memory. Great-circle distances use approximate arena coordinates. Totals and savings are independently rounded to whole miles after solving. Calendar availability, rest requirements, and ground travel are outside the model.

Run the verification with `node --test solver.test.mjs`. The tests compare the dynamic program with exhaustive search for both route types and exercise all 13 stops. To preview the browser app, run `python3 -m http.server 8000` and open http://localhost:8000. The static app requires no installation or API key.
