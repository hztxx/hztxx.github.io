---
title: 分支控制：if / else if / else 与 switch / case / break
date: 2026-12-23
summary: if 系列是顺序检查、命中即停的互斥分支，switch 是等值匹配加分支配对；记住 else 兜底、break 跳出、漏写 break 会穿透。
tags:
  - 技术
  - C语言
---

## 一、if / else if / else：多分支互斥判断

> 一句话结论：
> **`if`、`else if`、`else` 是一组多分支互斥判断**，从上往下依次试，只要某一个条件成立，执行完对应代码，后面所有 `else if`、`else` 直接跳过；全都不成立才走 `else`。

```c
if (条件A) {
    // A 成立就执行这里，后面不再判断
}
else if (条件B) {
    // A 不成立，才来看 B；B 成立就执行这里
}
else if (条件C) {
    // A、B 都不成立，才来看 C
}
else {
    // A、B、C 全都不成立，才走到这里
}
```

**结构要点**

1. `if` 是入口，必须写在最前面；`else if` 可以有 0 个或多个；`else` 可选，最多一个，放最后。
2. `else if` 不是独立的 `if`，它依附在前面的 `if` 上。
3. 和多个独立 `if` 不一样：多个独立 `if` 会逐个判断，有可能多个分支同时执行。

**对比示例**

```c
// 互斥分支：最多执行一段
if (a > 10) { /* A */ }
else if (a > 5) { /* B */ }
else { /* C */ }

// 多个独立 if：可能多个都执行
if (a > 10) { /* A */ }
if (a > 5) { /* B */ }
```

**简单记忆**：**顺序检查，命中即停，兜底给 `else`。**

---

## 二、switch / case / break

`switch (表达式)`：拿括号里的值，和各 `case` 后面的常量做**等值匹配**。

- `case 常量:`：匹配入口，只做等值判断，不是「范围判断」；
- `break`：**跳出整个 switch**；没有 `break` 就会「穿透（fall through）」，继续往下执行后面 case 的代码；
- `default:`：可选，所有 case 都不匹配时才走，位置随意，一般写最后。

**基础模板**（C / C++ / Java 这类）

```c
switch (val)
{
case 1:
    printf("val = 1");
    break;   // 匹配到就跳出，不往下跑
case 2:
    printf("val = 2");
    break;
default:
    printf("其他值");
    break;
}
```

### 重点：穿透（没有 break）

```c
int v = 1;
switch (v)
{
case 1:
    printf("1 ");
case 2:
    printf("2 ");
case 3:
    printf("3 ");
    break;
}
```

输出：`1 2 3`

匹配 `case 1` 后没有 `break`，会一路往下执行，直到碰到 `break` 或 `switch` 结束。

穿透不一定是 bug，有时正好用来**合并多个分支**：

```c
case 1:
case 2:
    printf("1 或 2");
    break;
```

---

## 三、和 if / else if 的区别

- `switch`：适合**等值比对**，不能直接写大于、小于；
- `if / else if`：适合范围判断、复杂条件；
- `break` 只跳出 `switch`，不影响外层循环；在循环里想进下一轮，用的是 `continue`。

| 维度 | if / else if | switch / case |
| --- | --- | --- |
| 判断方式 | 任意条件表达式（范围、组合逻辑） | 与常量做等值匹配 |
| 分支走向 | 命中一个后后面的全部跳过 | 命中后若无 `break` 会一直往下穿透 |
| 兜底分支 | `else` | `default` |

---

## 四、补充规则

1. `case` 后面必须是常量，不能是变量；
2. 同一个 `switch` 里，`case` 的常量不能重复；
3. `default` 不是必须的。

---

## 五、简单记忆

**if 系列：顺序检查，命中即停，兜底给 else。**
**switch：等值匹配，break 跳出，漏写就穿透。**
