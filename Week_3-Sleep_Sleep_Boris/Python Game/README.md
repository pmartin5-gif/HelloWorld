# Sleep Sleep Boris

A Python 3 terminal game with Rich panels, colored text, ASCII art, and dice rolls. Boris starts with 12 hours of energy and needs to finish three homework assignments and three work tasks.

## Run

From this folder, install Rich into the Python environment you use for the game:

```sh
python3 -m pip install rich
python3 sleep-sleep-boris.py
```

## Playing

Use the numbered menu and press Enter at the pause prompts:

- **1 — Homework:** completes one assignment and uses three hours of energy.
- **2 — Work:** completes one work task and uses three hours of energy.
- **3 — Coffee:** the first cup restores two hours; the second restores one; later cups add none.
- **4 — Nap:** available after turn three. A successful nap restores three hours, while oversleeping can end the day. Taking another nap after a successful one consumes energy.
- **5 — Sleep:** ends the working day by reducing energy.

The ending depends on remaining energy and which obligations are complete. The current game checks endings when energy reaches zero or below. This is a coursework prototype; menu and confirmation input validation is limited.

`sleep-sleep-boris.py` contains the player state, story, graphics, menu, and ending logic in one file. Some introductory source comments retain the earlier “Deep Deep Forest” example name; use the filename above to launch this version.

## Original process notes

I took some notes on the process.

First I used a miro board to break apart the existing code and understand what was doing what and how the flow worked.

You can view that board here: https://miro.com/app/board/uXjVEePfOow=/?share_link_id=576930053389

Then I typed up a document in notion for how I wanted my own python game to go.

You can view that here: https://heathered-leader-5dc.notion.site/Sleep-Sleep-Boris-3f0183070d29807eb0f9d7edcd18cc83
