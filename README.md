# Dog Diary Studio

狗狗日记配套的时间线海报生成器。

读取「狗狗日记（Story Archive）」导出的单个收藏夹 JSON，将已经加入时间线的剧情节点整理成可编辑、可保存的 PNG 长图。

## 在线使用

[打开 Dog Diary Studio](https://miokuki.github.io/dog-diary-studio/)

无需安装。网页只在当前浏览器本地读取文件，不会上传导入的 JSON、头像或图片。

## 使用方法

1. 在狗狗日记插件中进入一个收藏夹。
2. 点击“导出此收藏夹”，得到 JSON 文件。
3. 打开 Dog Diary Studio 并导入该文件。
4. 选择模板，调整标题、配色、头像和显示内容。
5. 点击“导出 PNG”保存时间线长图。

## 模板

### Archive Folder

档案文件夹与索引目录风格，包含档案书脊、双证件照、纸页标签和时间线目录。

### Story Magazine

杂志与报纸编辑风格，包含刊头、对角人物照片、刊物信息带和 Feature Story 排版。

### Profile Blog

个人主页与博客风格，包含浏览器窗口、Banner、双头像、摘要信息和楼层编号卡片。

## 基础功能

- 读取狗狗日记“导出此收藏夹”的 JSON。
- 只展示已加入时间线的收藏节点。
- 上传左右头像及 Profile Blog 专属 Banner。
- 调整标题、副标题、主题色、画布宽度和字体大小。
- 分别显示或隐藏楼层、聊天名、角色名和备注。
- 为 Story Magazine 设置简短的 Collection 名称。
- 实时预览并导出 PNG 长图。
- 内置 Noto Sans SC 与 Noto Serif SC 网页字体，统一 Windows、iOS 与安卓的海报排版。

## 数据兼容

目前仅适配狗狗日记自己的单收藏夹导出格式，不提供通用 JSON 解析。

若收藏没有勾选“加入时间线”，它不会出现在 Studio 的时间线海报中。可以先回到狗狗日记编辑该条收藏，再重新导出收藏夹。

## 隐私

Dog Diary Studio 是纯前端网页工具。用户选择的收藏夹 JSON、头像和 Banner 只在本地浏览器中处理，不会上传到服务器。

## 字体授权

项目内置的 Noto Sans SC 与 Noto Serif SC 使用 SIL Open Font License 1.1。许可证原文保存在 `assets/fonts` 目录中。

## 当前版本

`v1.0.1`
