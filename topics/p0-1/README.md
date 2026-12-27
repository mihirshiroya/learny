# Install Python, VS Code and uv (or venv + pip)

Phase 0 · Tools

## Concept

An interpreter runs source files. An editor may silently use a different interpreter from the terminal. A virtual environment gives one project its own installed packages.

### Which Python runs your file?

Suppose the terminal imports pandas successfully but the editor reports a missing module. Each process searches directories belonging to its own interpreter. Installing a second copy before checking the paths can hide the original mismatch.

1. Create a folder called learning and open it as the editor workspace.
2. Run `python -m venv .venv` inside it. Choose the Python executable inside that folder in the editor.
3. Run the example from the terminal and the editor. The first line should identify the same environment in both.

> [!WARNING]
> A version number alone cannot identify an environment. Two installations of Python 3.12 can have entirely different packages.

## Worked example

| Situation | Command | What to look for |
|---|---|---|
| Choose a runtime | `python --version` | A supported Python 3 release |
| Activate on macOS or Linux | `source .venv/bin/activate` | The prompt may include .venv |
| Activate in PowerShell | `.venv\Scripts\Activate.ps1` | The project interpreter is first on PATH |
| Confirm package location | `python -m pip --version` | The path belongs to this environment |

Run python -m venv .venv and select its interpreter in VS Code. Compare the executable paths printed inside both terminals.

~~~python
import sys
print(sys.executable, sys.version)
assert sys.version_info >= (3, 10)
~~~

~~~output
<path to your interpreter> 3.12.x …
~~~

## Try it

Install one dependency with uv pip install or python -m pip and verify its import from the selected interpreter.

## Check your reasoning

Print sys.executable and the imported package’s __file__. Both should point inside the project environment. A successful install in a different shell does not prove that the notebook kernel can import it.

## Further reading

[Pro Git book](https://git-scm.com/book) · [MIT Missing Semester](https://missing.csail.mit.edu/)

[All topics](../../README.md) · [Next — Terminal basics: files, folders, pipes, environment variables](../p0-2/README.md)
