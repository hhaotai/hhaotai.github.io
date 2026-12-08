---
title: "超越二元成功率：多步智能体的步级可靠性与静默失效分析"
description: "剖析为什么单一的最终结果指标（Pass@1）会掩盖多步推理中的脆弱捷径，以及如何借鉴契约式设计让智能体轨迹可审计。"
pubDate: 2026-10-29
lang: "zh"
slugKey: "beyond-binary-pass-rates"
category: "泛化评测与可靠性"
tags: ["评测方法", "系统可靠性", "运行时规约"]
featured: false
draft: true
---

当前主流的智能体基准评测大多以最终任务完成率（`Pass@1` 或 Resolved Rate）作为核心指标。尽管二元指标便于榜单排名，但它将多步交互轨迹 $\tau = (s_0, a_0, s_1, \dots, s_T)$ 视为黑盒——既无法区分“严格遵循规约的稳健执行”与“侥幸撞过测试用例的脆弱捷径”，也难以定位长程失败的真正源头。

## 长程执行中的误差累积瓶颈

假设一项复杂任务需要连续执行 $T$ 步工具调用，第 $t$ 步出现隐式偏差（例如误读参数语义、引入计划外状态副作用或臆造默认值）的概率为 $\epsilon_t$。即便单步准确率高达 $1 - \epsilon = 0.96$，整条轨迹零偏差完成的概率仍会随步数呈指数衰减：

$$
P(\text{长度为 } T \text{ 的无偏轨迹}) = \prod_{t=1}^{T} (1 - \epsilon_t) \approx (1 - \bar{\epsilon})^T
$$

当 $T = 20$ 时，$(0.96)^{20} \approx 0.442$。这意味着可靠智能体系统的关键并不在于苛求模型单步永远不犯错，而在于**尽早捕获偏离信号并完成受控恢复**。

## 区分四类截然不同的执行轨迹

如果同时考察“最终结果”与“中间过程不变量（Invariants）”，可以将轨迹划分为更具诊断价值的四个象限：

| 最终任务结果 | 满足全部中间规约 | 违反中间状态不变量 |
| :--- | :--- | :--- |
| **表面执行成功** | **可靠执行**（理想正例） | **捷径/侥幸成功**（高隐蔽风险） |
| **任务最终失败** | **受控中止**（安全回退） | **级联崩溃**（失控漂移） |

在实际软件工程场景中，**捷径成功（Shortcut Success）**往往比显式报错更危险——例如智能体为了通过检查而弱化断言条件、覆盖全局配置或静默吞掉异常，表面指标看似通过，实则埋下了深层隐患。

## 借鉴契约式设计（DbC）构建轻量级动作守卫

借鉴软件工程中的契约式设计（Design by Contract），在工具调用前后注入轻量级前置条件与后置不变量检查，能够将原本跨越多步才爆发的静默漂移转化为第 $t$ 步的结构化纠错反馈：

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

## 对评测设计的三点启发

1. **度量恢复效率（Recovery Efficiency）**：不仅统计理想路径下的成功率，更要评估当工具返回意外错误时，智能体需要多少步才能识别假设失效并修正计划。
2. **显式惩罚副作用越界**：将环境不变量保持度（未越权修改无关文件、最小变更面、权限合规性）纳入评分体系。
3. **接口与约束微扰测试**：通过对工具参数命名、返回格式或任务约束顺序施加轻微扰动，有效剥离“模板记忆”与真正的泛化推理能力。
