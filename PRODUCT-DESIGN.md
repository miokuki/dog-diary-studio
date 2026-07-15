# Dog Diary Studio 产品设计基准

> 状态：v1.0.1 跨平台字体一致性修复已完成  
> 用途：作为后续模板开发和控制面板设计的共同基准，避免功能逐渐增多后失去统一结构。

## 1. 产品定位

Dog Diary Studio 是「狗狗日记」的配套时间线海报工具。

- 狗狗日记插件本体负责收藏、整理和导出数据。
- Studio 负责读取狗狗日记导出的单个收藏夹 JSON，生成可编辑、可导出的时间线长图。
- 工具为纯网页形态，可部署到 GitHub Pages，无需安装。
- 数据只在用户本地浏览器中读取和处理，不上传服务器。
- 当前只适配狗狗日记自己的导出格式，不承担通用 JSON 兼容。

产品体验目标：用户导入收藏夹后，只需选择模板、补充头像并进行少量调整，就能得到一张具有完整审美的剧情纪念图。

## 2. 核心设计原则

### 2.1 模板负责审美

模板不只是更换背景颜色，而是一套完整的视觉规则：

- 排版
- 字体
- 配色
- 卡片语言
- 时间线形态
- 装饰元素

每个模板应有可靠的默认效果。用户不需要逐项设计，只调整少量与内容相关的参数。

### 2.2 控制面板保持克制

基础设置只保留高频、容易理解、不会破坏模板整体效果的选项。新增模板时，优先在模板内部定义合理默认值，不把所有细节都暴露为控制项。

### 2.3 数据与渲染分离

同一份时间线数据可以由不同模板渲染。导入数据、用户设置和模板样式应相互独立，避免模板规则散落并写死在 CSS 或绘制函数中。

## 3. 数据输入范围

当前只接受狗狗日记的「导出此收藏夹」JSON。

导入时需要：

- 校验其为收藏夹导出文件。
- 读取收藏夹名称与来源信息。
- 只提取 `timeline.enabled === true` 的收藏。
- 按狗狗日记原有时间线规则排序。
- 显示本次导入的收藏夹名称和时间线节点数量。

当前以单个自动收藏夹为主要使用场景。是否支持手动收藏夹仍由导出文件自身决定，不在 Studio 内重新组织收藏关系。

## 4. 所有模板共用的基础配置

```js
const baseConfig = {
  title: "狗狗日记",
  subtitle: "Timeline Archive",
  width: 1080,
  themeColor: "#b84646",
  avatars: {
    left: null,
    right: null,
  },
  visibility: {
    floor: true,
    chatName: true,
    characterName: true,
    note: true,
  },
};
```

基础可调内容固定为：

- 标题
- 副标题
- 图片宽度
- 字体大小比例
- 主题色
- 左侧头像
- 右侧头像
- 显示或隐藏楼层
- 显示或隐藏聊天名
- 显示或隐藏角色名
- 显示或隐藏备注

其中字体大小可以作为整体比例调整，不在 MVP 中开放逐区域字体设置。

主题色使用方式由模板决定。用户选择的主题色不应直接覆盖所有颜色，而应作为模板计算强调色、时间轴颜色或装饰色的输入。

## 5. 模板配置结构

每个模板使用统一 schema，不将核心视觉规则零散写死在 CSS 中。

```js
const templateConfig = {
  id: "default",
  name: "Archive Folder",
  description: "清晰、温和、适合长时间阅读的时间线档案。",
  status: "available",

  typography: {
    fontFamily: "system-ui",
    titleFontFamily: "system-ui",
    quoteFontFamily: "serif",
    fontScale: 1,
  },

  colors: {
    background: "#f7f4ef",
    surface: "#fffdf9",
    text: "#27231f",
    mutedText: "#756d64",
    line: "rgba(48, 38, 28, 0.16)",
    accent: "#b84646",
    quote: "#49423b",
  },

  layout: {
    avatarMode: "top-pair",
    timelineMode: "left-axis",
    nodeAlign: "right",
    cardRadius: 12,
    cardPadding: 32,
    nodeGap: 34,
    showCards: true,
  },

  cardStyle: {
    type: "soft-card",
    border: true,
    shadow: "soft",
    opacity: 1,
  },

  decorativeStyle: {
    type: "minimal",
    axisMarker: "dot",
    titleIcon: "pin",
    texture: "none",
  },

  exposedControls: {
    themeColor: true,
    width: true,
    fontScale: true,
    avatars: true,
    visibility: true,
  },
};
```

### 字段职责

