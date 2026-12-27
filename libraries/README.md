# Python and AI library field guide

Use the core Python path first. Treat the other libraries as choices for a task. Start with NumPy, pandas, Matplotlib and scikit-learn before picking a deep learning framework. Each card on the site uses the same rows as this guide.

## Setup and developer tools

Documentation | Practical exercise | Related lesson
---|---|---
[Python](https://docs.python.org/3/tutorial/) | Learn the interpreter, indentation, imports and basic expressions before adding packages. Run one file and identify the Python executable that read it. | [p0-1](../topics/p0-1/README.md)
[uv](https://docs.astral.sh/uv/) | Manage Python versions and locked environments. Add a dependency, inspect the lockfile and recreate the environment with uv sync --locked. | [p0-1](../topics/p0-1/README.md)
[JupyterLab](https://jupyterlab.readthedocs.io/) | Explore intermediate tables and plots in cells. Extract a reusable transformation into a module and rerun the notebook from a clean kernel. | [p0-5](../topics/p0-5/README.md)

## Python programming

Documentation | Practical exercise | Related lesson
---|---|---
[pathlib](https://docs.python.org/3/library/pathlib.html) | Compose portable paths with Path objects. Enumerate a folder of CSV files in sorted order and read each explicitly as UTF-8. | [p1-7](../topics/p1-7/README.md)
[pytest](https://docs.pytest.org/) | Turn input-output examples into parameterized tests. Use tmp_path for isolated file round trips and check failure messages. | [p1-12](../topics/p1-12/README.md)
[Requests](https://requests.readthedocs.io/) | Fetch synchronous HTTP responses with a timeout. Test status handling and JSON parsing separately using a fixture. | [p1-14](../topics/p1-14/README.md)
[HTTPX](https://www.python-httpx.org/) | Reuse an AsyncClient across concurrent requests. Limit concurrency and compare total runtime against sequential calls. | [p1-15](../topics/p1-15/README.md)
[mypy](https://mypy.readthedocs.io/) | Check type annotations before executing a program. Try a dictionary lookup that can return None and narrow it safely. | [p1-11](../topics/p1-11/README.md)
[Ruff](https://docs.astral.sh/ruff/) | Automate Python formatting and static checks. Inspect diagnostics before applying fixes and add the same checks to continuous integration. | [p1-16](../topics/p1-16/README.md)

## Data structures and algorithms

Documentation | Practical exercise | Related lesson
---|---|---
[collections](https://docs.python.org/3/library/collections.html) | Use deque for constant-time operations at either end and Counter for frequency tables. Compare FIFO traversal with a stack. | [p2-4](../topics/p2-4/README.md)
[bisect](https://docs.python.org/3/library/bisect.html) | Find insertion boundaries in sorted arrays. Count equal keys by subtracting bisect_left from bisect_right. | [p2-5](../topics/p2-5/README.md)
[heapq](https://docs.python.org/3/library/heapq.html) | Prioritize minimum cost without sorting the whole frontier. Trace pushes and stale entries during weighted search. | [p2-8](../topics/p2-8/README.md)
[NetworkX](https://networkx.org/documentation/stable/) | Check a hand-built graph algorithm against a reference. Compare shortest-path costs on disconnected and weighted graphs. | [p2-10](../topics/p2-10/README.md)

## Mathematics for machine learning

Documentation | Practical exercise | Related lesson
---|---|---
[NumPy](https://numpy.org/doc/stable/) | Represent batches as dense arrays. Inspect shape, dtype and strides before replacing Python loops with vectorized operations. | [p3-1](../topics/p3-1/README.md)
[SciPy](https://docs.scipy.org/doc/scipy/) | Solve numerical systems and sparse problems. Compare the residual of a direct solve with an iterative solver and check convergence. | [p3-3](../topics/p3-3/README.md)
[SymPy](https://docs.sympy.org/) | Differentiate symbolic expressions to verify hand calculations. Evaluate the result numerically and compare with central differences. | [p3-6](../topics/p3-6/README.md)
[statsmodels](https://www.statsmodels.org/stable/) | Fit interpretable statistical models. Inspect residuals and compare coefficient intervals under ordinary and robust standard errors. | [p3-12](../topics/p3-12/README.md)

## Data handling and visualization

Documentation | Practical exercise | Related lesson
---|---|---
[pandas](https://pandas.pydata.org/docs/) | Clean labeled tables and reconcile aggregates. Validate merge cardinality and count unmatched rows before trusting sums. | [p4-2](../topics/p4-2/README.md)
[Polars](https://docs.pola.rs/) | Build lazy column expressions. Scan a Parquet file, filter before collecting and inspect the optimized query plan. | [p4-2](../topics/p4-2/README.md)
[PyArrow](https://arrow.apache.org/docs/python/) | Move typed columnar data between systems. Write a partitioned Parquet dataset and read only selected columns. | [p4-3](../topics/p4-3/README.md)
[DuckDB](https://duckdb.org/docs/stable/clients/python/overview) | Query local files directly with analytical SQL. Rank rows within each region and compare the result to a pandas group operation. | [p4-5](../topics/p4-5/README.md)
[Beautiful Soup](https://www.crummy.com/software/BeautifulSoup/bs4/doc/) | Parse a saved HTML document with selectors. Keep fixtures for empty pages and changing layouts and respect the source terms. | [p4-6](../topics/p4-6/README.md)
[Matplotlib](https://matplotlib.org/stable/) | Control axes, scales, labels and export resolution. Plot a loss curve with consistent limits across runs. | [p4-9](../topics/p4-9/README.md)
[Seaborn](https://seaborn.pydata.org/) | Map tidy columns to statistical graphics. Compare distribution plots with aggregated means to expose hidden variation. | [p4-9](../topics/p4-9/README.md)
[Plotly](https://plotly.com/python/) | Add hover text and interactive filters to an exploratory plot. Inspect outliers without exposing private row identifiers. | [p4-10](../topics/p4-10/README.md)

## Classical machine learning

Documentation | Practical exercise | Related lesson
---|---|---
[scikit-learn](https://scikit-learn.org/stable/) | Compose transformations with estimators. Tune a pipeline inside validation folds and score the selected model once on held-out rows. | [p5-14](../topics/p5-14/README.md)
[XGBoost](https://xgboost.readthedocs.io/) | Fit regularized boosted trees for tables. Track validation loss by round and choose a stopping point without inspecting the test set. | [p5-9](../topics/p5-9/README.md)
[LightGBM](https://lightgbm.readthedocs.io/) | Explore histogram-based leaf-wise growth. Limit leaves and minimum observations per leaf to reduce overfitting on small samples. | [p5-9](../topics/p5-9/README.md)
[CatBoost](https://catboost.ai/docs/) | Train with native categorical features. Compare against one-hot encoding using the same data split and class metric. | [p5-9](../topics/p5-9/README.md)
[Optuna](https://optuna.readthedocs.io/) | Define a search objective and a trial budget. Record the validation score per trial and reserve an external test set. | [p5-14](../topics/p5-14/README.md)
[imbalanced-learn](https://imbalanced-learn.org/stable/) | Resample rare examples inside each training fold. Evaluate on unchanged validation prevalence and compare with class weighting. | [p5-15](../topics/p5-15/README.md)
[SHAP](https://shap.readthedocs.io/) | Inspect local model attributions. Confirm that baseline and feature contributions reconstruct the explained output in its original units. | [p5-15](../topics/p5-15/README.md)
[UMAP](https://umap-learn.readthedocs.io/) | Explore nonlinear neighborhoods. Vary seeds and n_neighbors and measure which high-dimensional neighbors survive the projection. | [p5-17](../topics/p5-17/README.md)
[sktime](https://www.sktime.net/) | Define forecasting horizons and rolling evaluation. Beat a seasonal baseline consistently across several forecast origins. | [p5-20](../topics/p5-20/README.md)
[Streamlit](https://docs.streamlit.io/) | Wrap a fitted pipeline in a data app. Validate inputs on submission and cache the model separately from user-specific data. | [p5-25](../topics/p5-25/README.md)

## Deep learning

Documentation | Practical exercise | Related lesson
---|---|---
[PyTorch](https://docs.pytorch.org/docs/stable/) | Differentiate tensor programs and train custom modules. Check gradients and deliberately overfit one tiny batch before scaling. | [p6-4](../topics/p6-4/README.md)
[torchvision](https://docs.pytorch.org/vision/stable/) | Reuse vision datasets, transforms and pretrained weights. Match the normalization expected by the chosen checkpoint. | [p6-8](../topics/p6-8/README.md)
[TensorFlow](https://www.tensorflow.org/guide) | Build a tf.data input pipeline and inspect a batch before training. Compare eager execution with a traced function on repeated calls. | [p6-15](../topics/p6-15/README.md)
[Keras](https://keras.io/guides/) | Compose a classifier with layers, compile and fit. Set from_logits consistently with the output layer and inspect validation history. | [p6-15](../topics/p6-15/README.md)
[JAX](https://docs.jax.dev/en/latest/) | Transform pure array functions with grad, jit and vmap. Separate compilation time from steady-state runtime and synchronize results. | [p6-2](../topics/p6-2/README.md)
[TensorBoard](https://www.tensorflow.org/tensorboard) | Visualize loss, gradient histograms and learning rates. Compare two runs with one changed setting and identical evaluation intervals. | [p6-14](../topics/p6-14/README.md)

## Vision, NLP, Transformers and generative AI

Documentation | Practical exercise | Related lesson
---|---|---
[OpenCV](https://docs.opencv.org/4.x/) | Process images and video frames. Convert BGR to RGB explicitly and verify that resizing also transforms the box coordinates. | [p7-1](../topics/p7-1/README.md)
[Pillow](https://pillow.readthedocs.io/) | Load, orient and resize images for inference. Check color mode, EXIF orientation and aspect ratio against training preprocessing. | [p7-1](../topics/p7-1/README.md)
[spaCy](https://spacy.io/usage) | Build language-specific token and entity pipelines. Inspect part-of-speech tags and compare lemmas for ambiguous words in context. | [p7-2](../topics/p7-2/README.md)
[NLTK](https://www.nltk.org/) | Explore classical NLP with tokenizers and stemmers. Inspect stemming errors before using those features in a classifier. | [p7-2](../topics/p7-2/README.md)
[Tokenizers](https://huggingface.co/docs/tokenizers/) | Train subword vocabularies on training text alone. Track token count and unknown-token behavior as vocabulary size changes. | [p7-3](../topics/p7-3/README.md)
[Transformers](https://huggingface.co/docs/transformers/) | Pair pretrained models with compatible tokenizers. Inspect attention masks, logits and model revision before evaluating. | [p7-8](../topics/p7-8/README.md)
[Datasets](https://huggingface.co/docs/datasets/) | Load versioned datasets and apply batched transforms. Verify train and evaluation documents do not overlap by ID. | [p7-8](../topics/p7-8/README.md)
[Diffusers](https://huggingface.co/docs/diffusers/) | Study iterative denoising with interchangeable schedulers. Compare output variability and time at different inference step counts. | [p7-10](../topics/p7-10/README.md)
[Gymnasium](https://gymnasium.farama.org/) | Learn the reset and step contracts in a small control environment. Log termination and truncation separately for each episode. | [p7-18](../topics/p7-18/README.md)
[Stable-Baselines3](https://stable-baselines3.readthedocs.io/) | Compare a DQN agent against random actions on discrete control. Evaluate across held-out seeds with exploration turned off. | [p7-12](../topics/p7-12/README.md)

## LLM engineering, RAG and agents

Documentation | Practical exercise | Related lesson
---|---|---
[Sentence Transformers](https://www.sbert.net/) | Encode passages for semantic search. Compare exact cosine ranking with keyword matches on paraphrases and rare identifiers. | [p8-5](../topics/p8-5/README.md)
[FAISS](https://faiss.ai/) | Index dense vectors locally. Start with exact search, then compare approximate recall, memory footprint and query latency. | [p8-5](../topics/p8-5/README.md)
[Chroma](https://docs.trychroma.com/) | Store documents with IDs and metadata. Filter by source version before ranking and verify deletion of obsolete chunks. | [p8-5](../topics/p8-5/README.md)
[Qdrant](https://qdrant.tech/documentation/) | Combine vector similarity with payload filters. Measure recall and latency as filtering becomes more selective. | [p8-5](../topics/p8-5/README.md)
[LlamaIndex](https://docs.llamaindex.ai/) | Assemble ingestion, indexing and querying stages. Preserve original page metadata so an answer can point back to evidence. | [p8-6](../topics/p8-6/README.md)
[LangChain](https://docs.langchain.com/oss/python/langchain/overview) | Connect retrievers, prompts and model adapters. Inspect retrieved passages before sending context to the generator. | [p8-7](../topics/p8-7/README.md)
[LangGraph](https://docs.langchain.com/oss/python/langgraph/overview) | Model agent steps as explicit state transitions. Add a stop condition, replay a failed state and bound total tool calls. | [p8-9](../topics/p8-9/README.md)
[MCP Python SDK](https://github.com/modelcontextprotocol/python-sdk) | Expose a local read-only resource and a typed lookup tool. Test how the client handles an unavailable capability. | [p8-10](../topics/p8-10/README.md)
[PEFT](https://huggingface.co/docs/peft/) | Attach small trainable adapters to a frozen model. Inspect trainable parameter counts and compare with the original checkpoint. | [p8-11](../topics/p8-11/README.md)
[bitsandbytes](https://huggingface.co/docs/bitsandbytes/) | Explore low-precision storage on supported hardware. Measure total device memory and quality alongside nominal bit width. | [p8-12](../topics/p8-12/README.md)
[vLLM](https://docs.vllm.ai/) | Serve compatible open-weight models with continuous batching. Measure time to first token separately from generation speed. | [p8-12](../topics/p8-12/README.md)
[pypdf](https://pypdf.readthedocs.io/) | Extract text page by page. Flag scanned pages with little text and preserve page numbers in chunk metadata. | [p8-14](../topics/p8-14/README.md)
[Ragas](https://docs.ragas.io/) | Evaluate retrieval and generated claims. Compare judge scores with a hand-labeled sample and inspect disagreements. | [p8-8](../topics/p8-8/README.md)

## MLOps, system design and capstone

Documentation | Practical exercise | Related lesson
---|---|---
[FastAPI](https://fastapi.tiangolo.com/) | Build a typed prediction endpoint. Check validation failures, version identifiers and latency with synthetic requests. | [p9-1](../topics/p9-1/README.md)
[Pydantic](https://docs.pydantic.dev/) | Validate data at API boundaries. Reject nonfinite values, constrain ranges and forbid unexpected fields for strict contracts. | [p9-1](../topics/p9-1/README.md)
[MLflow](https://mlflow.org/docs/latest/) | Associate experiments with metrics and artifacts. Reload the chosen version and reproduce a recorded prediction. | [p9-3](../topics/p9-3/README.md)
[DVC](https://dvc.org/doc) | Track dataset revisions and transformation dependencies. Change one input and inspect which stages must rerun. | [p9-3](../topics/p9-3/README.md)
[Airflow](https://airflow.apache.org/docs/) | Schedule dependency graphs with explicit retry behavior. Backfill one partition twice to test idempotence. | [p9-8](../topics/p9-8/README.md)
[Prefect](https://docs.prefect.io/) | Orchestrate Python functions and observe state transitions. Retry transient reads without duplicating downstream writes. | [p9-8](../topics/p9-8/README.md)
[Evidently](https://docs.evidentlyai.com/) | Compare reference and current feature distributions. Investigate flagged drift alongside label quality and sample size. | [p9-6](../topics/p9-6/README.md)
[ONNX Runtime](https://onnxruntime.ai/docs/) | Serve a portable model on a compatible execution provider. Compare outputs to the source framework within a chosen tolerance. | [p9-7](../topics/p9-7/README.md)
[Ray](https://docs.ray.io/) | Distribute independent work across processes or machines. Measure scheduling and serialization overhead before increasing parallelism. | [p9-7](../topics/p9-7/README.md)

