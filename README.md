# HelloWorld

Creative coding coursework and experiments by Peter Martin: terminal stories, generative art, interactive poems, clocks, rhythm games, and a remotely prompted LED lightboard.

![Organic branching artwork from Fractal Tides](Week_4-Generative_Patterns/Fractal-Tides/organic-preview.png)

*Example output from [Fractal Tides](Week_4-Generative_Patterns/Fractal-Tides/README.md).*

## Projects

| Folder | Project |
| --- | --- |
| [Week 2 — Give Me $](Week_2-Give_me_%24/README.md) | An interactive Python Mad Libs story |
| [Week 3 — Sleep Sleep Boris](Week_3-Sleep_Sleep_Boris/README.md) | A terminal game about balancing homework, work, coffee, and sleep |
| [Week 4 — Generative Patterns](Week_4-Generative_Patterns/README.md) | Loop exercises, branching forms, aggregation, and particle simulations |
| [Week 5 — Flock Poem](Week_5-Flock_Poem/README.md) | Bird flocking and interactive letters that fly away and return |
| [Week 6 — Clock Experiments](Week_6-Clock%20Experiments/README.md) | Clocks revealed through pixels, flocks, falling ash, and rain |
| [Week 7 — Triangle Hero](Week_7-Triangle_Hero/README.md) | A one-button rhythm game and song-chart editor |
| [Week 8 — J & P Collab Design System](Week_8-j-and-p-collab_Design-System/README.md) | A shared design system and projects made with June |
| [LightBoard Prompter](LightBoard_Prompter/README.md) | Email prompts turned into animations for a physical ESP32 LED panel |
| [Final — Data Transparency](Final_data-transparency/README.md) | A browser experience that makes data collection and inference visible |

## Run a project

Each project runs independently. Open its folder and follow its README for the entry point, dependencies, and controls.

- **Terminal stories and games:** run their Python scripts in a terminal.
- **Python graphics:** open desktop animations built with Tkinter or py5; each folder lists the packages it needs.
- **Browser sketches:** open `index.html`, or use a local HTTP server when the project needs audio or fetched data.

For a project that needs a basic server, run this inside its folder:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open <http://127.0.0.1:8000/>. Triangle Hero's chart editor uses its own server, documented in the game folder.

The [.github](.github/README.md) folder contains publishing and automation workflows. Original reflections, design notes, and source credits are linked from the individual projects.
