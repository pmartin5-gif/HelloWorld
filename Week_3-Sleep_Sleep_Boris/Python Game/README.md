# Sleep Sleep Boris

A terminal game about Boris, a full-time employee and graduate student with three homework assignments, three work tasks, and only 12 hours of energy. Decide when to work, drink coffee, nap, and finally sleep.

## Run

Requires Python 3 and Rich. From this folder:

```sh
python3 -m pip install rich
python3 sleep-sleep-boris.py
```

## Play

Enter a menu number and press Enter. The goal is to finish both sets of tasks before Boris runs out of energy.

| Choice | Effect |
| --- | --- |
| **1 — Homework** | Finish an assignment; spend three hours of energy |
| **2 — Work** | Finish a work task; spend three hours of energy |
| **3 — Coffee** | Restore energy, with diminishing returns after the first cup |
| **4 — Nap** | Gamble on recovering energy or oversleeping; available after turn three |
| **5 — Sleep** | End the working day |

## Files and planning

[sleep-sleep-boris.py](sleep-sleep-boris.py) contains the player state, story, ASCII art, choices, and endings.

The original planning materials are the [Miro code breakdown](https://miro.com/app/board/uXjVEePfOow=/?share_link_id=576930053389) and [Notion game plan](https://heathered-leader-5dc.notion.site/Sleep-Sleep-Boris-3f0183070d29807eb0f9d7edcd18cc83).
