# Nested Loop Clock — Hand-Coded

A p5.js clock built from a 50-column × 25-row grid of 20-pixel cells. A nested loop locates one cell to recolor on each frame. Cells within the current time use a different color range, gradually revealing a 24-hour `HH:MM` display.

## Run

Open [index.html](index.html) in a browser. The page loads the bundled `libraries/p5.min.js` and [Nested loops example.js](Nested%20loops%20example.js). There is no build step or extra package installation.

Give the grid time to fill: the target frame rate makes a complete 1,250-cell sweep take about 20 seconds, although actual speed depends on the browser. The clock uses local time and updates progressively as the scan passes through cells.

## Original learning notes

Don't be fooled. Nested loops example.js is actually a clock.

Just run the index.html file in your browser to see how it works.

AI DISCLAIMER
 I tried to work with codex to help me learn the code instead of just doing everything for me.
In practice, this often meant that Codex would prepare the code examples and then I would type in what it created where it told me to put it. That might not be quite as good as figuring all of this out for myself, but I do think it's better. I also asked Codex to provide some explanations around the code and what it did so I think I learned something.

There were a couple instances where the code it generated didn't quite seem right to me and I asked it why it was doing something in a certain way. I caught a couple things I wouldn't want to have done this way.

I also learned sometimes that there are a couple different ways to do the same thing. For instance, to iterate through the pixels it originally wanted to use two 'if' statements but I asked it to retain a nested loop for homework purposes.
