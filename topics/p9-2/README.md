# Docker

Phase 9 · Week 30: serving

## Concept

A Docker image packages a filesystem and startup command. A container is a running instance with its own writable layer. Reusable dependency layers speed rebuilds.

### Understand the build cache

A small inference service changes its Python source daily and its dependencies monthly. Docker can reuse earlier layers when their inputs remain stable.

1. Choose a compatible base image and copy the locked dependency list first. Install packages in a separate layer.
2. Copy the application source afterward. Editing the handler now leaves the dependency installation reusable.
3. Run under an unprivileged account and verify the process listens on the container interface. Map the service port when starting the container.

> [!WARNING]
> A file deleted in a later layer can remain in the image history. Exclude local credentials and private training data from the build context.

## Worked example

For a project containing app.py with a FastAPI object named app, use this Dockerfile alongside a pinned requirements.txt containing FastAPI and Uvicorn.

~~~dockerfile
FROM python:3.12-slim
WORKDIR /srv
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY app.py .
USER 10001
CMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "8000"]
~~~

~~~bash
docker build -t ticket-api .
docker run --rm -p 127.0.0.1:8080:8000 ticket-api
~~~

Open /docs on localhost port 8080. The left port belongs to the host and the right port belongs to the container. This example assumes the app needs no local writes.

Copy the lockfile and install dependencies before copying application code. Rebuilding after a code change can then reuse the dependency layer.

## Try it

Run as a non-root user with a read-only model mount. Confirm configuration comes from runtime settings.

## Check your reasoning

A useful smoke test starts a clean container using only documented mounts and environment settings. Check that the runtime user can read the artifact without needing write access to it.

## Further reading

[Made With ML](https://madewithml.com/) · [MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp) · [Full Stack Deep Learning](https://fullstackdeeplearning.com/)

[All topics](../../README.md) · [Previous — FastAPI model service](../p9-1/README.md) · [Next — Model and data versioning (MLflow, DVC)](../p9-3/README.md)
