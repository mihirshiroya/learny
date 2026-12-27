# Install Python, VS Code and uv (or venv + pip)

Phase 0 · Tools

## Concept

An interpreter runs source files. An editor may silently use a different interpreter from the terminal. A virtual environment gives one project its own installed packages.

## Worked example

Run python -m venv .venv and select its interpreter in VS Code. Compare the executable paths printed inside both terminals.

~~~python
import sys
print(sys.executable, sys.version)
assert sys.version_info >= (3, 10)
~~~

## Try it

Install one dependency with uv pip install or python -m pip and verify its import from the selected interpreter.

## Further reading

[Pro Git book](https://git-scm.com/book) · [MIT Missing Semester](https://missing.csail.mit.edu/)

[All topics](../../README.md) · [Next — Terminal basics: files, folders, pipes, environment variables](../p0-2/README.md)
