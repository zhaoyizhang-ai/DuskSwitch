<div align="center">

# DuskSwitch · 暮色

**让 Chrome 里的白底网页跟随系统变暗，保留网站已有的深色主题。**

[![下载](https://img.shields.io/badge/下载-Chrome_ZIP-2563eb)](https://github.com/zhaoyizhang-ai/DuskSwitch/releases/latest/download/DuskSwitch-Chrome.zip)
![Chrome 123+](https://img.shields.io/badge/Chrome-123%2B-394150)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-167356)
[![MIT](https://img.shields.io/badge/License-MIT-e97735)](LICENSE)

[English](README.md) · 简体中文 · [版本记录](https://github.com/zhaoyizhang-ai/DuskSwitch/releases)

</div>

晚上打开白底网页时，暮色会根据实际显示的背景和文字判断是否需要变暗。即使网页声明只支持浅色，也能尝试适配。网站已经是深色时，默认保留原有配色。

**本项目基于 QuantIntellect 的 [Adaptive Dark Mode v1.0.4](https://github.com/QuantIntellect/adaptive-dark-mode/tree/v1.0.4) 修改**，遵循 [MIT 许可证](LICENSE)。交互体验参考了 [Safari 的自适应深色模式](https://webkit.org/blog/18541/)。

<p align="center">
  <img src="docs/light.png" width="48%" alt="浅色原网页">
  <img src="docs/dark.png" width="48%" alt="开启暮色后，图表的蓝色曲线和橙色标记仍然可见">
</p>

<p align="center"><em>同一个<a href="tests/demo.html">演示网页</a>在 Chrome 中的实际截图，左侧为原色，右侧为深色适配。</em></p>

## 安装到 Chrome

1. [下载 DuskSwitch-Chrome.zip](https://github.com/zhaoyizhang-ai/DuskSwitch/releases/latest/download/DuskSwitch-Chrome.zip)，解压到一个可以长期保留的文件夹。
2. 打开 `chrome://extensions`，开启右上角的「开发者模式」。
3. 点击「加载未打包的扩展程序」或「加载已解压的扩展程序」，选中直接包含 `manifest.json` 的文件夹。如果下载的是整个源码仓库，请选择 [extension/](extension/) 子目录。
4. 新开的网页直接生效。已打开的网页刷新一次即可，无需重启浏览器。

GitHub 版本需要手动更新。把新版文件覆盖到原目录，在扩展管理页点击暮色卡片上的重新加载按钮，再刷新网页。请避免在同一个网页同时开启多个深色扩展。

## 日常使用

<img src="docs/popup-cn.png" align="right" width="256" alt="暮色中文弹窗">

| 使用场景 | 设置 |
| --- | --- |
| 跟随电脑外观，保留原生深色 | 跟随系统 ＋ 自动 |
| 白天也让浅色网站变暗 | 始终深色 |
| 这个网站仍然太亮 | 强制深色 |
| 这个网站想保留原色 | 保持原样 |
| 暂停所有网站的适配 | 全部关闭 |

按 **Alt + Shift + D**（Mac **⌥ ⇧ D**）可在「保持原样」和「自动」之间切换。快捷键可在 `chrome://extensions/shortcuts` 中修改。

背景有四档，从柔和到纯黑。开启「提高文字对比度」会将目标对比度从 4.5∶1 提高到 7∶1，实际效果取决于页面。

<br clear="right">

## 相对上游的改动

- 取消逐站试用提示。根据实际背景和可见文字自动判断，站内跳转后重新检查。
- 加载初期短暂使用深色底，减轻白屏闪烁。适配期间监听动态样式变化，停用时恢复相关接口。
- 提供中英文弹窗，集中管理全局模式和精确到主机名的例外。移除上游按访问站点记录亮度的缓存。

颜色模型、样式表与布局处理、图像处理、扩展图标和部分测试复用了上游代码。具体版本见 [NOTICE](NOTICE)。本项目独立维护，与 Apple、Google 无隶属关系，未打包 Safari 或 Dark Reader 的实现。

## 隐私与适用范围

扩展需要读取和修改 HTTP、HTTPS 网页才能调整配色。设置和手动选择的站点例外保存在本机，不申请浏览历史权限，没有统计服务或开发者服务器。后台可能不带凭据地重新请求网页引用的样式表或图片。详见[隐私说明](PRIVACY.md#中文说明)。

系统强制颜色和「全部关闭」优先。Google Docs 和 Figma 默认保持原样。Chrome 内部页面、扩展商店、内置 PDF 阅读器和本地文件不在适用范围内。图片、图表和复杂编辑器仍可能存在局部亮色。

## 开发

无需编译。使用 Node.js 20 或更新版本执行 `node --test tests/unit/*.test.js` 运行单元测试。使用 Python 3.9 或更新版本执行 `python3 scripts/package.py` 生成 Chrome 安装包，其中包含扩展文件、LICENSE 和 NOTICE。
