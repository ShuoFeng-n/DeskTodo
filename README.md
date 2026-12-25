# 每周任务代办 · Weekly Todo Widget

把待办放在 Windows 桌面的一角。输入任务后按 **Enter** 添加，勾选后任务会移到下方的「已完成」。拖动标题可以移动窗口，拖动边缘或四角可以调整大小。

[安装与更新](#安装与更新) · [使用方法](#使用方法) · [English](#english) · [MIT](LICENSE)

<p align="center">
  <img src="assets/preview.png" width="390" alt="深色桌面组件，顶部是添加任务输入框，下方是五条待办和两条已完成的示例任务">
</p>

## 安装与更新

适用于 Windows 10 和 11。打开 PowerShell，运行下面的命令。更新前请先关闭组件。

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -Command "irm https://raw.githubusercontent.com/ShuoFeng-n/meizhou-renwu-daiban-weekly-todo-widget/main/install.ps1 | iex"
```

安装脚本会下载当前主分支，在 `%LOCALAPPDATA%\Programs\WeeklyTodoWidget` 安装依赖，创建桌面快捷方式并启动组件。如果缺少 Node.js 或 npm，脚本会尝试通过 winget 安装 Node.js LTS。

从旧版升级后，原来的周一到周日任务会合并显示在单列清单里。组件沿用原来的本地存储，保留任务文字和完成状态。首次使用会显示几条可编辑的示例任务。

## 使用方法

| 想做什么 | 怎么操作 |
| --- | --- |
| 添加任务 | 在顶部输入内容，按 Enter 或点击 ＋。 |
| 编辑或删除 | 双击文字即可编辑，修改会自动保存。鼠标移到任务上也会显示铅笔和 ×。 |
| 完成或恢复 | 勾选左侧方框，取消勾选即可移回待办。点击「已完成」可折叠列表。 |
| 调整顺序 | 在待办或已完成列表内，把一条任务拖到另一条上，两者会交换位置。 |
| 调整窗口 | 拖动标题区移动，拖动边缘或四角缩放。右上角的 ··· 可以置顶或最小化，× 关闭窗口。 |
| 导出 | 点击 ··· → 导出任务，按星期分组的纯文本会复制到剪贴板。新任务按添加当天的星期归组。 |

任务通过 Electron 的 `localStorage` 保存在本机。点击「清除已完成」会直接移除已勾选的任务。「清空任务」会在确认后删除全部任务。组件没有回收站，需要留存时请先导出并粘贴到文件中。

## 从源码运行

安装 Git 和 Node.js LTS（含 npm）后，在 PowerShell 中运行以下命令。

```powershell
git clone https://github.com/ShuoFeng-n/meizhou-renwu-daiban-weekly-todo-widget.git
cd meizhou-renwu-daiban-weekly-todo-widget
npm.cmd ci --prefix weekly-widget
npm.cmd start --prefix weekly-widget
```

页面与任务逻辑在 [weekly-todo.html](weekly-todo.html)，窗口配置在 [main.js](weekly-widget/main.js)。在项目根目录运行 `.\install-desktop-shortcut.ps1` 可以为本地源码创建快捷方式。

## 卸载

通过安装脚本安装的用户可以运行下面的命令。卸载会移除默认安装目录及对应的快捷方式，本机应用数据可能仍会保留。

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -Command "irm https://raw.githubusercontent.com/ShuoFeng-n/meizhou-renwu-daiban-weekly-todo-widget/main/uninstall.ps1 | iex"
```

## English

Weekly Todo Widget is a compact Windows 10/11 desktop checklist built with HTML and Electron. The interface is in Chinese. The new single-column view brings your existing weekday lists together and keeps completed tasks in a collapsible section.

**Install or update.** Close any running instance, then run the [PowerShell install command](#安装与更新). The installer downloads the main branch, installs dependencies, creates a desktop shortcut and launches the widget. If Node.js or npm is missing, it tries to install Node.js LTS with winget. For development, follow the [source setup commands](#从源码运行) with Git and Node.js LTS installed.

- Press **Enter** to add a task. Double-click its text to edit. Changes save automatically.
- Check a task to move it to **已完成** (Completed), or uncheck it to bring it back. Drag one task onto another in the same section to swap them.
- Drag the header to move the window. Pull any edge or corner to resize it. Open **···** to pin, minimize or export the list.
- **导出任务** copies a weekday-grouped list to the clipboard. Paste it into a file to keep a copy. **清除已完成** removes all completed tasks immediately. **清空任务** asks for confirmation before clearing every task.

Tasks are stored locally in Electron's `localStorage`. The widget has no recycle bin. The [uninstall command](#卸载) removes the default installation and its shortcut. Local app data may remain.

Released under the [MIT License](LICENSE).
