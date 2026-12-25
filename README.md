<p align="center">
  <img src="assets/desktodo.svg" width="540" alt="DeskTodo · 抱着待办清单的像素小猫">
</p>

<p align="center">
  <strong>把今天要做的事，放在一抬眼就能看见的地方。</strong><br>
  一张可以置顶的 Windows 桌面清单。随手记，拖着排，做完一件勾一件。
</p>

<p align="center">
  <a href="https://github.com/ShuoFeng-n/DeskTodo/releases/latest"><img src="https://img.shields.io/github/v/release/ShuoFeng-n/DeskTodo?label=release&amp;labelColor=514362&amp;color=ffb9d1" alt="最新版本"></a>
  <a href="https://github.com/ShuoFeng-n/DeskTodo/releases/latest/download/DeskTodo-Setup.exe"><img src="https://img.shields.io/badge/Windows-10%20%7C%2011-abbffa?labelColor=514362" alt="Windows 10 / 11"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-9ce9d4?labelColor=514362" alt="MIT License"></a>
</p>

<p align="center">
  <a href="https://github.com/ShuoFeng-n/DeskTodo/releases/latest/download/DeskTodo-Setup.exe"><img src="assets/download.svg" width="270" alt="下载 DeskTodo · Windows x64"></a><br>
  <sub>免费下载 · 双击安装 · 无需登录 · 断网也能用</sub>
</p>

<p align="center">
  <a href="assets/preview.png"><img src="assets/demo.gif" width="720" alt="在桌面清单里输入「回复客户邮件」，拖到第一行，完成后勾选并折叠已完成列表"></a><br>
  <sub>点动图看组件原图。小猫和风景是演示壁纸，安装后会保留你的桌面。</sub>
</p>

## 🐾 从早上第一件事，到下班前最后一勾

**刚坐下，先把脑子里的事都倒出来。** 输入一条，按 <kbd>Enter</kbd>，接着写下一条。临时插进来的急事，拖到第一行就能跟原来的任务交换位置。

**忙起来，也能瞄一眼下一步。** 把清单拖到屏幕一角，拉动四角调到合适的宽窄。打开右上角的 **··· → 置顶窗口**，切换文档和浏览器时也能看到它。

**收工前，看看今天做了多少。** 勾过的任务会自动归到「已完成」。点一下收起，眼前只留还要做的事。到了周五，用 **··· → 导出任务** 把按星期分组的清单复制到周报里。

## 🍡 把 DeskTodo 放到桌面

1. [**下载 DeskTodo-Setup.exe**](https://github.com/ShuoFeng-n/DeskTodo/releases/latest/download/DeskTodo-Setup.exe)，适用于 Windows 10 / 11 x64。
2. 双击安装包，安装完成后会自动打开，桌面上也会多一个 **DeskTodo** 快捷方式。
3. 双击示例任务，换成今天的计划。做完第一件，勾一下！

> 安装包暂未签名，Windows 可能提示发布者未知。请从本仓库的 [Releases](https://github.com/ShuoFeng-n/DeskTodo/releases) 下载。

## 💌 你可能想问

<details>
<summary><strong>关掉窗口，任务还在吗？</strong></summary>

在。修改会自动保存在这台电脑上，重新打开就能继续。DeskTodo 不要求注册账号，也不会把任务上传到云端。

</details>

<details>
<summary><strong>勾错了，或者删错了怎么办？</strong></summary>

勾错了就展开「已完成」，再点一次复选框。删除和清空没有回收站，想留底的话，先用「导出任务」复制清单，再粘贴到文件里保存。

</details>

<details>
<summary><strong>怎么升级或卸载？</strong></summary>

升级前请先关闭旧版，再运行最新安装包。新版沿用原桌面组件的本地任务，之后从 **DeskTodo** 快捷方式启动。

卸载时，在 Windows 设置的「应用」中找到 DeskTodo。

</details>

<details>
<summary><strong>想自己改一改？从源码运行</strong></summary>

在 Windows 上安装 Git 和 Node.js 22.12 或更高版本，然后运行以下命令。

```powershell
git clone https://github.com/ShuoFeng-n/DeskTodo.git
cd DeskTodo
npm.cmd ci --prefix weekly-widget
npm.cmd start --prefix weekly-widget
```

界面和任务逻辑在 [weekly-todo.html](weekly-todo.html)，窗口配置在 [main.js](weekly-widget/main.js)。运行 `npm.cmd run dist --prefix weekly-widget` 可在 `weekly-widget/dist/` 生成安装包。

</details>

<details>
<summary><strong>English · Quick start</strong></summary>

DeskTodo is a small, always-on-top checklist for Windows. Press **Enter** to add a task, drag to reorder, and check it off when you're done. Tasks stay on your computer.

[Download for Windows x64](https://github.com/ShuoFeng-n/DeskTodo/releases/latest/download/DeskTodo-Setup.exe) and double-click the installer. Close the previous version before upgrading. The interface is in Chinese.

</details>

<br>

<p align="center">
  <strong>ฅ^•ﻌ•^ฅ　今天也记得给自己留点空白。</strong><br>
  <a href="https://github.com/ShuoFeng-n/DeskTodo/releases/latest/download/DeskTodo-Setup.exe">下载最新版</a>　·　<a href="https://github.com/ShuoFeng-n/DeskTodo/releases">更新记录</a>　·　<a href="https://github.com/ShuoFeng-n/DeskTodo/issues">反馈问题</a>
</p>
