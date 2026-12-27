# Arrays, strings, hashing

Phase 2 · Week 6: linear structures

## Concept

Array indexing uses offsets. Hash tables map keys to buckets and resolve collisions by checking equality. Expected lookup is constant with well-distributed hashes.

### Count first, locate second

A count table discards position unless you preserve the original sequence. For the first unique character you need both frequency and order.

1. Walk banana once. The table ends with b=1, a=3 and n=2.
2. Walk the original word again and inspect the stored count for each character.
3. Return b immediately. For aabb the scan reaches the end and the explicit fallback is None.

> [!WARNING]
> Testing whether a character is in the dictionary is insufficient because every observed character is present.

## Worked example

Counting characters in banana takes one scan and three distinct keys. Repeatedly scanning the string for each position wastes work.

~~~python
from collections import Counter
word = "banana"
counts = Counter(word)
print(next((ch for ch in word if counts[ch] == 1), None))
~~~

~~~output
b
~~~

## Try it

Implement a first-unique-character search with two passes and count its auxiliary space.

## Check your reasoning

The first unique character of banana is b. Two scans give expected linear time with hashing. Auxiliary storage grows with distinct characters, which may be bounded by the alphabet.

## Further reading

[NeetCode roadmap](https://neetcode.io/roadmap) · [VisuAlgo animations](https://visualgo.net/en) · [roadmap.sh DSA](https://roadmap.sh/datastructures-and-algorithms)

[All topics](../../README.md) · [Previous — Big-O time and space](../p2-1/README.md) · [Next — Two pointers, sliding window](../p2-3/README.md)
