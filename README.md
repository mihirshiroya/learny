# Learny · AI and machine learning with Python

[Explore 73 Python libraries and tools](libraries/README.md) · [Course sequence](#references-and-sequence)

A 32-week project path with 193 topic guides. Start with the first phase or jump to a project. Each linked README explains a concept, works through a concrete case and ends with a task and a self-check. Follow the numbered sequence within each module. Mark a step complete when you can **predict the result, explain an error and solve a variation**.

## Explore a lesson

The course includes 100 runnable Python labs. For a first pass, try [building a mixed-data pipeline](topics/p5-22/README.md) · Python lab, [tracing attention](topics/p7-5/README.md) or [retrieving a cited passage](topics/p8-14/README.md) · Python lab. Predict the output, run the code, then change one input and explain what changed.

The web reader renders the same topic files with highlighted code, equations, tables and expandable solutions. Press **/** to search by lesson or phase. Progress stays in your browser.

## Study setup

Use Python 3.12 in a dedicated environment. Save each Python block as its own script and run it from a terminal. Some examples print values, others finish silently if their assertions hold. The chart example writes trips.png in the working directory. The FastAPI example uses a toy score and runs without a server.

~~~sh
python -m venv .venv
source .venv/bin/activate
python -m pip install numpy pandas matplotlib scikit-learn fastapi "pydantic>=2" pytest
python -m pip install torch --index-url https://download.pytorch.org/whl/cpu
python tests/examples.py
~~~

On Windows activate with `.venv\Scripts\Activate.ps1` in PowerShell. For other platforms or GPU support use the [PyTorch installer](https://pytorch.org/get-started/locally/). Weeks 1–8 start with the standard library. Install larger packages only when you reach them if you prefer.

## Website

[Deploy a public copy to Netlify](https://app.netlify.com/start/deploy?repository=https://github.com/mihirshiroya/learny). Sign in and confirm deployment. Netlify serves the website at the domain root and runs the release tests before publishing.

With Node 24 run `npm ci`, then `npm run dev` and visit the printed address under `/learny/`. Run `npm run build && node --test` before release. Progress lives in browser storage on each origin. Export a copy from Progress before switching devices or domains.

To create a single-file copy, run `node scripts/standalone.mjs` after the build and tests. Open `dist/Learny.html` in a modern browser. Storage for local files varies by browser, so export a backup before moving the file.

The roadmap sequence and permanent IDs live in `src/data/roadmap.json`. Update the corresponding `topics/<id>/README.md` to change a lesson. Keep its headings and Python fence intact for the static site.

## References and sequence

The supplied AI/ML Zero to Master plan sets the milestones. Related maps from roadmap.sh cover [Python](https://roadmap.sh/python), [algorithms](https://roadmap.sh/datastructures-and-algorithms), [ML](https://roadmap.sh/machine-learning), [AI engineering](https://roadmap.sh/ai-engineer) and [MLOps](https://roadmap.sh/mlops). The visual design draws on [OpenUI](https://github.com/thesysdev/openui). Learny uses Astro and plain JavaScript.

## 0 · Setup and developer tools

Weeks 1 · Get a working machine and publish your first repository.

### Tools

- [Install Python, VS Code and uv (or venv + pip)](topics/p0-1/README.md) · Python lab
- [Terminal basics: files, folders, pipes, environment variables](topics/p0-2/README.md) · Python lab
- [Git: init, commit, branch, merge, pull request](topics/p0-3/README.md)
- [GitHub account, README writing in Markdown](topics/p0-4/README.md)
- [Jupyter and Google Colab (free GPU access, subject to limits)](topics/p0-5/README.md) · Python lab

### Project: Portfolio repository

- [Create a profile README with your 8-month plan](topics/p0-6/README.md)
- [Create one repository per phase (or one with phase folders)](topics/p0-7/README.md)
- [Start a weekly learning log](topics/p0-8/README.md)

### Exit test

- [I can clone, branch, commit and open a pull request without a guide](topics/p0-9/README.md)

## 1 · Python programming

Weeks 2-5 · Write clean, tested Python programs.

### Week 2: basics

- [Variables, data types, operators](topics/p1-1/README.md) · Python lab
- [Conditionals and loops](topics/p1-2/README.md) · Python lab
- [Strings, lists, tuples, sets, dictionaries](topics/p1-3/README.md) · Python lab

### Week 3: structure

- [Functions, scope, lambda, recursion](topics/p1-4/README.md) · Python lab
- [Modules and packages](topics/p1-5/README.md)
- [Exceptions and debugging](topics/p1-6/README.md) · Python lab
- [File handling: text, CSV, JSON](topics/p1-7/README.md) · Python lab

### Week 4: deeper Python

- [OOP: classes, inheritance, dataclasses](topics/p1-8/README.md) · Python lab
- [Comprehensions, iterators, generators](topics/p1-9/README.md) · Python lab
- [Decorators and context managers](topics/p1-10/README.md) · Python lab
- [Type hints](topics/p1-11/README.md) · Python lab

### Week 5: engineering

- [pytest unit tests](topics/p1-12/README.md) · Python lab
- [Virtual environments and dependencies](topics/p1-13/README.md)
- [HTTP and calling APIs](topics/p1-14/README.md) · Python lab
- [async / await basics](topics/p1-15/README.md) · Python lab
- [Code style with ruff](topics/p1-16/README.md)

### Project: Expense tracker CLI

- [Add, edit, delete and filter expenses](topics/p1-17/README.md) · Python lab
- [Save to CSV or JSON with input validation](topics/p1-18/README.md) · Python lab
- [Monthly summary report](topics/p1-19/README.md) · Python lab
- [At least 15 tests and a clear README](topics/p1-20/README.md)

### Exit test

- [I can build a small program from a written spec in one day](topics/p1-21/README.md)
- [I can explain list vs dictionary and when to use a class](topics/p1-22/README.md)

## 2 · Data structures and algorithms

Weeks 6-8 · Think about efficiency and solve problems. Keep practising 3 problems a week afterwards.

### Week 6: linear structures

- [Big-O time and space](topics/p2-1/README.md)
- [Arrays, strings, hashing](topics/p2-2/README.md) · Python lab
- [Two pointers, sliding window](topics/p2-3/README.md) · Python lab
- [Stacks, queues, linked lists](topics/p2-4/README.md) · Python lab

### Week 7: search and trees

- [Binary search](topics/p2-5/README.md) · Python lab
- [Sorting: merge, quick, counting](topics/p2-6/README.md) · Python lab
- [Trees, binary search trees, traversals](topics/p2-7/README.md) · Python lab
- [Heaps, priority queues, tries](topics/p2-8/README.md) · Python lab

### Week 8: graphs and strategy

- [Graphs: BFS, DFS, topological sort](topics/p2-9/README.md) · Python lab
- [Dijkstra and A*](topics/p2-10/README.md) · Python lab
- [Recursion and backtracking](topics/p2-11/README.md) · Python lab
- [Greedy and dynamic programming](topics/p2-12/README.md) · Python lab
- [Discrete maths: sets, logic, counting](topics/p2-13/README.md) · Python lab

### Project: Route-finding visualizer

- [Grid map with walls and weights](topics/p2-14/README.md)
- [Implement BFS, DFS, Dijkstra and A* yourself](topics/p2-15/README.md)
- [Animate visited cells and the final path](topics/p2-16/README.md)
- [Compare run time and nodes visited](topics/p2-17/README.md)

### Exit test

- [I solved 40 problems, including 10 of medium difficulty](topics/p2-18/README.md)
- [I can state the complexity of each algorithm I used](topics/p2-19/README.md)

## 3 · Mathematics for machine learning

Weeks 9-12 · Understand why models work. Code every idea in NumPy.

### Weeks 9-10: linear algebra

- [Vectors, matrices, dot product, norms](topics/p3-1/README.md) · Python lab
- [Matrix multiplication and transformations](topics/p3-2/README.md) · Python lab
- [Determinant, inverse, rank](topics/p3-3/README.md) · Python lab
- [Eigenvalues, eigenvectors, SVD](topics/p3-4/README.md) · Python lab

### Week 11: calculus and optimization

- [Derivatives and partial derivatives](topics/p3-5/README.md) · Python lab
- [Chain rule](topics/p3-6/README.md)
- [Gradient, Jacobian, Hessian](topics/p3-7/README.md)
- [Gradient descent, SGD, convexity](topics/p3-8/README.md) · Python lab

### Week 12: probability and statistics

- [Conditional probability and Bayes theorem](topics/p3-9/README.md) · Python lab
- [Random variables and distributions](topics/p3-10/README.md) · Python lab
- [Mean, variance, covariance, correlation](topics/p3-11/README.md) · Python lab
- [Sampling, confidence intervals, hypothesis tests](topics/p3-12/README.md) · Python lab
- [Maximum likelihood; entropy and cross-entropy](topics/p3-13/README.md) · Python lab

### Project: Math-from-scratch library

- [Matrix operations with tests against NumPy](topics/p3-14/README.md)
- [PCA using eigen decomposition](topics/p3-15/README.md) · Python lab
- [Gradient descent with a loss-curve plot](topics/p3-16/README.md)
- [Simulation that shows the central limit theorem](topics/p3-17/README.md) · Python lab

### Exit test

- [I can derive the gradient of mean squared error by hand](topics/p3-18/README.md)
- [I can explain eigenvectors and Bayes theorem in plain words](topics/p3-19/README.md)

## 4 · Data handling and visualization

Weeks 13-15 · Turn messy data into reliable tables and clear findings.

### Week 13: libraries

- [NumPy arrays, broadcasting, vectorization](topics/p4-1/README.md) · Python lab
- [Pandas: select, group, merge, reshape](topics/p4-2/README.md) · Python lab
- [Data formats: CSV, JSON, Excel, Parquet](topics/p4-3/README.md) · Python lab

### Week 14: SQL and collection

- [SELECT, WHERE, GROUP BY, JOIN](topics/p4-4/README.md) · Python lab
- [Subqueries, CTEs, window functions](topics/p4-5/README.md) · Python lab
- [Data from APIs and basic web scraping (follow site terms)](topics/p4-6/README.md)
- [SQL vs NoSQL basics](topics/p4-7/README.md)

### Week 15: cleaning and EDA

- [Missing values, duplicates, outliers](topics/p4-8/README.md) · Python lab
- [Matplotlib and Seaborn](topics/p4-9/README.md) · Python lab
- [Exploratory data analysis](topics/p4-10/README.md)
- [Data leakage and bias awareness](topics/p4-11/README.md)

### Project: City data analysis report

- [Pick a public dataset with 100k+ rows](topics/p4-12/README.md)
- [Clean it with a repeatable script](topics/p4-13/README.md)
- [Answer 8 questions using SQL and Pandas](topics/p4-14/README.md)
- [Publish a notebook with charts and conclusions](topics/p4-15/README.md)

### Exit test

- [I can clean an unfamiliar dataset and defend each decision](topics/p4-16/README.md)

## 5 · Classical machine learning

Weeks 16-19 · Train, evaluate and explain models on tabular data.

### Week 16: foundations

- [ML workflow, train / validation / test split](topics/p5-1/README.md) · Python lab
- [Linear and polynomial regression](topics/p5-2/README.md) · Python lab
- [Logistic regression](topics/p5-3/README.md) · Python lab
- [Bias-variance, over/underfitting](topics/p5-4/README.md)
- [Lasso, Ridge, ElasticNet](topics/p5-5/README.md) · Python lab

### Week 17: supervised algorithms

- [KNN and Naive Bayes](topics/p5-6/README.md)
- [Support vector machines](topics/p5-7/README.md)
- [Decision trees and random forests](topics/p5-8/README.md) · Python lab
- [Gradient boosting and XGBoost](topics/p5-9/README.md)

### Week 18: evaluation and features

- [Confusion matrix, precision, recall, F1](topics/p5-10/README.md) · Python lab
- [ROC-AUC, PR-AUC, log loss; MAE, MSE, RMSE, R-squared](topics/p5-11/README.md) · Python lab
- [K-fold, leave-one-out, time-based validation](topics/p5-12/README.md) · Python lab
- [Encoding, scaling, feature selection](topics/p5-13/README.md)
- [scikit-learn pipelines and hyperparameter tuning](topics/p5-14/README.md) · Python lab
- [Class imbalance, SHAP explainability](topics/p5-15/README.md)

### Week 19: unsupervised and more

- [K-means, hierarchical clustering, DBSCAN](topics/p5-16/README.md) · Python lab
- [PCA, t-SNE, UMAP](topics/p5-17/README.md)
- [Anomaly detection](topics/p5-18/README.md) · Python lab
- [Recommendation systems](topics/p5-19/README.md)
- [Time series forecasting](topics/p5-20/README.md) · Python lab

### Project: Customer churn prediction system

- [Implement linear and logistic regression from scratch first](topics/p5-21/README.md) · Python lab
- [Build a full scikit-learn pipeline](topics/p5-22/README.md) · Python lab
- [Compare at least 4 models with cross-validation](topics/p5-23/README.md)
- [Explain predictions with SHAP](topics/p5-24/README.md)
- [Save the model and demo it in Streamlit](topics/p5-25/README.md)

### Exit test

- [I can choose a metric from the business cost of errors](topics/p5-26/README.md)
- [I can spot data leakage in a pipeline](topics/p5-27/README.md)

## 6 · Deep learning

Weeks 20-23 · Build and debug neural networks.

### Week 20: neural networks

- [Perceptron and multilayer perceptron](topics/p6-1/README.md) · Python lab
- [Forward and backpropagation](topics/p6-2/README.md) · Python lab
- [Activations, softmax, loss functions](topics/p6-3/README.md) · Python lab

### Week 21: PyTorch and training

- [Tensors, autograd, datasets, data loaders](topics/p6-4/README.md) · Python lab
- [SGD, momentum, Adam, learning-rate schedules](topics/p6-5/README.md)
- [Vanishing gradients, initialization](topics/p6-6/README.md)
- [Dropout, batch norm, early stopping](topics/p6-7/README.md)

### Week 22: convolutional networks

- [Convolution and pooling](topics/p6-8/README.md) · Python lab
- [ResNet and modern architectures](topics/p6-9/README.md)
- [Data augmentation and transfer learning](topics/p6-10/README.md)

### Week 23: sequences

- [RNN, LSTM, GRU](topics/p6-11/README.md)
- [Embeddings](topics/p6-12/README.md) · Python lab
- [Autoencoders](topics/p6-13/README.md)
- [Experiment tracking](topics/p6-14/README.md)
- [Awareness of TensorFlow / Keras](topics/p6-15/README.md)

### Project: Plant disease image classifier

- [Write a small neural network in NumPy first](topics/p6-16/README.md) · Python lab
- [Train a CNN baseline in PyTorch](topics/p6-17/README.md) · Python lab
- [Improve it with transfer learning](topics/p6-18/README.md)
- [Analyse errors with a confusion matrix](topics/p6-19/README.md)
- [Publish a web demo](topics/p6-20/README.md)

### Exit test

- [I can write a training loop from memory](topics/p6-21/README.md) · Python lab
- [I can diagnose a loss curve](topics/p6-22/README.md)

## 7 · Vision, NLP, Transformers and generative AI

Weeks 24-26 · Understand the architectures behind modern AI.

### Week 24: vision and NLP

- [Object detection and segmentation](topics/p7-1/README.md) · Python lab
- [Text cleaning, stemming, lemmatization](topics/p7-2/README.md)
- [Tokenization (word and subword)](topics/p7-3/README.md)
- [TF-IDF, word embeddings, sentiment analysis](topics/p7-4/README.md) · Python lab

### Week 25: Transformers

- [Self-attention and multi-head attention](topics/p7-5/README.md) · Python lab
- [Positional encoding, encoder and decoder](topics/p7-6/README.md)
- [BERT vs GPT families](topics/p7-7/README.md)
- [Hugging Face Transformers](topics/p7-8/README.md)
- [Multimodal models](topics/p7-9/README.md)

### Week 26: generative and RL

- [VAEs, GANs, diffusion models](topics/p7-10/README.md)
- [Markov decision processes](topics/p7-11/README.md) · Python lab
- [Q-learning and Deep Q-networks](topics/p7-12/README.md) · Python lab
- [Policy gradients and actor-critic](topics/p7-13/README.md)

### Project: Mini-GPT from scratch

- [Build a tokenizer](topics/p7-14/README.md) · Python lab
- [Implement attention and a Transformer block](topics/p7-15/README.md) · Python lab
- [Train a small character or token model](topics/p7-16/README.md) · Python lab
- [Generate text and compare sampling settings](topics/p7-17/README.md) · Python lab
- [Mini-task: train an agent on a Gymnasium environment](topics/p7-18/README.md)

### Exit test

- [I can draw a Transformer block and explain each part](topics/p7-19/README.md)

## 8 · LLM engineering, RAG and agents

Weeks 27-29 · Build reliable applications on large language models.

### Week 27: LLM basics

- [Tokens, context windows, sampling, cost](topics/p8-1/README.md) · Python lab
- [Model APIs and open models](topics/p8-2/README.md)
- [Prompt and context engineering](topics/p8-3/README.md)
- [Structured output and tool calling](topics/p8-4/README.md) · Python lab

### Week 28: retrieval

- [Embeddings and vector databases](topics/p8-5/README.md) · Python lab
- [Chunking and hybrid search](topics/p8-6/README.md) · Python lab
- [Reranking](topics/p8-7/README.md)
- [RAG evaluation: retrieval and faithfulness](topics/p8-8/README.md) · Python lab

### Week 29: agents and tuning

- [Agent loop, memory, planning](topics/p8-9/README.md) · Python lab
- [Model Context Protocol (MCP)](topics/p8-10/README.md)
- [Fine-tuning with LoRA / QLoRA](topics/p8-11/README.md) · Python lab
- [Quantization and local inference](topics/p8-12/README.md)
- [Prompt injection, guardrails, privacy, ethics](topics/p8-13/README.md)

### Project: Document assistant with evaluation

- [Ingest PDFs and answer with source citations](topics/p8-14/README.md) · Python lab
- [Build a 50-question test set](topics/p8-15/README.md)
- [Measure and improve retrieval quality](topics/p8-16/README.md) · Python lab
- [Add one agent tool with limits on what it may do](topics/p8-17/README.md)
- [Test against prompt injection](topics/p8-18/README.md)

### Exit test

- [I can say when to use prompting, RAG or fine-tuning](topics/p8-19/README.md)
- [I report quality with numbers, not impressions](topics/p8-20/README.md)

## 9 · MLOps, system design and capstone

Weeks 30-32 · Ship a complete product and prepare for interviews.

### Week 30: serving

- [FastAPI model service](topics/p9-1/README.md) · Python lab
- [Docker](topics/p9-2/README.md)
- [Model and data versioning (MLflow, DVC)](topics/p9-3/README.md)
- [CI/CD with GitHub Actions](topics/p9-4/README.md)

### Week 31: operations

- [Cloud deployment basics](topics/p9-5/README.md)
- [Logging, monitoring, data drift](topics/p9-6/README.md) · Python lab
- [Cost, latency and scaling](topics/p9-7/README.md) · Python lab
- [Data pipelines and orchestration](topics/p9-8/README.md) · Python lab
- [Kubernetes concepts](topics/p9-9/README.md)

### Week 32: career

- [ML system design practice](topics/p9-10/README.md)
- [Uncertainty estimation and responsible AI](topics/p9-11/README.md) · Python lab
- [Resume, portfolio and mock interviews](topics/p9-12/README.md)
- [Read and summarise 2 research papers](topics/p9-13/README.md)

### Project: Capstone: end-to-end AI product (start planning in week 27)

- [Write a one-page problem statement and success metric](topics/p9-14/README.md) · Python lab
- [Build data pipeline, model or LLM layer, API and UI](topics/p9-15/README.md) · Python lab
- [Containerize and deploy with CI/CD](topics/p9-16/README.md)
- [Add tests, evaluation and monitoring](topics/p9-17/README.md) · Python lab
- [Publish a README, architecture diagram and demo video](topics/p9-18/README.md)

### Exit test

- [A stranger can use my live demo](topics/p9-19/README.md)
- [I can defend every design choice for 30 minutes](topics/p9-20/README.md)

