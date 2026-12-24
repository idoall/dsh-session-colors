<h1 align="center">DSH 会话颜色标记</h1>

<p align="center">给任意会话上一个颜色，在侧栏一眼认出它。</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@idoall/dsh-session-colors"><img alt="npm" src="https://img.shields.io/npm/v/@idoall/dsh-session-colors?label=npm&color=CB3837"></a>
  <a href="LICENSE"><img alt="license" src="https://img.shields.io/badge/license-MIT-0F172A"></a>
</p>

<p align="center"><a href="README.md">English</a> | 中文</p>

<p align="center">
  <a href="#功能">功能</a> ·
  <a href="#安装">安装</a> ·
  <a href="#使用">使用</a> ·
  <a href="#兼容性">兼容性</a> ·
  <a href="#跨设备与局域网">跨设备与局域网</a> ·
  <a href="#配置">配置</a> ·
  <a href="#故障排查">故障排查</a> ·
  <a href="#安全边界">安全边界</a> ·
  <a href="#限制">限制</a> ·
  <a href="#卸载">卸载</a> ·
  <a href="#开发">开发</a>
</p>

> **✅ 支持 `0.4.0` 以下的全部 DeepSeek Harness 版本** —— 自 `0.1.7-alpha.2` 起，包含整个 `0.3` 系列以及 `0.4.0` 的预发布版本。已在安装的 `0.4.0-alpha.1` 上核查。详见[兼容性](#兼容性)。

> DSH Session Colors 是 DeepSeek Harness 社区插件。它不修改 DSH 核心，也不改写任何会话或工作区数据：一个标记只是"会话 ID → 一个颜色"。

工作分散在多个工作区里，而工作区列表就是一堵长得差不多的标题墙。任务跑完之后，刚才那条会话就很难再找回来——状态点已经回到空闲，标题也只是二十个里的一个。**自己选的颜色，是让一行变得好认的最省事办法。**

<p align="center">
  <img src="docs/images/sidebar-chips.png" width="280" alt="侧栏里的四个颜色标记：同一个工作区列表里四条会话各自带一条不同颜色的竖条（琥珀、红、绿、蓝）">
</p>

## 功能

- **会话行上的颜色标记**——行左侧内边距里的一小段色条，**刻意避开状态点**，所以"哪个跑完了"这个信号不会被盖掉。
- **系统风格的颜色选择器**——大色板、色相与透明度滑条、十六进制与 RGBA 输入、七个主题色、我的颜色，以及浏览器支持 `EyeDropper` 时的屏幕吸色。注册在会话头部的工具区，不占标题位置。
- **一处标记，处处可见。** 标记存在**宿主**而不是浏览器里，所以在电脑上选的颜色，手机上也能看到——局域网地址、隧道访问都算。
- **手机端同样显示。** 手机把侧栏变成抽屉，色块跟着抽屉走：抽屉滑进来时它一起移动，并且画在抽屉之上。
- **自动获取改动。** 页面重新可见时、以及每 20 秒会重读一次，别的设备改了颜色不用刷新就能看到。
- **绝不挡住界面。** 色块浮层**点击穿透**，并且按侧栏滚动容器裁剪；最坏情况只是色块不显示。
- **失败会说。** 读不到存储时，头部控制会显示 ⚠ 并给出原因，而不是装作"这个会话没有颜色"。

<p align="center">
  <img src="docs/images/color-picker.png" width="276" alt="颜色选择器：色相/明度大色板、吸色按钮、色相与透明度滑条、十六进制与 RGBA 输入、主题颜色色板、我的颜色与清除标记按钮；上方是会话头部里的颜色控件">
</p>

## 安装

要求：

- 带 Web profile 的 DeepSeek Harness
- DSH `0.2.2` 及更早版本需 Node.js 20 或更新版本；DSH `0.2.3-alpha.1` 起需 Node.js `24.22.3+`（24.x 线）或 `26.13.1+`
- **支持的 DSH 版本：`0.4.0` 以下、`0.1.7-alpha.2` 起的全部版本** —— 包含整个 `0.3` 系列以及 `0.4.0` 的预发布版本 —— 插件 `0.1.27`
  （见[兼容性](#兼容性)）

```sh
dsh plugin --profile <profile> add @idoall/dsh-session-colors@latest
```

要按 DSH 版本精确对应，用[兼容性](#兼容性)表里的具体版本号。

要改插件本身就用目录安装：

```sh
dsh plugin --profile <profile> add link:/path/to/dsh-session-colors
```

然后在 profile 的 `cordis.patch.yml` 里给它一个数据目录（与其它需要持久化的插件做法一致，**插件不会去猜 profile 路径**）：

```yaml
- id: dsh-session-colors
  config:
    dataDir: /absolute/path/to/profiles/<profile>/data/dsh-session-colors
```

最后**重启 `dsh web`**（宿主半边只在启动时加载），再刷新 Web GUI。不配 `dataDir` 也能用，但标记只活在宿主进程的生命周期里。

## 使用

1. 打开要标记的会话。
2. 点会话头部的颜色控件（未设色时显示 🎨，设色后显示该颜色）。
3. 选一个颜色，或直接粘贴十六进制值。该会话在侧栏的行上会立刻出现色条。
4. 取消标记：再次打开选择器，点**清除标记**，或选主题色里那个透明色块。

在已标记的会话上打开选择器，会从它当前的颜色开始。颜色以 HSVA 保存，所以透明度能原样往返。

<p align="center">
  <img src="docs/images/mobile-drawer.png" width="300" alt="手机上的侧栏抽屉：会话列表里同样显示颜色标记，同一个列表里能同时看到琥珀、红、绿、蓝四条">
</p>

## 兼容性

当前版本：插件 **`0.1.27`** 支持 **`0.4.0`** 以下的全部 DeepSeek Harness 版本 —— 自 **`0.1.7-alpha.2`** 起，包含整个 `0.3` 系列以及 `0.4.0` 的预发布版本（已在安装的 `0.4.0-alpha.1` 上复核）。声明只有一条范围 `>=0.1.7-alpha.2 <0.4.0`：新的 `0.3.x` 版本或 `0.4.0` 预发布都无需再发插件版本。`0.4.0` 及以上不在范围内。

| 插件版本 | 支持的 DeepSeek Harness | npm 发布状态 | 该版本是什么 |
| --- | --- | --- | --- |
| **`0.1.27`** | **`>=0.1.7-alpha.2 <0.4.0`** —— `0.4.0` 以下的全部版本（整个 `0.3` 系列与 `0.4.0` 预发布；最早支持 `0.1.7-alpha.2`） | `latest` | 把兼容上界由 `<0.3.1` 放宽到 `<0.4.0`（`dsh.compatibility.dsh`、`engines.dsh` 与两个 DSH peer），新的 `0.3.x` 或 `0.4.0` 预发布无需再发插件版本。记录 DSH `0.3.0-rc.5` 与 `0.4.0-alpha.1`：rc.5 只改了 `dsh-client-modules` 的 commit 常量；`0.4.0-alpha.1` 改了工作区对话框/环境、Cordis 关联服务键与布局右栏，这些本插件都没用到——两个槽位、会话行标记、抽屉属性、locale/slots 服务与 `webServer.register` 均未变。执行代码、存储与路由都不变；从 `0.1.26` 升级无需迁移。 |
| `0.1.26` | **`>=0.1.7-alpha.2 <0.3.1`** —— `0.3.1` 以下的全部版本（整个 `0.3.0` 系列；最早支持 `0.1.7-alpha.2`） | `published` | 兼容声明由逐版本清单改为一条范围：`dsh.compatibility.dsh` 与 `engines.dsh`/peer 的最后一段都改为 `>=0.1.7-alpha.2 <0.3.1`（上界由 `<0.4.0` 收到 `<0.3.1`）。记录 `0.3.0-rc.3` 与 `0.3.0-rc.4` 的差异：只有 `dsh-client-modules` 的 commit 常量与生成的槽位目录变化（`app-cast.overlay` 与一个 `cua` 占用者）；其余受用包除版本号外逐字节一致，React 仍 19.3.1。执行代码、存储与路由都不变；从 `0.1.25` 升级无需迁移。 |
| `0.1.25` | **`0.3.0-rc.2`**（最新版）、`0.3.0-rc.1`、`0.3.0-alpha.1`、`0.2.3-alpha.4`、`0.2.3-alpha.3`、`0.2.3-alpha.2`、`0.2.2-rc.5`、`0.2.2-rc.4`、`0.2.2-rc.3`、`0.2.2-rc.1`、`0.2.2-alpha.3`、`0.2.2-alpha.2`、`0.2.1-rc.4`、`0.2.1-rc.3`、`0.2.1-rc.2`、`0.2.1-alpha.5`、`0.2.1-alpha.4`、`0.2.1-alpha.3`、`0.2.0-rc.2`、`0.2.0-rc.1`、`0.1.7-rc.2`、`0.1.7-rc.1`、`0.1.7-alpha.2` | `published` | 记录 DSH `0.3.0-rc.2` 兼容性：它是 `0.3.0-rc.1` 之后的下一个版本，也是 Computer use 包转为内置之后的收尾版本——它唯一一条升级指南条目只涉及在源码仓库里删除旧的 CUA 构建产物。`dsh-host-webserver`、`dsh-package-manifest`、`dsh-client-ui-layout`、`dsh-client-ui-conversation`、`dsh-client-ui-workspace` 与 `dsh-web` 除 `package.json` 外逐字节一致；`dsh-client-modules` 只改了注释与内置的 release commit 常量；`dsh-cordis-client-runner` 只改了生成的槽位目录——本插件的两个槽位没有变化，新增的 `plugins.item.control` 属于内置 Computer use 设置卡。React 仍是 19.3.1。执行代码与加载范围均不变，从 `0.1.24` 升级无需迁移。 |
| `0.1.24` | `0.3.0-rc.1`（最新版）、`0.3.0-alpha.1`、`0.2.3-alpha.4`、`0.2.3-alpha.3`、`0.2.3-alpha.2`、`0.2.2-rc.5`、`0.2.2-rc.4`、`0.2.2-rc.3`、`0.2.2-rc.1`、`0.2.2-alpha.3`、`0.2.2-alpha.2`、`0.2.1-rc.4`、`0.2.1-rc.3`、`0.2.1-rc.2`、`0.2.1-alpha.5`、`0.2.1-alpha.4`、`0.2.1-alpha.3`、`0.2.0-rc.2`、`0.2.0-rc.1`、`0.1.7-rc.2`、`0.1.7-rc.1`、`0.1.7-alpha.2` | `published` | 记录 DSH `0.3.0-rc.1` 兼容性：它是 `0.3.0-alpha.1` 之后的下一个版本，本插件使用的客户端包没有变化——`dsh-client-ui-layout`、`dsh-client-ui-conversation` 与 `dsh-web` 只有版本号不同，`dsh-client-ui-workspace` 的客户端 bundle 逐字节一致，槽位目录的变化都在本插件两个槽位之外，React 仍是 19.3.1。执行代码与加载范围均不变，从 `0.1.23` 升级无需迁移。 |
| `0.1.23` | `0.3.0-alpha.1`（alpha）、`0.2.3-alpha.4`、`0.2.3-alpha.3`、`0.2.3-alpha.2`、`0.2.2-rc.5`、`0.2.2-rc.4`、`0.2.2-rc.3`、`0.2.2-rc.1`、`0.2.2-alpha.3`、`0.2.2-alpha.2`、`0.2.1-rc.4`、`0.2.1-rc.3`、`0.2.1-rc.2`、`0.2.1-alpha.5`、`0.2.1-alpha.4`、`0.2.1-alpha.3`、`0.2.0-rc.2`、`0.2.0-rc.1`、`0.1.7-rc.2`、`0.1.7-rc.1`、`0.1.7-alpha.2` | `published` | 记录 DSH `0.3.0-alpha.1` 兼容性：npm `alpha` 渠道自 2026-12-12 起指向该版本。它 22 条升级指南条目没有一条落在本插件使用的槽位、路由、客户端模块表或会话行标记上，因此执行代码不变；加载范围新增 `0.3.0-alpha.1` 分支，从 `0.1.22` 升级无需迁移。 |
| `0.1.22` | `0.2.3-alpha.4`（alpha）、`0.2.3-alpha.3`、`0.2.3-alpha.2`、`0.2.2-rc.5`、`0.2.2-rc.4`、`0.2.2-rc.3`、`0.2.2-rc.1`、`0.2.2-alpha.3`、`0.2.2-alpha.2`、`0.2.1-rc.4`、`0.2.1-rc.3`、`0.2.1-rc.2`、`0.2.1-alpha.5`、`0.2.1-alpha.4`、`0.2.1-alpha.3`、`0.2.0-rc.2`、`0.2.0-rc.1`、`0.1.7-rc.2`、`0.1.7-rc.1`、`0.1.7-alpha.2` | `published` | 记录 DSH `0.2.3-alpha.4` 兼容性：该版本改由新的 `@deepseek-ai/dsh-client-ui-react` 行向浏览器模块表提供 React 与 React DOM，不再放在外壳的静态模块表里。`require('react')` / `require('react-dom')` 仍照常解析，因此执行代码不变；加载范围新增 alpha.4 分支，从 `0.1.21` 升级无需迁移。 |
| **`0.1.21`** | **`0.2.3-alpha.3`**（alpha）、`0.2.3-alpha.2`、`0.2.2-rc.5`、`0.2.2-rc.4`、`0.2.2-rc.3`、`0.2.2-rc.1`、`0.2.2-alpha.3`、`0.2.2-alpha.2`、`0.2.1-rc.4`、`0.2.1-rc.3`、`0.2.1-rc.2`、`0.2.1-alpha.5`、`0.2.1-alpha.4`、`0.2.1-alpha.3`、`0.2.0-rc.2`、`0.2.0-rc.1`、`0.1.7-rc.2`、`0.1.7-rc.1`、`0.1.7-alpha.2` | `published` | 记录 DSH `0.2.3-alpha.3` 兼容性，并把声明的 React peer 放宽到同时接纳该版本客户端插件所用的 React 19.3 与旧外壳的 React 18。执行代码、存储格式与路由不变；从 `0.1.20` 升级无需迁移。 |
| **`0.1.20`** | **`0.2.3-alpha.2`**（alpha）、`0.2.2-rc.5`、`0.2.2-rc.4`、`0.2.2-rc.3`、`0.2.2-rc.1`、`0.2.2-alpha.3`、`0.2.2-alpha.2`、`0.2.1-rc.4`、`0.2.1-rc.3`、`0.2.1-rc.2`、`0.2.1-alpha.5`、`0.2.1-alpha.4`、`0.2.1-alpha.3`、`0.2.0-rc.2`、`0.2.0-rc.1`、`0.1.7-rc.2`、`0.1.7-rc.1`、`0.1.7-alpha.2` | `published` | 修复 DSH `0.2.3` 下的 Host 路由鉴权（`connection.requestRejection` 被路由声明的 `auth` 字段取代），并记录 `0.2.3-alpha.2` 兼容性。存储格式不变；从 `0.1.19` 升级无需迁移。 |
| **`0.1.19`** | **`0.2.2-rc.5`**（RC）、`0.2.2-rc.4`、`0.2.2-rc.3`、`0.2.2-rc.1`、`0.2.2-alpha.3`、`0.2.2-alpha.2`、`0.2.1-rc.4`、`0.2.1-rc.3`、`0.2.1-rc.2`、`0.2.1-alpha.5`、`0.2.1-alpha.4`、`0.2.1-alpha.3`、`0.2.0-rc.2`、`0.2.0-rc.1`、`0.1.7-rc.2`、`0.1.7-rc.1`、`0.1.7-alpha.2` | 已发布 | 记录 DSH `0.2.2-rc.5` 兼容性；执行代码及加载范围不变，从 `0.1.18` 升级无需迁移。 |
| `0.1.18` | `0.2.2-rc.4`（RC）、`0.2.2-rc.3`、`0.2.2-rc.1`、`0.2.2-alpha.3`、`0.2.2-alpha.2`、`0.2.1-rc.4`、`0.2.1-rc.3`、`0.2.1-rc.2`、`0.2.1-alpha.5`、`0.2.1-alpha.4`、`0.2.1-alpha.3`、`0.2.0-rc.2`、`0.2.0-rc.1`、`0.1.7-rc.2`、`0.1.7-rc.1`、`0.1.7-alpha.2` | `published` | 记录 DSH `0.2.2-rc.4` 兼容性；执行代码及加载范围不变，从 `0.1.17` 升级无需迁移。 |
| `0.1.17` | `0.2.2-rc.3`（RC）、`0.2.2-rc.1`、`0.2.2-alpha.3`、`0.2.2-alpha.2`、`0.2.1-rc.4`、`0.2.1-rc.3`、`0.2.1-rc.2`、`0.2.1-alpha.5`、`0.2.1-alpha.4`、`0.2.1-alpha.3`、`0.2.0-rc.2`、`0.2.0-rc.1`、`0.1.7-rc.2`、`0.1.7-rc.1`、`0.1.7-alpha.2` | 已发布 | 为选择器面板声明自己的 macOS Desktop 窗口区域（`data-window-drag-exclude`），这是 DSH `0.2.2-rc.1` 对拖动行内自定义浮层提出的要求。Host、存储格式与加载范围不变；从 `0.1.16` 升级无需迁移。 |
| `0.1.16` | `0.2.2-rc.1`（RC）、`0.2.2-alpha.3`、`0.2.2-alpha.2`、`0.2.1-rc.4`、`0.2.1-rc.3`、`0.2.1-rc.2`、`0.2.1-alpha.5`、`0.2.1-alpha.4`、`0.2.1-alpha.3`、`0.2.0-rc.2`、`0.2.0-rc.1`、`0.1.7-rc.2`、`0.1.7-rc.1`、`0.1.7-alpha.2` | 已发布 | 记录 DSH `0.2.2-rc.1` 兼容性；执行代码及加载范围不变，从 `0.1.15` 升级无需迁移。 |
| `0.1.15` | `0.2.2-alpha.3`（alpha）、`0.2.2-alpha.2`、`0.2.1-rc.4`、`0.2.1-rc.3`、`0.2.1-rc.2`、`0.2.1-alpha.5`、`0.2.1-alpha.4`、`0.2.1-alpha.3`、`0.2.0-rc.2`、`0.2.0-rc.1`、`0.1.7-rc.2`、`0.1.7-rc.1`、`0.1.7-alpha.2` | 已发布 | 修复 alpha.3 原生抽屉在关闭动画或即时收起时的色块跟随；Host 与加载范围不变，从 `0.1.14` 升级无需迁移。 |
| `0.1.14` | `0.2.2-alpha.2`（alpha）、`0.2.1-rc.4`、`0.2.1-rc.3`、`0.2.1-rc.2`、`0.2.1-alpha.5`、`0.2.1-alpha.4`、`0.2.1-alpha.3`、`0.2.0-rc.2`、`0.2.0-rc.1`、`0.1.7-rc.2`、`0.1.7-rc.1`、`0.1.7-alpha.2` | 已发布 | 记录 DSH `0.2.2-alpha.2` 兼容性，并把 `0.2.2` 预发布元组写进声明的加载范围。可执行代码不变，从 `0.1.13` 升级无需迁移。 |
| `0.1.13` | `0.2.1-rc.4`（RC）、`0.2.1-rc.3`、`0.2.1-rc.2`、`0.2.1-alpha.5`、`0.2.1-alpha.4`、`0.2.1-alpha.3`、`0.2.0-rc.2`、`0.2.0-rc.1`、`0.1.7-rc.2`、`0.1.7-rc.1`、`0.1.7-alpha.2` | 已发布 | 记录 DSH `0.2.1-rc.4` 兼容性。可执行代码及加载范围不变，从 `0.1.12` 升级无需迁移。 |
| `0.1.12` | `0.2.1-rc.3`（RC）、`0.2.1-rc.2`、`0.2.1-alpha.5`、`0.2.1-alpha.4`、`0.2.1-alpha.3`、`0.2.0-rc.2`、`0.2.0-rc.1`、`0.1.7-rc.2`、`0.1.7-rc.1`、`0.1.7-alpha.2` | 已发布 | 记录 DSH `0.2.1-rc.3` 兼容性。可执行代码及加载范围不变，从 `0.1.11` 升级无需迁移。 |
| `0.1.11` | `0.2.1-rc.2`（RC）、`0.2.1-alpha.5`、`0.2.1-alpha.4`、`0.2.1-alpha.3`、`0.2.0-rc.2`、`0.2.0-rc.1`、`0.1.7-rc.2`、`0.1.7-rc.1`、`0.1.7-alpha.2` | 已发布 | 在 DSH `0.2.1-rc.2` 上实测同一份代码，该版本里本插件消费的每个包都与 `0.2.1-alpha.5` 逐字节相同。逻辑与 `0.1.10` 相同，升级无需迁移。 |
| `0.1.10` | `0.2.1-alpha.5`（alpha）、`0.2.1-alpha.4`、`0.2.1-alpha.3`、`0.2.0-rc.2`、`0.2.0-rc.1`、`0.1.7-rc.2`、`0.1.7-rc.1`、`0.1.7-alpha.2` | 已发布 | 在 DSH `0.2.1-alpha.5` 上实测同一份代码，该版本里本插件消费的每个包都与 `0.2.1-alpha.4` 逐字节相同。逻辑与 `0.1.9` 相同，升级无需迁移。 |
| `0.1.9` | `0.2.1-alpha.4`（alpha）、`0.2.1-alpha.3`、`0.2.0-rc.2`、`0.2.0-rc.1`、`0.1.7-rc.2`、`0.1.7-rc.1`、`0.1.7-alpha.2` | 已发布 | 在 DSH `0.2.1-alpha.4` 上实测同一份代码，并把加载范围挪到 alpha.4 真正生效的那个字段：顶层 `engines.dsh`。逻辑与 `0.1.8` 相同，升级无需迁移。 |
| `0.1.8` | `0.2.1-alpha.3`（alpha）、`0.2.0-rc.2`、`0.2.0-rc.1`、`0.1.7-rc.2`、`0.1.7-rc.1`、`0.1.7-alpha.2` | 已发布 | 在 DSH `0.2.1-alpha.3` 上实测同一份代码，并把该元组写进声明的加载范围。逻辑与 `0.1.7` 相同，升级无需迁移。 |
| `0.1.7` | `0.2.0-rc.2`（RC）、`0.2.0-rc.1`、`0.1.7-rc.2`、`0.1.7-rc.1`、`0.1.7-alpha.2` | 已发布 | 在 DSH `0.2.0-rc.2` 上实测同一份代码，并把该确切版本加进声明的加载范围。逻辑与 `0.1.6` 相同（仅订正一处注释），升级无需迁移。 |
| `0.1.6` | `0.2.0-rc.1`（RC）、`0.1.7-rc.2`、`0.1.7-rc.1`、`0.1.7-alpha.2` | 已发布 | 在 DSH `0.2.0-rc.1` 上实测同一份代码，并重写声明范围使插件能在 `0.2.0` 正式版上继续加载。代码与 `0.1.5` 相同，升级无需迁移。 |
| `0.1.5` | `0.1.7-rc.2`（最新 0.1.7 RC）、`0.1.7-rc.1`、`0.1.7-alpha.2` | 已发布 | 确认同一份代码在第二个候选版本上原样可用并加以声明。代码与 `0.1.4` 相同，升级无需迁移。 |
| `0.1.4` | `0.1.7-rc.1`（RC）、`0.1.7-alpha.2` | 已发布 | 确认 `0.1.7` 适配在首个候选版本上原样可用并加以声明。代码与 `0.1.3` 相同。 |
| `0.1.3` | `0.1.7-alpha.2` | 已发布 | 适配 DSH 0.1.7：会话 id 改从行自身的 `data-row-key` 读取（保留 fiber 回退），色块跟随 0.1.7 引入的 Web Animations 行滑动；宿主依赖按 0.1.7 对 link 插件的解析方式声明。 |
| `0.1.2` | `0.1.6-alpha.2` | 已发布 | 修掉折叠/展开工作区后色块停在旧位置约 20 秒：同一个 target 上第二次 `MutationObserver.observe()` 把 `childList` 监听顶掉了。 |
| `0.1.1` | `0.1.6-alpha.2` | 已发布 | 仅文档：打包进 npm 的 README 不再写"尚未发布"，并声明了市场截图。 |
| `0.1.0` | `0.1.6-alpha.2` | 已发布 | 首个版本：会话颜色标记、宿主侧存储、手机抽屉内可见 |

**`0.1.27` 把兼容上界提高到 `0.4.0`，所以 DSH `0.3.0-rc.5` 与 `0.4.0-alpha.1` 无需再发插件版本即可加载。** `0.3.0-rc.5` 只改了 `dsh-client-modules` 内置的 release commit 常量（`63fc956` → `2166715`）。`0.4.0-alpha.1` 带了十一条升级指南——辅助模型、Cordis 关联服务键（`remote.<ns>` → `remote:<ns>`）、`ctx.on` 监听选项、工作区环境与对话框等——但没有一条落在本插件使用的面上：本插件的 `inject` 只列普通服务名（`slots`、`locale`、`layout`、`webServer`、`connection`），不注册任何 Cordis 监听器；两个槽位 `conversation.session.header.utilities` 与 `shell.overlay` 的注册选项不变（header 条目逐字节一致，`shell.overlay` 只是多了 `EditProjectDialog` 等无关占用者）。`dsh-host-webserver` 只改注释；`dsh-client-ui-workspace` 仍渲染 `data-row-key="session:<id>"`、`role="treeitem"` 与 `aria-selected`；`dsh-client-ui-layout` 仍设置 `data-sidebar-collapsed` 与 `data-sidebar-drawer`；`dsh-client-ui-slots` 未变；`dsh-client-modules` 的客户端 bundle 与 `dsh-client-locale` 未变；React 仍是 19.3.1。DSH 的预检语义未变：顶层 `engines.dsh` 单独以 `{ includePrerelease: true }` 求值。

**声明仍是一条开放范围，上界现在是 `<0.4.0`。** `dsh.compatibility.dsh` 以及 `engines.dsh`、两个 DSH peer 的最后一段改为 `>=0.1.7-alpha.2 <0.4.0` 与 `>=0.3.0-alpha.1 <0.4.0`；逐版本清单保持退役。按 DSH 的 `{ includePrerelease: true }` 预检，它接纳 npm 上自 `0.1.7-alpha.2` 起、`0.4.0` 之前的每一个 DSH 版本——整个 `0.3` 系列、`0.3.1` 及之后的 `0.3.x`、以及 `0.4.0-alpha.1` 等所有 `0.4.0` 预发布——并拒绝 `0.4.0` 本身及以上。`0.4.0` 是边界：旧的上界 `<0.3.1` 拒绝 `0.4.0-alpha.1`（运行中的 Host 跳过了已安装的 `0.1.26`），新的范围接纳它。在 node-semver 默认规则下，末段 `>=0.3.0-alpha.1 <0.4.0` 接纳所有 `0.3.0` 预发布与所有 `0.3.x` 正式版，但不接纳 `0.4.0` 预发布（该元组没有带预发布的比较符）；这条更严格的规则只影响 pnpm 的 peer 警告——DSH 的预检用的是 `includePrerelease`。

**下面这些是在安装好的 `0.4.0-alpha.1` 运行时上实测的，不是推断的。** 按 `0.1.27` 的 manifest，DSH 的预检（`semver.satisfies('0.4.0-alpha.1', engines.dsh, { includePrerelease: true })`）接纳本插件并拒绝 `0.4.0`；在运行中的 Host 上，已安装的 `0.1.26` 因上界是 `<0.3.1` 而被跳过，所以 `/plugins/dsh-session-colors/marks` 在安装新版本之前返回 `404`。路由与鉴权形态未变（`webServer.register` 除注释外逐字节一致；`auth: 'required'` 与 Peer 第三参数保留）。没有写入任何颜色标记，也没有修改 profile。

同一条 DSH 版本线还带来一项要求：自 `0.2.3-alpha.1` 起**必须使用 Node.js `24.22.3+`（24.x 线）或 `26.13.1+`**，因为这是首批其内置 `undici` 带上 2026 年 11 月安全修复的版本。更早的 DSH 仍可跑在 Node 20 上，因此本包自身的 `engines.node` 保持 `>=20`，上面这条要求以文档形式说明，而不是在这里强制。

**`0.1.22` 已经确认 alpha.4 其余的客户端变化都碰不到本插件的注册面。**`AppFrame` 只在有插件占用 `sidebar` 槽位时才保留侧栏列（`sidebarOccupied`），打开的抽屉保持 `transform: none` 而不是恒等位移，以免固定定位的后代被抽屉边缘裁切——色块浮层 portal 到 `document.body`、按每行自身的矩形定位、并镜像最外层祖先的 z-index，这两处变化都碰不到它。会话行标记（`data-row-key="session:<id>"`、`role="treeitem"`、`aria-selected`）、抽屉属性、`.listArea` 滚动容器、两个槽位、`__ModuleLoader__.load({id, factory})` 契约、locale 的 `register`/`bind` API 与 macOS 的 `[data-window-drag-exclude]` 规则都未变；`Rows`/`SidebarRoot` 的改动只是把事件处理函数提成 `useCallback`，`dsh-client-ui-slots` 源码逐字节相同，`conversation.session.header.utilities` 与 `shell.overlay` 只多了一段文档注释。Host 侧 `dsh-host-webserver` 除版本号外逐字节相同：`webServer.register` 仍带 `auth`、仍返回 disposer、exact 路由形状不变；`connection.requestRejection` 依旧不存在，而 `0.1.20` 早已按两种形态处理。在运行中的 `0.2.3-alpha.4` Host 上，`GET /plugins/dsh-session-colors/marks` 返回 `401`，同前缀下一个不存在的路径返回 `404`，说明两条路由已注册且鉴权栅栏生效。

46 项单元测试全部通过。范围守卫把 `dsh.compatibility.dsh` 钉在 `>=0.1.7-alpha.2 <0.4.0`，拒绝逐版本清单回潮，要求每个门禁范围在 DSH 的 `includePrerelease` 规则下接纳整个区间——包括 `0.3.0-rc.5`、`0.3.1`、`0.3.5`、`0.4.0-alpha.1` 与 `0.4.0-rc.1`——并拒绝 `0.1.7-alpha.1`、`0.4.0`、`0.4.1` 与 `0.5.0`，同时检查 peer 范围按默认规则接纳 `0.3.0` 预发布与 `0.3.x` 正式版。本次**未完成真实 GUI、移动端或跨设备视觉验收**：本机 Web 服务只监听 LAN 地址且要求认证，本版没有绕过鉴权；上面那次线上核查只是未认证的路由探测，没有写入任何颜色标记，没有启动临时服务，没有重启 DSH，也没有修改其他插件或本机 profile。

2026-12-24 核查 npm：DSH `latest` 为 `0.3.0-rc.4`，`next` 为 `0.3.0-rc.5`，`alpha` 为 `0.4.0-alpha.1`；本机安装的运行时即为 `0.4.0-alpha.1`。

`0.1.9` 把那串范围挪到了顶层 `engines.dsh`——`0.2.1-alpha.4` 起由它单独决定门禁，市场读的也是同一字段；这次沿用该位置，未作改动。
**从 `0.1.26` 升级无需任何迁移。** 仍在更旧的 DSH（含 `0.1.6-alpha.2`）上时，请继续用插件 **`0.1.2`**。更高的 DSH 版本不会被自动宣称为兼容。

- **支持的 DeepSeek Harness** 是一条范围，不是版本清单：[`package.json`](package.json) 里的 `dsh.compatibility.dsh` 写作 `>=0.1.7-alpha.2 <0.4.0`，测试要求两个 README 都重复这一条范围，且落在 `peerDependencies` 与 `engines.dsh` 声明的范围之内。`0.4.0` 以下、`0.1.7-alpha.2` 起的全部版本都在兼容声明内——整个 `0.3` 系列与 `0.4.0` 预发布；`0.4.0` 及以上**不在声明内**。因此新的 `0.3.x` 版本或 `0.4.0` 预发布都无需再发插件版本。
- `peerDependencies` 声明的范围是 `>=0.1.7-alpha.2 <0.2.0-0 || 0.2.0-rc.1 || 0.2.0-rc.2 || >=0.2.0 <0.3.0 || >=0.2.1-alpha.3 <0.3.0 || >=0.2.2-alpha.2 <0.3.0 || >=0.2.3-alpha.2 <0.3.0 || >=0.2.3-alpha.3 <0.3.0 || >=0.2.3-alpha.4 <0.3.0 || >=0.3.0-alpha.1 <0.4.0`（用于 `dsh-client-ui-layout` 与 `dsh-client-ui-conversation`），顶层 `engines.dsh` 声明同一范围作为 Host 要求。DSH 以 `semver.satisfies(runtime, range, { includePrerelease: true })` 求值，所以预发布同样参与：从 `0.1.7-alpha.2` 起到 `0.4.0` 之前，已发布的每个 DSH 版本都被接纳——包括所有 `0.4.0` 预发布。更早的那些分支是为了守住 node-semver 默认规则——`pnpm` 对 peer 范围使用它，`tests/docs.test.mjs` 也按它模拟——让每个 `0.1.7`–`0.2.3` 的预发布元组都被接纳；末段 `>=0.3.0-alpha.1 <0.4.0` 写出 `0.3.0` 元组，所以 `0.3.0` 的每个预发布与每个 `0.3.x` 正式版都无需新增分支。按这条更严格的规则，`0.4.0` 预发布不被接纳（只有 `includePrerelease` 接纳它）；上界刻意收在 `0.4.0` 而不是 `0.5.0`：`0.4.0` 本身就在范围之外。
- DSH 会在启动时校验这些要求，范围不满足就**直接禁用该插件行**，因此正确范围并非只为展示。自 `0.2.1-alpha.4` 起，预检优先使用顶层 `engines.dsh` 而非 peer 范围（所以 `0.1.9` 把范围移到那里）。声明的 DSH 范围覆盖 `0.4.0` 以下的每个版本，因此本版对 `0.3.0-rc.5`、`0.3.1`–`0.3.x` 与 `0.4.0-alpha.1` 及未来的 `0.4.0` 预发布都不需要新增分支。
- DSH 0.1.7-rc.2 新增了一个真正的会话行座位 `sidebar.session.row.leading`（标题前那格 16px）。色块**刻意仍留在自己的点击穿透浮层上**：该座位与状态点共用同一格，且**只在行处于空闲时**才挂载（运行中、等待中、已归档的行都不渲染占位），把色块放进去反而会在最需要它的时候消失。详见[限制](#限制)与设计记录。
- `@deepseek-ai/schemastery` 声明为 **peer**，不是普通依赖：DSH 0.1.7 只把 link 插件的 **peer** 依赖解析到运行实例，所以用 `link:` 装入本目录时，普通依赖会让宿主半边 import 失败。
- DSH 升级快于插件时，插件本身不会因此报错：色块依赖 DSH 的行 DOM（见[限制](#限制)），所以 DSH 大改行结构时最坏的结果是**色块不再显示**，不会挡住点击。

## 跨设备与局域网

存储走插件**自己的** HTTP 路由（`GET`/`POST /plugins/dsh-session-colors/marks`），落盘到 profile 数据目录里的一个 JSON 文件。这是**有意为之**：

DSH 自带的用户设置服务**只对回环页面**做宿主持久化——

```js
persistence = $host.isLoopback ? "host" : "memory"
```

——所以用局域网地址或隧道打开的页面，设置 scope 会**永久不可用**，读不了也写不进。自有路由不受这条规则限制，这正是标记能跨设备的原因。局域网转发（`dsh-bridge`、`dsh-lan-proxy` 等）会把 `Host`/`Origin` 改写成回环并注入认证 cookie，所以经局域网进来的请求在 DSH 侧仍是回环，路由正常响应。

## 配置

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `dataDir` | 绝对路径 | `session-colors.json` 的写入位置。不填则标记只存在于进程内存。 |

标记是一个 JSON 文档：

```json
{
  "version": 1,
  "marks": {
    "session-0698599a-…": { "h": 211.3, "s": 1, "v": 1, "a": 1 }
  }
}
```

写入是**原子**的（先写临时文件，再 rename）。要清掉某个标记，用选择器里的**清除标记**，或直接从文件里删掉那一行。

## 故障排查

**手机上还是看不到颜色。**
先看设备跑的是哪个构建：

```js
document.querySelector('.dsh-sc-layer').dataset
// { dshScBuild, dshScStatus, dshScWritable, dshScMarks, dshScError }
```

`dshScBuild` 不是 `host-routes+animated-rows+drag-exclude` 就是**客户端缓存**，刷新页面即可（客户端半边刷新即热重载，不需要重启 DSH）。`dshScStatus` 不是 `ready` 则是存储读不到，见下一条。

**头部控制显示 ⚠。**
表示读不到存储：`dshScError` 里有原因，`dshScWritable` 说明能不能写。宿主路由未注册（插件没被 profile 加载）或数据目录不可写时会这样。注意**这不是**"这个会话没有颜色"。

**局域网页面上功能不全。**
从 `0.1.0` 起本插件在局域网/隧道页面与回环页面行为一致（存储走自有路由）。如果你看到的是旧版那种"设置读不到"的表现，先确认装的是哪个版本。

**色块位置不对或消失。**
色块浮层靠 ARIA role 找会话行、靠行自身的 `data-row-key` 取会话 ID（取不到时回退到 React fiber）。DSH 大改侧栏结构后可能找不到行；此时色块会消失，但**不会影响点击**，因为浮层是点击穿透的。

## 安全边界

- 标记只保存**会话 ID 与颜色**，不写会话日志、标题、历史、状态、归档记录或工作区归属。
- **不创建、不复制、不移动、不重排任何会话**；标记不是会话数据的一部分。
- 色块浮层**从不接收指针事件**，并且按侧栏滚动容器裁剪：最坏情况只是色块不显示。
- 宿主路由复用 DSH 自带的鉴权栅栏（`connection.requestRejection`），写入另加同源检查。
- 插件不注册模型 Tool、不启动子进程；仅通过同源 HTTP 路由读写标记，不访问第三方服务。

## 限制

- **既有边界。** 当前搜索结果行使用未被 fiber 回退识别的 `result.id`，不保证显示色块。Host 写盘异常仍可能退化为内存状态而不显示持久化错误；本版没有修复这些已有问题。

- **色块依赖 DSH 的行 DOM。** 它靠 ARIA role 找行、靠行自身的 `data-row-key` 取会话 ID（回退到 React 内部结构）。DSH 未来改版可能让色块不再显示；但**不会影响点击**。
- **色块不是行内占位元素。** DSH 0.1.7-rc.2 声明了真正的行座位 `sidebar.session.row.leading`（就落在状态点那一格），本插件**刻意不使用**它：该座位只在行空闲时挂载，色块放进去会在运行中、等待中与已归档的会话上消失。色块因此留在自己的点击穿透浮层上——任何状态下都可见，也永远不盖住状态点。
- **标记属于单个 DSH 实例。** 它存在某个 profile 的数据目录里，两个独立的 DSH 服务之间不共享。
- **没有权限模型。** 凡是能访问该 profile 已鉴权路由的人，都能读写标记。
- **只有颜色。** 没有文字标签、图标或 emoji。

## 卸载

```sh
dsh plugin --profile <profile> remove @idoall/dsh-session-colors
```

重启 DSH 并刷新 Web GUI。数据目录里的 `session-colors.json` 不会被自动删除；不需要就自行删除。

## 开发

```sh
npm test        # 46 项：bundle 结构、存储、路由、跨设备、几何、文档一致性
```

浏览器半边是**手写的** `__ModuleLoader__` bundle——这是 DSH 客户端加载器接受的唯一格式。手写是刻意的：**没有构建步骤**，就不会有产物与目标 DSH 版本漂移的问题。

```
src/index.js       宿主半边：路由、JSON 存储、鉴权栅栏
src/client.js      浏览器半边：选择器、色块浮层、fetch 存储
tests/             两个半边的单元测试，外加文档一致性检查
docs/              设计记录（中文）与 README 截图
demos/             独立的选择器 HTML Demo
```

设计取舍与实测记录见 [docs/plugin-design.zh.md](docs/plugin-design.zh.md)；独立的选择器 Demo 见 [demos/session-color-mark-demo.html](demos/session-color-mark-demo.html)。

## 许可证

[MIT](LICENSE)
