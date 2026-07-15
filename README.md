# Dog Diary Studio

狗狗日记时间线海报生成器。

这是「狗狗日记（Story Archive）」配套的纯前端网页工具，用来读取“导出此收藏夹”的 JSON，并把其中的时间线节点生成 PNG 长图。

## 使用方式

1. 在狗狗日记插件里进入某个收藏夹。
2. 点击“导出此收藏夹”，得到 JSON 文件。
3. 打开 Dog Diary Studio。
4. 导入刚才导出的 JSON。
5. 调整模板、标题、颜色、头像和显示选项。
6. 点击“导出 PNG”。

## 当前版本

v1.0.0 首发版

- 只支持狗狗日记“导出此收藏夹”的 JSON。
- 只读取 `timeline.enabled === true` 的收藏。
- 支持 `Archive Folder`、`Story Magazine` 和 `Profile Blog` 三个模板。
- Archive Folder 使用档案书脊、双证件照、纸页 Tabs 与索引目录结构。
- Story Magazine 使用杂志刊头、对角双人物照片、刊物信息带与 Feature Story 结构。
- Story Magazine 可单独设置 Summary 中的 Collection 短名称；留空时自动读取收藏夹名。
- Profile Blog 使用浏览器主页、双头像、Summary 与大楼层编号列表结构。
- Profile Blog 可单独上传 Banner；未上传时使用主题色生成默认横幅。
- 支持上传左右头像。
- 支持调整标题、副标题、主题色、宽度和整体字体大小。
- 支持分别显示或隐藏楼层、聊天名、角色名和备注。
- 文件只在当前浏览器本地读取，不会上传服务器。

## 发布到 GitHub Pages

### 第一次发布

1. 登录 GitHub，点击右上角 `+`，选择 `New repository`。
2. Repository name 填写 `dog-diary-studio`。
3. 选择 `Public`，然后点击 `Create repository`。
4. 在新仓库页面选择 `uploading an existing file`。
5. 上传本文件夹中的这些文件：
   - `index.html`
   - `style.css`
   - `app.js`
   - `README.md`
   - `PRODUCT-DESIGN.md`
6. 点击 `Commit changes`。
7. 打开仓库的 `Settings`，进入 `Pages`。
8. Source 选择 `Deploy from a branch`。
9. Branch 选择 `main`，目录选择 `/(root)`，点击 `Save`。
10. 等待部署完成后，页面地址通常是：

```text
https://你的用户名.github.io/dog-diary-studio/
```

### 以后更新

1. 修改本地的 `index.html`、`style.css` 或 `app.js`。
2. 在 GitHub 仓库中再次上传同路径、同名称的新文件并提交，或使用 GitHub Desktop 提交并推送。
3. GitHub Pages 会自动重新部署，原来的分享链接不会改变。
4. 部署完成后刷新页面即可看到新版本；若仍显示旧内容，可强制刷新或重新打开页面。

模板和功能更新只会改变网页文件，不会影响用户以前从狗狗日记导出的 JSON。只要导出数据结构保持兼容，旧文件仍然可以继续导入。

## 发布前手机检查

- 页面能正常打开，控制面板与预览会改为上下排列。
- 能从手机文件 App 选择并导入收藏夹 JSON。
- 能上传左右头像和 Profile Blog Banner。
- 三个模板都能完整预览，不出现横向溢出。
- “导出 PNG”能生成并保存图片。
- 长时间线导出时，浏览器不会白屏或强制刷新。

建议至少测试 iOS Safari 和一台安卓浏览器。若超长图片在某些手机上导出失败，先减少时间线节点；后续版本再补充分段导出。

## 后续方向

- 继续观察三套模板在真实长时间线数据下的排版表现。
- 在统一模板结构上逐个增加新模板。
- 分段导出长图。

## 隐私

网页只在浏览器本地读取用户选择的 JSON 和图片，不会上传这些内容。