- `typography`：模板默认字体和字号关系。
- `colors`：完整配色，不依赖页面全局 CSS 临时覆盖。
- `layout`：头像、时间线、节点和卡片的布局方式。
- `cardStyle`：卡片边框、阴影、透明度等表现。
- `decorativeStyle`：模板独有但不承载信息的视觉元素。
- `exposedControls`：该模板允许用户调整哪些基础参数。
- `status`：模板当前是否可用，可使用 `available` 或 `coming-soon`。

## 6. 字体系统

字体分为两层：

1. 模板默认字体：由模板作者决定，属于模板审美的一部分。
2. 用户高级设置：未来再开放，不进入当前 MVP。

建议建立统一字体注册表：

```js
const fontRegistry = {
  "system-ui": {
    label: "系统默认",
    css: '"Inter", "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',
  },
  serif: {
    label: "阅读衬线",
    css: '"Noto Serif SC", "Songti SC", "SimSun", serif',
  },
  mono: {
    label: "等宽字体",
    css: '"JetBrains Mono", "Consolas", "Courier New", monospace',
  },
};
```

当前先使用系统字体栈，并预留 `@font-face` 接口。以后加入开源字体时，由模板引用字体注册表中的名称，不需要重写绘制逻辑。

字体应支持回退，确保中文、日文和英文混排时不会出现空白字符。

## 7. 控制面板规划

控制面板按用户任务分成四组。

### 导入

- 导入狗狗日记收藏夹 JSON
- 当前收藏夹名称
- 时间线节点数量
- 文件格式或数据错误提示

### 内容

- 标题
- 副标题
- 左侧头像
- 右侧头像

### 样式

- 模板选择
- 图片宽度
- 整体字体大小
- 主题色

### 显示

- 楼层
- 聊天名
- 角色名
- 备注

固定操作：

- 刷新预览
- 导出 PNG

设置项应根据所选模板的 `exposedControls` 决定是否显示，避免以后增加特殊模板时让控制面板无限增长。

## 8. 当前模板范围

### default

- 名称：Archive Folder
- 状态：可用
- 定位：清晰、安静的纸张剧情档案，以证件照与索引目录组织故事节点。
- 作为 Studio 的基础档案模板，与 Profile Blog 的浏览器卡片语言区分。

当前模板：

- `default`：Archive Folder，以纸张档案、证件照和索引目录为核心。
- `story-magazine`：Story Magazine，以杂志专题、对角人物照片和编辑目录为核心。
- `profile-blog`：浏览器主页与编号博客列表结合的剧情档案。

不展示开发中占位，也不保留原有临时狗狗模板。后续新增模板时，先通过参考图和设计讨论确认其设计语言，再加入模板系统。

### Profile Blog 初版结构

- Header：浏览器顶栏、Banner、双头像、标题与副标题。
- Summary：时间线节点数、起止楼层与导出日期。
- Timeline：左侧大楼层编号，右侧标题、来源信息与备注引言。
- Footer：Dog Diary Studio 与模板名称。
- Banner 为模板专属设置；未上传时由主题色生成默认横幅。
- 如果后续多数模板都需要 Banner，再考虑将其提升为基础配置。

### Profile Blog 第一轮精修

- 多行引言只在整段首尾显示引号，不按换行重复生成引号。
- 默认 Banner 与楼层数字使用同一主题色的不同透明度，降低色板割裂。
- 浏览器地址栏右侧增加一个浅灰星标按钮，用于视觉平衡。
- Hero 标题与副标题远离头像，副标题增加上方呼吸空间。
- Summary 楼层范围使用较短的连接符。
- 楼层编号与 `FLOOR` 作为整体在卡片中垂直居中。
- Divider 延长并弱化，避免标题高于线条起点。
- Meta 分隔符两侧略微增加间距。

## 9. 后续模板构想

以下仅作为模板方向记录，不进入 v1.0.0：

- `red-thread`：命运红线，双头像、红线纠缠、剧情纪念海报。
- `star-trail`：星轨，深蓝灰紫、银白文字、轻细字体和柔和轨迹。
- `receipt`：小票，等宽字体、米白纸张、虚线、编号和收据语言。
- `dog-diary`：狗狗日记，奶油纸、暖色、克制的爪印细节。
- `music-player`：音乐播放器或专辑视觉语言。

每个新模板的开发流程：

1. 用户提供参考图片并说明喜欢的具体元素。
2. 共同提炼模板的排版、配色、字体和装饰语言。
3. 确认该模板需要暴露的少量调整项。
4. 编写独立模板配置和绘制函数。
5. 使用相同的导入数据进行桌面与移动端导出测试。

