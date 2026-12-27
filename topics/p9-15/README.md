# Build data pipeline, model or LLM layer, API and UI

Phase 9 · Project: Capstone: end-to-end AI product (start planning in week 27)

## Concept

A vertical slice connects one real input to one visible result. Define contracts at each boundary and version input schemas with the model.

### Build one complete prediction path

A bike rental forecast accepts a station and a date. A narrow working example can expose integration problems before advanced modeling begins.

1. Create features from prior days only. Save a station-level median as a baseline along with the cutoff timestamp.
2. Expose the forecast and its units through a typed API. Show the station, date, expected rentals and freshness in the interface.
3. Follow a fixed fixture from source rows to the displayed number. Repeat with an unknown station and a missing data partition.

> [!WARNING]
> A displayed zero means no rentals are expected. Give unavailable data its own visible state so users can tell the difference.

## Worked example

Compute a historical baseline using a fixed forecast origin. The unusually large value on the forecast date is a deliberate check for leakage.

~~~python
from statistics import median

history = [("X", "2026-03-01", 12), ("X", "2026-03-02", 16),
           ("X", "2026-03-03", 120), ("Y", "2026-03-01", 80)]

def predict(station, date):
    prior = [n for s, day, n in history if s == station and day < date]
    return median(prior) if prior else None

print(predict("X", "2026-03-03"))
print(predict("Z", "2026-03-03"))
~~~

~~~output
14.0
None
~~~

Fixed-width ISO dates sort chronologically here. Changing the comparison to include the forecast day would shift the median to 16 using information unavailable at prediction time.

For a document assistant, ingest a page, retrieve a passage, answer through an API and show the original page beside the answer.

## Try it

Trace one request end to end and verify the UI handles missing evidence and a timed-out backend.

## Check your reasoning

A trace should identify the input version, selected evidence, model version and response status without storing sensitive raw content. Missing evidence should trigger a distinct state from service failure.

## Further reading

[Made With ML](https://madewithml.com/) · [MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp) · [Full Stack Deep Learning](https://fullstackdeeplearning.com/)

[All topics](../../README.md) · [Previous — Write a one-page problem statement and success metric](../p9-14/README.md) · [Next — Containerize and deploy with CI/CD](../p9-16/README.md)
