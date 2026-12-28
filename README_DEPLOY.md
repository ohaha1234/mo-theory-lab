# 物相侦探局 · 从电脑到 iPhone

**Ying 部署一次，两个人各自在手机上安装。** 无需构建。部署包只包含运行文件，公开发布后任何人都可能访问小说和音频。

### 用 GitHub Pages 发布
1. 解压 `ChemNoir-Lab.zip`。在 GitHub 新建空的公开仓库，例如 `chemnoir`，默认分支用 `main`。
2. 点 **uploading an existing file**，把解压后的文件和 `audio`、`data`、`icons` 三个目录一起拖进去，提交。确认仓库首页能直接看到 `index.html`。
3. 在 **Settings → Pages → Deploy from a branch** 选 **main → /(root) → Save**。发布完成后点 **Visit site**，把这个 HTTPS 地址发给家人。[GitHub 发布说明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

### 在 iPhone 上安装
![Safari 操作示意图](./icons/install.svg)

用 Safari 打开刚才的网址，点分享 → 添加到主屏幕 → 添加。找不到时到分享列表底部的“编辑操作”里添加。若出现“作为网页 App 打开”，保持开启。[Apple 操作说明](https://support.apple.com/zh-cn/guide/iphone/iphea86e5236/ios)

从主屏幕打开一次，联网等右上角显示 **离线包已就绪**。开飞行模式，重开 App 试读、听播客和破案。本地文件双击无法安装。系统清缓存后需重新联网。

### 提意见和更新
在章节、播客或关卡点提意见，保存后选系统分享 → 微信 → 联系人，或复制迭代单。GitHub Issue 需先配置仓库网址，再核对提交。历史意见和进度仅存本机，不会自动发送或跨设备同步，清理网站数据前先复制重要意见。

每次发布请同时更新 `sw.js` 的版本号。新增卷在 `data/seasons.js` 登记，并把新增脚本和音频加入页面与缓存清单。联网重开后新版缓存完整才会自动切换。
