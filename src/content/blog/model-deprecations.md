---
title: "How to handle model deprecations"
description: "Each model swap carries a risk of regression in your product. The bare minimum: run old and new side by side on 5 real inputs per call site, then turn what you find into evals."
date: 2026-11-14
tags: ["AI", "LLM", "evals"]
---

Model deprecations from vendors like OpenAI arrive frequently and with little notice, and each model swap carries a risk of regression in your product. I'm looking at one right now, since gpt-5-mini (and several other models in the family) shuts down December 11.

Maintaining software has always meant upgrading library versions fairly regularly, and a major change comes with a bit of risk and some code change. But model swaps are trickier both because the impact of a swap is more subtle and because they happen so often!

With the swap I'm looking at now, the officially recommended replacement for gpt-5-mini is gpt-6.1-terra, which costs about 4x more. So I also want to evaluate gpt-6-luna, which is slightly cheaper. How do I know there won't be a drop in capability or style?

The absolute best way to do this is against an established eval suite. But, unfortunately, many companies don't have great coverage for these. So what I recommend as the bare minimum is to pick 5 diverse real inputs for each place you call the model, run old and new side by side, and review the outputs for the outcome you want. Make the swap selection based on vibes (yes, a structured vibe check is better than a blind swap).

But then, don't stop! While you're doing this manual work, encode your findings into evals for one or two of your highest impact surfaces. This will help you when you face your next deprecation.
