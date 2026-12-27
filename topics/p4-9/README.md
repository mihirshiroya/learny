# Matplotlib and Seaborn

Phase 4 · Week 15: cleaning and EDA

## Concept

Matplotlib exposes figures and axes. Seaborn maps columns to visual attributes and can aggregate observations automatically.

### Choose a chart that exposes variability

Two weekdays can have the same average with very different demand. Plotting only the mean conceals how often a service might run out of capacity.

1. Compare daily counts [9,10,11] against [1,10,19]. Both sets average ten.
2. Display individual observations or box plots by weekday to show the spread. Use a time series to inspect ordering and holidays.
3. Label the population and aggregation level. Save an image at a resolution appropriate for the report.

> [!WARNING]
> A line between unrelated categories suggests continuity. Use separate points or bars where intermediate values have no meaning.

## Worked example

A line chart of daily trips shows trend. A box plot by weekday reveals spread that a mean conceals.

~~~python
from matplotlib.figure import Figure
fig = Figure()
ax = fig.subplots()
ax.plot(["Mon", "Tue", "Wed"], [8, 13, 10], marker="o")
ax.set_ylabel("Trips per day")
fig.savefig("trips.png")
~~~

~~~output
A file named trips.png appears in the working directory.
~~~

## Try it

Add units, sample sizes and a note explaining whether error bars show variability or uncertainty.

## Check your reasoning

A distribution describes observations. A confidence interval describes uncertainty about a statistic. Label each clearly and use a meaningful baseline and consistent units across panels.

## Further reading

[Kaggle Learn](https://www.kaggle.com/learn) · [Python Data Science Handbook](https://jakevdp.github.io/PythonDataScienceHandbook/) · [SQLBolt](https://sqlbolt.com/)

[All topics](../../README.md) · [Previous — Missing values, duplicates, outliers](../p4-8/README.md) · [Next — Exploratory data analysis](../p4-10/README.md)
