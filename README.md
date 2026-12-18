# 绿猫助手主题（suzume-dsh-green-cat）

把 Harness 界面换成青绿配色，并把左上角的图标与名称替换掉。

## 效果

- **配色**：以 `#B3E6C0`（浅）→ `#8CC8A0`（中）→ `#5BA387`（深）为基准，覆盖
  `--dsw-alias-bg-base`、`bg-layer-1/2`、`border-l1/l2`、`brand-primary`、
  `label-primary/secondary`、`--dsw-specific-sidebar-fill`。
  浅色主题用这三档原色；深色主题用同色系的深绿，保证文字仍然可读。
- **图标**：侧边栏品牌位（`sidebar.brand.mark`）换成圆形猫头 PNG，折叠栏同样生效。
- **名称**：`sidebar.brand.name` 显示「绿猫助手 撕梓咩」。

## 开关

设置 → 通用 → **自定义界面**。关闭后立刻卸掉主题层与品牌位注册，恢复原生外观；
开关值存在 profile 的 `cordis.patch.yml`（`- id: green-cat` 下的 `enabled`），默认 `true`。

> 启用期间会把外观切到**浅色基底**（并记住原来的偏好，关闭时还原）。
> 原因：这套配色是浅色系，深色基底里未被覆盖的控件（比如「新会话」按钮）会显得突兀；
> 切到浅色后由原生浅色主题补齐所有细节，只把背景/边框/品牌色染成青绿。

## 白色控件软化

部分控件（例如侧栏的「新会话」按钮）的白色并不来自可覆盖的 token —— 两个探针都没命中，
所以插件改为直接扫描：每 800 ms 及 DOM 变动后，把计算样式为 `rgb(255,255,255)` 的
`button` / `[role=button]` / `[role=switch]` 就地改成 `rgba(255,255,255,0.42)`，
关闭开关时再逐一把内联样式还原。想更透或更实就改 `SOFT_WHITE` 的值。

## 实现

- Host 只有一个 volatile 布尔 `enabled`，供设置页读写。
- Client 用 `ctx.theme.overrideTokens(source, tokens)` 叠一层 token（可整体撤掉），
  用 `ctx.slots.inject` + `ctx.slots.register(..., { priority: -1 })` 顶掉自带的品牌位。
- 品牌图以 data URI 内联在 `client.js` 里，避免额外静态资源请求。

## 许可

- 代码：MIT（见 `LICENSE`）。
- 品牌图 / 角色「雀宫スズメ（Suzume）」归原作者所有；本仓库为非官方同人作品，仅作个人兴趣与学习用途，禁止商用。
