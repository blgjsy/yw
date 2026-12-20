# 文言实词 · 江湖对决

一个高中课内文言文实词总复习网页游戏，采用武侠对战风格，帮助学生在闯关与双人 PK 中掌握高考文言实词。

## 功能简介

- **704 道辨析题**，覆盖 98 篇课文、120 个高考重点实词
- **单人闯关**：五关剧情，答对出招、答错挨打，连对三题释放武器大招
- **双人 PK**：同题抢答，左右键盘/触屏操作
- **篇目专练**：按教材册次和篇目选择，严格只出所选篇目的题目
- **剧情卷轴**、**实词总表**、**错题本**与做题记录（本地存储）
- **题目选项动态生成**：从实词义项库按权重抽取干扰项并随机打乱顺序，正确答案位置不固定
- **自动下一题开关**：答完后计时临时显示切题倒计时，默认 1 秒自动进入下一题，关闭后手动点击「下一题」
- **上一题解析弹窗**：显示例句、答案、解析、提示词及该字全部正确意思

## 网页
 - 网址：
    - 阿里云对象存储 https://yw.gmhnb.com
    - Cloudflare Worker https://yw2.gmhnb.com
    - 你发现网址的神秘之处了吗。这谁，是你吗？
 - 后者绑定本仓库实时更新。
 - **前者为最新预览版本**，可能包含未经提交的更新或Bug，不过一般情况下，它的默认页是没有大问题的。
 - 前者为开发者**个人部署**，仅供学习交流，**请不要 频繁访问 或 DDoS 攻击**。
 - 如若你有空闲服务器可以贡献，欢迎通过[组织页](https://github.com/blgjsy)的联系邮箱联系我！

## 目录结构

```
语文网页/
├── wrangler.toml          # Cloudflare Workers 配置
├── src/index.js           # Worker 入口，静态资源由 ASSETS 提供
├── LICENSE                # MIT License
├── fix-oss-mime.bat       # 修复 OSS Content-Type 的 Windows 脚本
├── fix-oss-mime.sh        # 修复 OSS Content-Type 的 Shell 脚本
├── README.md
└── public/
    ├── index.html         # 多文件版页面结构
    ├── styles.css         # 多文件版页面样式
    ├── app.js             # 多文件版主逻辑与内嵌媒体资源
    ├── questions.js       # 题库数据（标准 JSON，var 包装）
    ├── words.js           # 实词义项库（标准 JSON，var 包装）
    ├── single.html        # 单文件内联版（适合直接上传 OSS）
    ├── data.js            # 补充题库源数据（已合并进题库）
    └── assets/images/     # 本地图片副本
```

## 数据说明

- `questions.js`：每题包含 `id`、`wordId`、`src`（篇目）、`book`（册次/章节）、`stage`（关卡）、`category`（类别）、`txt`、`ask`、`answerId`、`hint`、`point`。
- `words.js`：按实词保存多个义项，每个义项含 `id`、`text`、`valid`；`valid: true` 为真实义项/正确答案来源，`valid: false` 为干扰项。
- 题库与义项数据采用标准 JSON 结构，外层仅用 `var` 包裹以便通过 `<script>` 直接加载，便于后续迁移或后台替换。

## 未来计划
 本计划仅供参考，可能随时调整，不保证实现。
 - 优化网速（不要有什么期待）

## 部署

项目基于 Cloudflare Workers Static Assets：

```bash
wrangler deploy
```

本地也可直接用浏览器打开 `public/index.html` 预览。

## 作者与版本

- 作者：[Gemr](https://gitee.com/kaligemr)
- 组织：[blgjsy](https://github.com/blgjsy)
- 项目地址：
  - GitHub：https://github.com/blgjsy/yw
  - Gitee：https://gitee.com/kaligemr/yw
  - 注：Gitee 会实时同步 GitHub 上的本仓库。
- 版本：v1.0（更新时间：2026-12-20 16:43）
- 由 DeepSeek 提供支持

## 版权与免责声明

- 本仓库基于 MIT 许可证开源。
- 网页中使用的**部分图片和音频等素材、题目来源于互联网**，仅用于学习、交流与非商业性展示，相关素材版权归原作者所有，本项目不对其主张权利。
- 如果本网页内容或素材侵犯了您的合法权益，请在本仓库提交 Issue 联系我们：
  - GitHub：https://github.com/blgjsy/yw/issues
  - Gitee：https://gitee.com/kaligemr/yw/issues
- 我们会在收到通知后尽快核实并删除或替换相关侵权内容。
- 你也可以通过[本组织-blgjsy](https://github.com/blgjsy)介绍页的联系邮箱联系我们。

感谢理解与支持。