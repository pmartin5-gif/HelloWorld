# Triangle Hero — Songs and Charts

Audio clips and note charts for the game. [catalog.json](catalog.json) maps each difficulty to its title, audio file, and chart; both the player and song mapper read it.

| Difficulty | Audio | Chart |
| --- | --- | --- |
| Easy | `Happy Birthday to You (Instrumental).mp3` | [happy-birthday.chart.json](happy-birthday.chart.json) |
| Medium | `Pink Panther Clip.m4a` | [pink-panther.chart.json](pink-panther.chart.json) |
| Hard | `Bleeding The Weak.mp3` | [bleeding-the-weak.chart.json](bleeding-the-weak.chart.json) |

Charts contain sorted note timestamps in song seconds. Use the [song mapper](../editor/README.md) to record and save notes, then start a new game round to load the changes.

Run the game from the parent `AI-Assisted` folder using the [game instructions](../README.md). The editor server keeps previous chart versions in `.chart-backups/` when saving.
