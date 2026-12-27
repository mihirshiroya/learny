# File handling: text, CSV, JSON

Phase 1 · Week 3: structure

## Concept

Text decoding turns bytes into strings. CSV quoting protects embedded delimiters. JSON preserves nested structures and basic numeric types.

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

## Try it

Open CSV with newline="" and explicit UTF-8. Round-trip Unicode, empty fields and a quoted comma.

## Check your reasoning

Read the quoted category as one field. CSV readers usually return strings, so convert cents to an integer before comparing with the original record. Check null and empty-string conventions separately.

## Further reading

[CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/) · [Official Python tutorial](https://docs.python.org/3/tutorial/)

[All topics](../../README.md) · [Previous — Exceptions and debugging](../p1-6/README.md) · [Next — OOP: classes, inheritance, dataclasses](../p1-8/README.md)
