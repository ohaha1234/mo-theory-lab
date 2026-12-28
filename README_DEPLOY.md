# Dr. Li Studio v7.0.0

将 ChemNoir-Lab.zip 解压到同一 HTTPS 站点目录，保留 audio、data、icons 的相对路径。无需构建。请同时发布根目录的 sw.js。场景发音依赖设备的美式英语语音，离线朗读需本机语音支持。iPhone Safari 打开站点，通过分享菜单添加到主屏幕。从主屏幕联网启动一次，待资源下载完成后再切换飞行模式验证音频。系统清理站点数据会移除缓存和本机记录。

- 称呼、复习、照片和反馈仅保存在当前浏览器。更换域名或浏览器不会自动迁移。旧版自动练习记录保留在原存储键。
- 分享前核对照片及备注。GitHub Issue 链接会将迭代单带至已配置仓库的新建页面。复习页 JSON 仅备份复习库、策略与事件。
- 案例为教学推演。能带位置、界面压降、拉曼峰形、能级纵轴、吸收峰形、红外位移和针尖图采用简化模型，不用于定量鉴定。
- macOS 可用 Python 3.9 运行 python3 scripts/synthesize.py 重建英文音频。回归脚本 node scripts/test.cjs 使用本机 Codex 运行时的 Playwright 和 Chrome。