参考图片只用于理解设计语言，不照抄其他作品的 UI 或代码。

### Archive Folder v1 结构

- 定位：一份从档案夹中抽出的剧情资料，文字与索引关系优先于装饰。
- Header：左侧 Archive Spine 显示 `FILE 001` 与两张证件照；右侧显示标题、副标题、归档日期、节点数与楼层范围。
- Tabs：右侧仅保留 `FILE 01`、`INDEX`、`LOG` 三枚静态纸页签，并分别归属于前、中、后三层纸页，不模拟可点击控件。
- Timeline：取消完整卡片，改为大楼层编号与右侧标题、来源信息、引言组成的索引目录。
- Metadata：纸张顶部显示 Dog Diary 来源、模板名与导入收藏夹名；底部保留轻量归档信息。
- 质感：三张略微向右下错位的暖白纸页、低饱和主题色、极淡纸纤维纹理与轻微层间阴影。
- 头像：按证件照处理，作为档案对象信息，而不是 Hero 装饰。
- 克制规则：不加入条码、胶带、印章、明显污渍或重度做旧效果。

### Story Magazine v1 结构

- 定位：一份以角色故事为专题的剧情杂志，依靠编辑网格、字号对比和非对称构图建立识别度。
- Masthead：顶部显示 `DOG DIARY MAGAZINE`、刊号、归档日期与 `SPECIAL EDITION` 标记。
- Hero：左上浅灰分区放置较大的 Char 专题照；右下白色分区放置较小的 User 照，形成对角平衡。
- Summary：黑色刊物信息带显示故事数、楼层范围、归档日期和收藏夹名。
- 专属设置：`Collection 名称` 可覆盖 Summary 中的收藏夹名称；留空时自动回退到导入收藏夹名。
- Timeline：第一条节点作为 `FEATURE STORY`；其余节点使用统一的故事编号、楼层、标题、来源与引言结构。
- 阅读规则：不让正文随奇偶节点左右跳动，不对每条节点使用卡片；不对称性主要由 Hero 与少量编辑标记承担。
- 字体：标题使用衬线，正文使用无衬线，Metadata 使用等宽字体。
- 配色：白色与浅灰为主体，近黑文字；用户主题色只用于专题标签、头条编号与少量短线。
- 克制规则：不加入纸张纹理、复杂拼贴、报纸噪点或大量装饰图片，避免与 Archive Folder 重复。

## 10. v1.0.0 首发范围

下一次 Studio 开发优先完成架构整理，不增加新的视觉功能。

- 建立 `BASE_DEFAULTS`。
- 建立 `FONT_REGISTRY`。
- 建立 `TEMPLATE_REGISTRY`。
- 将目前写死的颜色、字体、布局和装饰迁移到模板配置。
- 保留 `default` 作为基础模板，并让新增模板通过统一注册结构接入。
- 将控制面板整理为「导入 / 内容 / 样式 / 显示」。
- 保持现有 JSON 导入、预览和 PNG 导出能力稳定。

建议运行时状态：

```js
const state = {
  importedData: null,
  folder: null,
  timelineItems: [],
  baseConfig: { ...baseDefaults },
  selectedTemplateId: "default",
};
```

建议渲染流程：

```js
const template = templateRegistry[state.selectedTemplateId];
const renderConfig = mergeTemplateWithBase(template, state.baseConfig);
drawPoster(renderConfig, state.timelineItems);
```

## 11. 暂不实现的高级功能

以下功能统一归入 Advanced，不进入当前基础配置系统：

- 背景图片导入
- 自定义模板导入
- 自定义字体上传
- 自定义 CSS
- 复杂滤镜和模糊
- 社区模板
- 模板分享
- 模板包导入
- 在线模板市场

未来开放高级功能时，也应保持默认用户流程简单，不让高级选项占据主控制面板。

## 12. 验收标准

v1.0.0 首发版应满足：

- 旧版狗狗日记收藏夹 JSON 仍可正常导入。
- 时间线节点数量、排序和内容与重构前一致。
- 默认模板导出结果稳定，不发生明显视觉退化。
- 用户修改标题、头像、宽度、字体比例、主题色和显示项后可实时预览。
- 所有模板视觉参数都能从模板配置中追溯，不再依赖散落的条件判断。
- 模板选择中只显示已经可用的模板；当前为 Archive Folder、Story Magazine 与 Profile Blog。
- 桌面和移动浏览器均可完成 PNG 导出。
