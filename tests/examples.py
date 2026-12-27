"""Execute the course's Python fences in clean namespaces in a scratch folder."""
import os
import re
from pathlib import Path
from tempfile import TemporaryDirectory

root = Path(__file__).resolve().parents[1]
count = 0
with TemporaryDirectory() as scratch:
    os.chdir(scratch)
    for path in sorted(root.glob("topics/*/README.md")):
        for code in re.findall(r"~~~python\n(.*?)\n~~~", path.read_text(encoding="utf8"), re.S):
            exec(compile(code, str(path), "exec"), {"__name__": "__main__"})
            count += 1
assert count >= 95
print(f"{count} Python examples passed")
