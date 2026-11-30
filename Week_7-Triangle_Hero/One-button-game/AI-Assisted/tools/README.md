# Triangle Hero — Chart Analysis Tool

[chart-triangle.py](chart-triangle.py) analyzes a decoded audio clip and proposes note timestamps for manual review.

## Run

Requires Python 3 and NumPy. From the parent `AI-Assisted` folder:

```sh
python3 -m pip install numpy
python3 tools/chart-triangle.py /path/to/clip.wav /path/to/proposed-chart.json
```

The input must be a 16-bit PCM WAV; convert the original recording with an audio converter first. The output path receives the proposed chart, replacing a file at that path.

Use the [song mapper](../editor/README.md) to listen and refine the candidates. The [usage guide](../USAGE.md#chart-and-timing) describes the game's timing and chart format.
