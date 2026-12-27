# Terminal basics: files, folders, pipes, environment variables

Phase 0 · Tools

## Concept

A working directory resolves relative paths. A pipe passes standard output as input to the next command. Child processes inherit exported variables.

## Worked example

In Bash, printf 'cat\\ndog\\n' followed by a pipe into wc -l counts two lines. Redirect output to a file to inspect it later.

~~~python
from pathlib import Path
import os
print(Path.cwd())
print(os.getenv("DATA_FOLDER", "data"))
~~~

## Try it

Print the working directory, change it and explain why a relative data path breaks.

## Check your reasoning

A relative path starts from the process working directory. Pass the data directory explicitly or resolve a path relative to a known project file. A pipe connects the first command’s output to the second command’s input.

## Further reading

[Pro Git book](https://git-scm.com/book) · [MIT Missing Semester](https://missing.csail.mit.edu/)

[All topics](../../README.md) · [Previous — Install Python, VS Code and uv (or venv + pip)](../p0-1/README.md) · [Next — Git: init, commit, branch, merge, pull request](../p0-3/README.md)
