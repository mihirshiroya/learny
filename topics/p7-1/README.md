# Object detection and segmentation

Phase 7 · Week 24: vision and NLP

## Concept

Detection predicts a class and box per object. Semantic segmentation predicts a class per pixel. Instance segmentation also distinguishes separate objects of the same class.

## Worked example

Two overlapping cars may share one semantic mask but need two instance masks. Intersection over union divides overlap area by union area.

~~~python
def iou(area_a, area_b, intersection):
    return intersection / (area_a + area_b - intersection)
assert iou(12, 12, 6) == 1/3
~~~

## Try it

Compute IoU when two boxes of area 12 overlap by 6. Explain why pixel accuracy can hide small missed objects.

## Check your reasoning

Union area is 12+12−6=18, so IoU is 1/3. A model marking every pixel as background achieves 99% accuracy when the object occupies only 1%, yet object IoU is zero.

## Further reading

[Hugging Face courses](https://huggingface.co/learn) · [Stanford CS224n](https://web.stanford.edu/class/cs224n/) · [Stanford CS231n](https://cs231n.stanford.edu/) · [OpenAI Spinning Up (RL theory)](https://spinningup.openai.com/)

[All topics](../../README.md) · [Previous — I can diagnose a loss curve](../p6-22/README.md) · [Next — Text cleaning, stemming, lemmatization](../p7-2/README.md)
