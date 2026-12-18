# yw · 文言实词 · 江湖对决

一个高中课内文言文实词总复习网页游戏，采用武侠对战风格，帮助学生在闯关与双人 PK 中掌握高考文言实词。

## 功能简介

- **505 道辨析题**，覆盖高中课内 50 篇课文、120 个高考重点实词
- **单人闯关**：五关剧情，答对出招、答错挨打，连对三题释放武器大招
- **双人 PK**：同题抢答，左右键盘/触屏操作
- **篇目专练**：按教材册次和篇目选择，严格只出所选篇目的题目
- **剧情卷轴**、**实词总表**、**错题本**与做题记录（本地存储）
- 题目选项动态生成：从实词义项库按权重抽取干扰项并随机打乱顺序，正确答案位置不固定
- 题目左右两侧提供极淡的答案符号提示（A=`.`、B=`:`、C=`:.`、D=`::`，同时显示本题与下一题答案）

## 目录结构

```
语文网页/
├── wrangler.toml          # Cloudflare Workers 配置
├── src/index.js           # Worker 入口，静态资源由 ASSETS 提供
├── LICENSE                # Apache License 2.0
├── README.md
└── public/
    ├── index.html         # 页面结构
    ├── styles.css         # 页面样式
    ├── app.js             # 主逻辑与内嵌媒体资源
    ├── questions.js       # 题库数据（标准 JSON，var 包装）
    ├── words.js           # 实词义项库（标准 JSON，var 包装）
    └── assets/images/     # 本地图片副本
```

## 数据说明

- `questions.js`：每题包含 `id`、`wordId`、`src`（篇目）、`book`（册次/章节）、`stage`（关卡）、`category`（类别）、`txt`、`ask`、`answerId`、`hint`、`point`。
- `words.js`：按实词保存多个义项，每个义项含 `id`、`text`、`valid`；`valid: true` 为真实义项/正确答案来源，`valid: false` 为干扰项。
- 题库与义项数据采用标准 JSON 结构，外层仅用 `var` 包裹以便通过 `<script>` 直接加载，便于后续迁移或后台替换。

## 部署

项目基于 Cloudflare Workers Static Assets：

```bash
wrangler deploy
```

本地也可直接用浏览器打开 `public/index.html` 预览。

## 作者与版本

- 作者：Gemr
- 组织：blgjsy
- 项目地址：https://github.com/blgjsy/yw
- 版本：v1.0（2026-12-18）

## 版权与免责声明

- 网页中使用的**部分图片和音频等素材、题目来源于互联网**，仅用于学习、交流与非商业性展示，相关素材版权归原作者所有，本项目不对其主张权利。
- 如果本网页内容或素材侵犯了您的合法权益，请在本仓库提交 Issue 联系我们：
  https://github.com/blgjsy/yw/issues
  我们会在收到通知后尽快核实并删除或替换相关侵权内容。
- 你也可以通过[本组织-blgjsy](https://github.com/blgjsy)介绍页的联系邮箱联系我们。

感谢理解与支持。
