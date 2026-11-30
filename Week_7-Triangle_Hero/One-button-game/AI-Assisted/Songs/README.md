# Triangle Hero — Songs and Charts

The game's audio clips and their editable note charts. [catalog.json](catalog.json) maps each difficulty to its title, audio path, and chart path; both game and mapper use it.

| Difficulty | Audio file | Chart |
| --- | --- | --- |
| Easy | `Happy Birthday to You (Instrumental).mp3` | [happy-birthday.chart.json](happy-birthday.chart.json) |
| Medium | `Pink Panther Clip.m4a` | [pink-panther.chart.json](pink-panther.chart.json) |
| Hard | `Bleeding The Weak.mp3` | [bleeding-the-weak.chart.json](bleeding-the-weak.chart.json) |

Chart `notes` are timestamps in song seconds. Keep them sorted, distinct, and within the clip duration. An empty chart needs at least one mapped note before play. The game reloads the chart when starting a round; editing does not change a round already in progress.

Use the [song mapper](../editor/README.md) to record and save notes. The local editor server saves a previous chart version under ignored `.chart-backups/` before replacing it and checks for conflicting saves.

See the [parent README](../README.md#chart-and-timing) for timing rules and the development analysis script. Existing audio files are media assets; code-example credits elsewhere in the repository do not establish a license for these recordings.
