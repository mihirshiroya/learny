# FastAPI model service

Phase 9 · Week 30: serving

## Concept

FastAPI maps validated request models to handlers. Load a trusted model once at startup, apply the same preprocessing as training and return a typed response.

### Follow a prediction request

A client posts a JSON object containing the age of an account in days. The service predicts whether a support ticket needs priority review.

1. Declare the field as a nonnegative integer. FastAPI parses the body and returns a validation error for a negative age before calling the model.
2. Convert the validated object into the same feature order used in training. Reuse the model loaded during application startup.
3. Check the response schema for a finite score and model version. Test the endpoint with one valid body and one rejected body.

> [!WARNING]
> An async handler still blocks its event loop during heavy CPU work. Measure concurrent requests before selecting a worker strategy.

## Worked example

An endpoint taking a finite numeric feature vector should reject wrong dimensions before prediction. Include model version with the result.

~~~python
from fastapi import FastAPI
from pydantic import BaseModel, FiniteFloat
app = FastAPI()

class Input(BaseModel):
    hours: FiniteFloat

@app.post("/predict")
def predict(row: Input):
    return {"score": 2.0 * row.hours, "model": "toy-v1"}

assert predict(Input(hours=3)).get("score") == 6
~~~

> [!NOTE]
> The assertions check the result directly. A successful run finishes silently. Change one expected value to see which assertion fails.

## Try it

Test a valid request, missing field and unsupported category with TestClient and verify status codes.

## Check your reasoning

A valid request returns the numeric score and model version. Invalid bodies normally return HTTP 422 under FastAPI validation. Calling the Python function directly does not test HTTP routing or serialization.

## Further reading

[Made With ML](https://madewithml.com/) · [MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp) · [Full Stack Deep Learning](https://fullstackdeeplearning.com/)

[All topics](../../README.md) · [Previous — I report quality with numbers, not impressions](../p8-20/README.md) · [Next — Docker](../p9-2/README.md)
