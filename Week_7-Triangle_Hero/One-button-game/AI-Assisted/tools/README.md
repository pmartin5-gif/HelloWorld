# Triangle Hero — Chart Analysis Tool

[chart-triangle.py](chart-triangle.py) proposes note times from a decoded audio clip. It is a development tool, separate from the game and manual song mapper.

Run from the parent **AI-Assisted** folder with NumPy installed:

```sh
python3 -m pip install numpy
python3 tools/chart-triangle.py /path/to/clip.wav Songs/pink-panther.chart.json
```

The input must be a decoded 16-bit PCM WAV. Convert the original clip with a local audio converter first; analysis WAV files are not included. The output path above is the game's existing Medium chart: rerunning analysis there replaces manual edits. Use a different output filename when reviewing fresh candidates.

Candidate attacks need manual listening and correction. See the [game README](../README.md#chart-and-timing) for the original analysis and [the editor guide](../editor/README.md) for manual mapping.
