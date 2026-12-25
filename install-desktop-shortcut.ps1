$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$widgetDir = Join-Path $root "weekly-widget"
$electron = Join-Path $widgetDir "node_modules\electron\dist\electron.exe"

if (-not (Test-Path $electron)) {
  Write-Host "Installing dependencies..."
  npm.cmd install --prefix $widgetDir
  if ($LASTEXITCODE -ne 0) { throw "Could not install Electron dependencies." }
  node (Join-Path $widgetDir "node_modules\electron\install.js")
  if ($LASTEXITCODE -ne 0) { throw "Could not download Electron." }
}

$desktop = [Environment]::GetFolderPath("Desktop")
$linkPath = Join-Path $desktop "每周任务代办-桌面小组件.lnk"
$wsh = New-Object -ComObject WScript.Shell
$link = $wsh.CreateShortcut($linkPath)
$link.TargetPath = $electron
$link.Arguments = "`"$widgetDir`""
$link.WorkingDirectory = $widgetDir
$link.IconLocation = "$electron,0"
$link.Description = "打开每周任务代办桌面小组件"
$link.Save()

Write-Host "Shortcut created: $linkPath"
