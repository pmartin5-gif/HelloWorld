# HelloWorld

Creative coding coursework and experiments by Peter Martin: terminal stories, generative patterns, flocking poems, clocks, rhythm games, and a remotely prompted LED lightboard.

Each project has its own entry point and dependencies. Choose a project below, then follow its README.

## Projects

| Folder | What's inside | Start here |
| --- | --- | --- |
| [Week 2 — Give Me $](Week_2-Give_me_%24/) | An interactive Python Mad Libs story | [README](Week_2-Give_me_%24/README.md) |
| [Week 3 — Sleep Sleep Boris](Week_3-Sleep_Sleep_Boris/) | A terminal game about balancing homework, work, coffee, and sleep; class notes | [README](Week_3-Sleep_Sleep_Boris/README.md) |
| [Week 4 — Generative Patterns](Week_4-Generative_Patterns/) | Loop exercises, aggregation, particle paths, an IceCube illustration, and organic branching | [README](Week_4-Generative_Patterns/README.md) |
| [Week 5 — Flock Poem](Week_5-Flock_Poem/) | p5.js bird flocking and interactive letters that fly away and return | [README](Week_5-Flock_Poem/README.md) |
| [Week 6 — Clock Experiments](Week_6-Clock%20Experiments/) | A hand-coded pixel clock and independent flock, ash, and rain clocks | [README](Week_6-Clock%20Experiments/README.md) |
| [Week 7 — Triangle Hero](Week_7-Triangle_Hero/) | A hand-coded timing prototype and an AI-assisted rhythm game with a song editor | [README](Week_7-Triangle_Hero/README.md) |
| [LightBoard Prompter](LightBoard_Prompter/) | Email → generated animation → cloud firmware build → ESP32 LED panel over Wi-Fi | [README](LightBoard_Prompter/README.md) |
| [Final — Data Transparency](Final_data-transparency/) | A browser-based project that reflects collected signals and rule-based inferences back to visitors | [Existing documentation](Final_data-transparency/README.md) |

## Running projects locally

- **Python terminal projects:** run the named `.py` file from its project folder. Week 3 also needs `rich`.
- **Python graphics projects:** Tkinter projects need a Python installation with Tk support; the looping exercises also use Pillow and seaborn. The py5 particle projects have their own requirements files and need a compatible Java installation.
- **Browser sketches:** open the project's `index.html` when its README allows it. Triangle Hero's audio and editor need a local HTTP server.
- **LightBoard:** start with its README and current handoff. It uses physical hardware, private service configuration, and a pinned Arduino toolchain.

For projects that need a simple local server, run this **inside that project's folder**:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open <http://127.0.0.1:8000/> and stop the server with Ctrl+C. For Triangle Hero chart saving, use its dedicated `editor_server.py` instead.

There is no repository-wide package installation, build, or test command. Projects with automated checks document their own commands. Those checks often mock graphics or hardware, so they do not establish visual appearance, audio synchronization, or physical device behavior.

## Documentation and credits

Folder READMEs describe purpose, entry points, files, and usage. Original reflections and AI collaboration notes are retained alongside the work. Some projects use AI as a tutor; others contain AI-assisted implementations. Source comments and project notes retain their original credits; there is no repository-wide license file.

The [GitHub Actions guide](.github/README.md) describes publishing and LightBoard workflows. The Pages workflow publishes Falling Ash and Flock Clock from their current Week 6 folders, preserves the earlier root clock and other pages, and keeps the image borkilator available from a pinned historical copy. Changes go live after they reach `main` and the deployment succeeds.
