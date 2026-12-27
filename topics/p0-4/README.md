# GitHub account, README writing in Markdown

Phase 0 · Tools

## Concept

GitHub hosts Git repositories. Markdown headings and fenced blocks make installation instructions readable both online and as text.

### Write for a reader with an empty folder

A README is a reproducibility test. The easiest way to find assumptions is to give a reader only your repository URL and ask them to produce one small result.

1. Give the program a one-sentence purpose and show a three-row input.
2. Specify the Python version, how to install dependencies and which directory to run from.
3. Put the expected output immediately under the command so the reader can distinguish success from a silent failure.

> [!WARNING]
> Use relative Markdown links for files inside the repository. Links to paths on your own machine break for everyone else.

## Worked example

A useful README starts with the problem, a sample input and expected output, then exact setup commands.

## Try it

Create a repository under your account. Ask a reader to reproduce one result without guessing a path.

## Check your reasoning

A new reader should find the required Python version, installation command, exact invocation, example output and data source. Run each command from the directory named in the guide.

## Further reading

[Pro Git book](https://git-scm.com/book) · [MIT Missing Semester](https://missing.csail.mit.edu/)

[All topics](../../README.md) · [Previous — Git: init, commit, branch, merge, pull request](../p0-3/README.md) · [Next — Jupyter and Google Colab (free GPU access, subject to limits)](../p0-5/README.md)
