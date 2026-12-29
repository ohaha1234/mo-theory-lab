# Dr. Li Studio v8.0

将 ChemNoir-Lab.zip 解压到原 HTTPS 站点，保留目录结构并发布 sw.js。在同一域名、端口、浏览器及原有安装环境中继续使用，复习键仍为 `noir:studio6`。iPhone 可通过 Safari 分享菜单添加到主屏幕。

首次在线启动后等待离线缓存完成。9 期播客和场景图预缓存，词句 MP3 首次播放后可离线重听。临时点选的其他词使用设备语音。清除站点数据可能移除本机历史、复习记录和缓存。

## 云端反馈

1. 在 Supabase SQL Editor 运行 `supabase/feedback_schema.sql`。用项目管理端查看 public.dr_li_feedback。匿名客户端只有写入权限。
2. 在反馈页的「云端直连设置」填写项目 HTTPS URL 和公开 anon 密钥，测试并保存。站点统一配置可在部署副本的 `data/config.js` 填写同样两项，再发布。更新已上线站点配置时同步递增 sw.js 缓存版本。设备设置优先，清空两项保存即可恢复站点配置。不要使用 service_role 或 secret 密钥，不要提交真实配置到仓库。
3. 连接测试发送空数组，不写反馈。提交时先保存本机，再传版本、来源、标签、正文和设备类型。失败后可补传，历史记录不会自动批量上传。删除本机记录不会删除云端副本。网络超时后补传可能重复，请在管理端核对。公开匿名写入需关注滥用和配额。
4. 采集照片、称呼与复习记录仅存本机。分享或创建 GitHub Issue 前核对内容，避免公开私人信息。

## 重建与回归

在项目根目录创建 .check/.venv，安装 edge-tts、imageio-ffmpeg 后运行 `.check/.venv/bin/python scripts/synthesize.py`。两份播客 JS 中的 lines 是逐句合成来源。运行 `node scripts/test.cjs` 使用本机 Playwright 与 Chrome 验收，运行 `python3 scripts/package.py` 打包。

课程案例与图形使用简化教学模型，不用于定量鉴定。
