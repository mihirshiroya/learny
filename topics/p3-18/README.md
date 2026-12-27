# I can derive the gradient of mean squared error by hand

Phase 3 · Exit test

## Concept

Mean squared error averages squared residuals. Differentiating each term contributes twice the residual times the feature.

### Derive the weight update from residuals

Start by writing the residual as prediction minus observation. The derivative of this residual with respect to the weight is the input feature. Apply the chain rule to its square.

1. For data (1,2) and (2,3) at w=1 the residuals are −1 and −1.
2. Multiply each by twice its input to obtain −2 and −4. The mean derivative is −3.
3. A step of size 0.1 gives a new weight of 1.3. The new squared residuals are 0.49 and 0.16, reducing mean loss from 1 to 0.325.

> [!WARNING]
> Check whether the loss is a sum, mean or half mean. The constant changes the gradient scale and the effective step size.

## Worked example

~~~math
L(w)=\frac{1}{n}\sum_i(wx_i-y_i)^2,\qquad L'(w)=\frac{2}{n}\sum_i x_i(wx_i-y_i)
~~~

For prediction wx and target y, the derivative is 2x(wx−y). At x=2, y=3 and w=1 the derivative is −4.

## Try it

Average across a batch and compare to the central difference of its loss.

## Check your reasoning

For n observations the derivative is (2/n) times the sum of xᵢ(wxᵢ−yᵢ). Evaluate loss at w+h and w−h and divide their difference by 2h.

## Further reading

[Mathematics for Machine Learning (free book)](https://mml-book.github.io/) · [3Blue1Brown](https://www.3blue1brown.com/) · [Khan Academy](https://www.khanacademy.org/math)

[All topics](../../README.md) · [Previous — Simulation that shows the central limit theorem](../p3-17/README.md) · [Next — I can explain eigenvectors and Bayes theorem in plain words](../p3-19/README.md)
