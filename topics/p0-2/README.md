# Terminal basics: files, folders, pipes, environment variables

Phase 0 · Tools

## Concept

A working directory resolves relative paths. A pipe passes standard output as input to the next command. Child processes inherit exported variables.

### Follow a data file through the shell

Suppose a script reads `data/orders.csv`. Starting it from a different directory changes where the operating system looks. Work out the location before opening the file.

1. In a practice directory, run `mkdir data` and put a small CSV inside it.
2. Set `export DATA_FOLDER=data` in Bash and run the Python example in that shell.
3. Change directories and compare the path reported by Python. Use an absolute root for a job launched by a scheduler.

> [!WARNING]
> An environment variable is inherited by child processes. Changing it in one terminal generally leaves already-running editors unchanged.

## Worked example

In Bash, printf 'cat\\ndog\\n' followed by a pipe into wc -l counts two lines. Redirect output to a file to inspect it later.

~~~python
from pathlib import Path
import os
print(Path.cwd())
print(os.getenv("DATA_FOLDER", "data"))
~~~

~~~output
<working directory>
data
~~~

## Try it

Print the working directory, change it and explain why a relative data path breaks.

## Check your reasoning

A relative path starts from the process working directory. Pass the data directory explicitly or resolve a path relative to a known project file. A pipe connects the first command’s output to the second command’s input.

## Further reading

[Pro Git book](https://git-scm.com/book) · [MIT Missing Semester](https://missing.csail.mit.edu/)

[All topics](../../README.md) · [Previous — Install Python, VS Code and uv (or venv + pip)](../p0-1/README.md) · [Next — Git: init, commit, branch, merge, pull request](../p0-3/README.md)
