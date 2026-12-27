# Matplotlib and Seaborn

Phase 4 · Week 15: cleaning and EDA

## Concept

Matplotlib exposes figures and axes. Seaborn maps columns to visual attributes and can aggregate observations automatically.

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

## Try it

Add units, sample sizes and a note explaining whether error bars show variability or uncertainty.

## Check your reasoning

A distribution describes observations. A confidence interval describes uncertainty about a statistic. Label each clearly and use a meaningful baseline and consistent units across panels.

## Further reading

[Kaggle Learn](https://www.kaggle.com/learn) · [Python Data Science Handbook](https://jakevdp.github.io/PythonDataScienceHandbook/) · [SQLBolt](https://sqlbolt.com/)

[All topics](../../README.md) · [Previous — Missing values, duplicates, outliers](../p4-8/README.md) · [Next — Exploratory data analysis](../p4-10/README.md)
