# SlopFest • Festival edition

## Launch in your existing Codespace

Back up the connectivity prototype. Replace both index.html and server.cjs in the same directory. Stop the previous process with Ctrl+C. In that directory run:

    node server.cjs

No npm install, build step or database is needed. The terminal prints three separate codes. Share one code per class and the forwarded HTTPS address for port 3000. Keep the same public port visibility and internal HTTP setup as the working prototype. Only share the game address. Anyone with it can load and download the client. The code is a temporary room gate. Keep the terminal running and check your Codespaces timeout. Finish with Ctrl+C and stop the Codespace. Each restart generates new codes.

## Offline

Double-click index.html or use Save offline HTML on the hosted gate before disconnecting. Open the downloaded file in a browser and select Play solo. The client needs no remote assets. If the server is already down, its URL cannot deliver a fresh copy. Local best scores use browser storage when available and may disappear if the file moves or browser data is cleared. Use the same file and browser to resume.

## Play

Choose a cap colour. Use WASD or arrows to walk. E interacts, F waves, M opens the stall guide and Escape closes a panel. Click a stall or a person marked ! for direct interaction. Click open ground to walk in a straight line. Go around buildings. Music is optional. Use the mouse for tile and reaction games. In Slop Invaders leave the pointer outside the game when using keys.

Your best run at each of ten stalls contributes up to 100 points. Collect all ten gold stars (60 or more per stall) to become Supreme Slop Lord. Walk over five pink tickets for a crown during the current visit. Medal scores and tickets are separate.

## Multiplayer

Players share a field, waves, stall activity and live standings. Mini-games are individual attempts. Each tab is a separate numbered player. The server accepts up to 40 active tabs per room. This is a limit, not a measured capacity. Start with a small group. The scoreboard is for casual play. The client reports points and the server checks their range, not the gameplay.

Class progress lives in the open tab. Refreshing, leaving or changing rooms starts a new class score. Disconnected players drop from the live list after about 20 seconds. If a connection fails, keep playing in the open tab. It retries automatically with the original code, restoring scores if the same server returns. The player number can change. If the server restarts, use Gate to join with the new code. Solo records remain separate.
