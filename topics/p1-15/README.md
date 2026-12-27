# async / await basics

Phase 1 · Week 5: engineering

## Concept

A coroutine yields control at await. Concurrent waits can overlap, while CPU-heavy Python code can still block the event loop.

### Concurrency without multiple Python threads

The event loop runs one ready coroutine at a time. When that coroutine awaits an incomplete operation, another can advance. This improves throughput for waiting-heavy work but leaves the amount of CPU computation unchanged.

1. Calling an async function creates a coroutine object. Its body starts when it is scheduled or awaited.
2. Gather schedules the waits together. While all are sleeping the event loop can handle other ready tasks.
3. Gather returns results in input order even if completion order differs. Use as_completed when you need the earliest result first.

> [!WARNING]
> In a notebook with an active event loop, use `await main()` directly. Starting a second event loop with asyncio.run can raise an error.

## Worked example

Two independent one-second sleeps in asyncio.gather take about one second. Awaiting each sequentially takes about two.

~~~python
import asyncio
async def main():
    tasks = [asyncio.sleep(0.01, result=i) for i in range(3)]
    assert await asyncio.gather(*tasks) == [0, 1, 2]

asyncio.run(main())
~~~

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Time both cases with perf_counter. Limit simultaneous requests with a semaphore.

## Check your reasoning

Concurrent elapsed time approaches the longest independent wait plus overhead. A semaphore caps outstanding operations. Blocking CPU work inside a coroutine prevents other tasks from using the event loop.

## Further reading

[CS50's Introduction to Programming with Python](https://cs50.harvard.edu/python/) · [Official Python tutorial](https://docs.python.org/3/tutorial/)

[All topics](../../README.md) · [Previous — HTTP and calling APIs](../p1-14/README.md) · [Next — Code style with ruff](../p1-16/README.md)
