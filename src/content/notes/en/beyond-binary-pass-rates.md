---
title: "Beyond Pass@1: Step-Level Reliability and Silent Failures in Multi-Turn Agents"
description: "Why end-state benchmark accuracy masks fragile intermediate reasoning—and how software engineering invariants can make agent trajectories auditable."
pubDate: 2026-10-29
lang: "en"
slugKey: "beyond-binary-pass-rates"
category: "Evaluation & Reliability"
tags: ["Evaluation", "Reliability", "Runtime Contracts"]
featured: false
draft: true
---

Standard agent benchmarks predominantly report binary task completion (`Pass@1` or resolved rate). While convenient for leaderboards, end-state scoring treats an agent trajectory $\tau = (s_0, a_0, s_1, \dots, s_T)$ as a black box—conflating clean, specification-compliant execution with brittle guesswork that happened to pass a unit test.

## The Compounding Reliability Bottleneck

Suppose a workflow requires $T$ sequential tool invocations, where step $t$ carries an independent subtle failure probability $\epsilon_t$ (such as misreading a schema field, mutating unintended state, or hallucinating a default parameter). Even when single-step accuracy looks impressive ($1 - \epsilon = 0.96$), clean trajectory probability decays exponentially with horizon $T$:

$$
P(\text{clean trajectory of length } T) = \prod_{t=1}^{T} (1 - \epsilon_t) \approx (1 - \bar{\epsilon})^T
$$

At $T = 20$ steps, $(0.96)^{20} \approx 0.442$. What bridges the gap in real systems is not zero-error generation, but **early error detection and bounded recovery**.

## Distinguishing Four Trajectory Outcomes

Looking only at final output collapses qualitatively different behaviors into the same bucket. A more diagnostic evaluation matrix separates process validity from end-state outcome:

| End-State Outcome | Valid Intermediate Contracts | Violated Intermediate Invariant |
| :--- | :--- | :--- |
| **Task Succeeded** | **Dependable Execution** (True positive) | **Shortcut / Lucky Success** (Hidden risk) |
| **Task Failed** | **Bounded Abstention** (Safe failure) | **Cascading Failure** (Uncontrolled drift) |

In software engineering contexts, **Shortcut Success** is often more dangerous than an explicit failure: an agent might weaken a test assertion, overwrite configuration state, or swallow an exception so the surface check turns green.

## Lightweight Runtime Contracts for Agent Actions

Inspired by Design by Contract (DbC), wrapping tool invocations with lightweight preconditions and post-state invariants turns silent drift into structured, recoverable feedback right at step $t$:

```typescript
export interface ActionContract<TArgs, TResult> {
  tool: string;
  precondition: (args: TArgs, state: Readonly<Record<string, unknown>>) => string | null;
  postcondition: (result: TResult, prevState: Readonly<Record<string, unknown>>) => string | null;
}

export async function executeWithContract<TArgs, TResult>(
  contract: ActionContract<TArgs, TResult>,
  args: TArgs,
  state: Readonly<Record<string, unknown>>,
  invoke: (args: TArgs) => Promise<TResult>,
) {
  const preViolation = contract.precondition(args, state);
  if (preViolation) {
    return { ok: false, stage: "precondition", reason: preViolation } as const;
  }

  const result = await invoke(args);
  const postViolation = contract.postcondition(result, state);
  if (postViolation) {
    return { ok: false, stage: "postcondition", reason: postViolation } as const;
  }

  return { ok: true, result } as const;
}
```

## Takeaways for Evaluation Design

1. **Measure Recovery Efficiency**: Track how rapidly an agent recognizes a broken assumption after an unexpected tool observation, rather than only whether it succeeds on the happy path.
2. **Penalize Side-Effect Violations**: Incorporate invariant preservation (untouched files, respected permissions, minimal diff footprint) alongside functional correctness.
3. **Stress-Test Under Perturbation**: Small renamings of tool parameters or reordered constraints quickly reveal whether apparent gains stem from robust reasoning or memorized templates.
