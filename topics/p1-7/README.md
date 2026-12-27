# File handling: text, CSV, JSON

Phase 1 · Week 3: structure

## Concept

Text decoding turns bytes into strings. CSV quoting protects embedded delimiters. JSON preserves nested structures and basic numeric types.

### Why commas inside fields survive

CSV is a grammar. Quotation marks delimit values containing separators or newlines. A reader must distinguish a delimiter from a comma that is part of the category name.

1. The writer receives exactly two values, the category and 350. It quotes the category because it contains a comma.
2. Writing advances the in-memory cursor to the end. Seek back to the beginning before reading.
3. The reader removes CSV quoting and returns two strings. Convert the amount explicitly before serializing to JSON.

> [!WARNING]
> A second read from an exhausted stream yields nothing. Rewind a seekable stream or reopen the file before another pass.

## Worked example

A category named "food, travel" must survive a CSV round trip. Splitting on commas by hand creates an extra column.

~~~python
import csv, io, json
buffer = io.StringIO(newline="")
csv.writer(buffer).writerow(["food, travel", 350])
buffer.seek(0)
name, value = next(csv.reader(buffer))
assert name == "food, travel"
print(json.dumps({"name": name, "cents": int(value)}))
~~~

~~~output
{"name": "food, travel", "cents": 350}
~~~

## Try it

Open CSV with newline="" and explicit UTF-8. Round-trip Unicode, empty fields and a quoted comma.

## Check your reasoning

Read the quoted category as one field. CSV readers usually return strings, so convert cents to an integer before comparing with the original record. Check null and empty-string conventions separately.

## Further reading

[CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/) · [Official Python tutorial](https://docs.python.org/3/tutorial/)

[All topics](../../README.md) · [Previous — Exceptions and debugging](../p1-6/README.md) · [Next — OOP: classes, inheritance, dataclasses](../p1-8/README.md)
