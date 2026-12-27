# Ingest PDFs and answer with source citations

Phase 8 · Project: Document assistant with evaluation

## Concept

PDF extraction can lose page order, tables and headings. Preserve document version, original page number and span offsets through chunking.

### Preserve the source through extraction

A handbook has a cover and an unnumbered preface. Printed page 1 appears on PDF page 3. A reader needs to locate the exact supporting sentence.

1. Extract each page separately, recording the document revision, file page and printed label. Check scanned pages for missing text.
2. Split within pages and attach those identifiers to every chunk. Use a table-aware extractor when column order changes the meaning.
3. After retrieval, verify that the cited sentence appears on the stored page. Render both labels when they differ.

> [!WARNING]
> Renumbering after removing blank pages creates plausible citations pointing to the wrong evidence.

## Worked example

Start with two already extracted pages. TF-IDF weights distinctive words more heavily. The default normalization gives each row unit length, so a dot product computes cosine similarity.

~~~python
from sklearn.feature_extraction.text import TfidfVectorizer

pages = [(3, 1, "Returns require a receipt."),
         (4, 2, "Shipping takes five days.")]
encoder = TfidfVectorizer()
index = encoder.fit_transform([row[2] for row in pages])

def lookup(question):
    scores = (index @ encoder.transform([question]).T).toarray().ravel()
    best = scores.argmax()
    if scores[best] == 0:
        return "No matching terms"
    pdf, label, quote = pages[best]
    return f"{quote} [PDF {pdf}, printed {label}]"

print(lookup("How many days for shipping?"))
print(lookup("Warranty?"))
~~~

~~~output
Shipping takes five days. [PDF 4, printed 2]
No matching terms
~~~

The second query has no terms in the learned vocabulary. Without the zero check, argmax would select the first page in a tie. A positive score alone still cannot establish that the passage answers the question.

A passage ID such as handbook-v2-p14-c3 lets a user reopen the exact source and distinguish it from a superseded edition.

## Try it

Sample five citations and verify each against the rendered page. Flag image-only pages for OCR.

## Check your reasoning

Verify page numbers against printed labels as well as PDF indices because covers can offset them. Missing text after extraction may indicate an image-only page requiring a different ingestion path.

## Further reading

[Maxime Labonne: LLM Course](https://github.com/mlabonne/llm-course) · [roadmap.sh AI Engineer](https://roadmap.sh/ai-engineer) · [Model Context Protocol docs](https://modelcontextprotocol.io/)

[All topics](../../README.md) · [Previous — Prompt injection, guardrails, privacy, ethics](../p8-13/README.md) · [Next — Build a 50-question test set](../p8-15/README.md)
