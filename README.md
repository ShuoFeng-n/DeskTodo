<p align="center">
  <img src="assets/icon.png" width="72" alt="">
</p>

<h1 align="center">DeskTodo</h1>

<p align="center">把待办放在 Windows 桌面一角。随手记下，完成就勾掉。</p>

<p align="center">
  <a href="https://github.com/ShuoFeng-n/DeskTodo/releases/latest/download/DeskTodo-Setup.exe"><img src="assets/download.svg" width="224" alt="下载 DeskTodo · Windows x64"></a>
</p>

<p align="center">双击安装，自动创建桌面快捷方式。任务只保存在本机。</p>

<p align="center">
  <img src="assets/preview.png" width="340" alt="DeskTodo 深色桌面组件，上方是待办清单，下方是可折叠的已完成任务">
</p>

<details>
<summary>使用技巧</summary>

- 按 **Enter** 添加任务，双击文字编辑，拖动任务调整顺序。
- 勾选后，任务会移到「已完成」。取消勾选就能移回待办。
- 拖动标题移动窗口，拖动边缘或四角调整大小。点右上角的 **···** 可以置顶。
- 清除前，可用 **··· → 导出任务** 复制清单留存。删除后没有回收站。

</details>

<details>
<summary>安装与更新</summary>

适用于 Windows 10 / 11 x64。双击 [DeskTodo-Setup.exe](https://github.com/ShuoFeng-n/DeskTodo/releases/latest/download/DeskTodo-Setup.exe) 即可安装，无需配置环境。安装包尚未签名，Windows 可能提示发布者未知。

升级前请先关闭旧版。新版沿用原有桌面组件的本地任务，安装后从 **DeskTodo** 快捷方式启动。卸载时，在 Windows 设置的「应用」中找到 DeskTodo。

</details>

<details>
<summary>从源码运行</summary>

在 Windows 上安装 Git 和 Node.js 22.12 或更高版本，然后运行以下命令。

```powershell
git clone https://github.com/ShuoFeng-n/DeskTodo.git
cd DeskTodo
npm.cmd ci --prefix weekly-widget
npm.cmd start --prefix weekly-widget
```

运行 `npm.cmd run dist --prefix weekly-widget`，安装包会生成在 `weekly-widget/dist/`。

</details>

<details>
<summary>English</summary>

DeskTodo is a resizable Windows desktop checklist. Tasks stay on your computer.

[Download for Windows x64](https://github.com/ShuoFeng-n/DeskTodo/releases/latest/download/DeskTodo-Setup.exe) and double-click the installer. Close the previous version before upgrading. The interface is in Chinese.

</details>

<p align="center">
  <a href="https://github.com/ShuoFeng-n/DeskTodo/releases">版本记录</a> · <a href="LICENSE">MIT License</a>
</p>
