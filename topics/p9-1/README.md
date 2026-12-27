# FastAPI model service

Phase 9 · Week 30: serving

## Concept

FastAPI maps validated request models to handlers. Load a trusted model once at startup, apply the same preprocessing as training and return a typed response.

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

## Try it

Test a valid request, missing field and unsupported category with TestClient and verify status codes.

## Further reading

[Made With ML](https://madewithml.com/) · [MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp) · [Full Stack Deep Learning](https://fullstackdeeplearning.com/)

[All topics](../../README.md) · [Previous — I report quality with numbers, not impressions](../p8-20/README.md) · [Next — Docker](../p9-2/README.md)
