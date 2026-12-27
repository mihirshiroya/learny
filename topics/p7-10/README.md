# VAEs, GANs, diffusion models

Phase 7 · Week 26: generative and RL

## Concept

A VAE regularizes a latent distribution while reconstructing inputs. A GAN trains a generator against a discriminator. Diffusion learns to reverse a sequence of noise additions.

## Worked example

A generator producing one plausible example repeatedly may score well on realism but lacks diversity. Diffusion sampling trades iterative compute for quality.

## Try it

Compare diversity, reconstruction behavior and sampling latency on a fixed image set.

## Check your reasoning

A VAE trades reconstruction against latent regularization. GAN training can collapse to a few outputs. Diffusion needs repeated denoising evaluations. Report sample count and compute budget with any comparison.

## Further reading

[Hugging Face courses](https://huggingface.co/learn) · [Stanford CS224n](https://web.stanford.edu/class/cs224n/) · [Stanford CS231n](https://cs231n.stanford.edu/) · [OpenAI Spinning Up (RL theory)](https://spinningup.openai.com/)

[All topics](../../README.md) · [Previous — Multimodal models](../p7-9/README.md) · [Next — Markov decision processes](../p7-11/README.md)
