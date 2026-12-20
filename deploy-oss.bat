@echo off
chcp 65001 >nul
setlocal EnableExtensions

rem ==========================================
rem 一键上传并更新到阿里云 OSS
rem 用法：
rem   1. 确保电脑已安装并配置 ossutil（ossutil config）
rem   2. 把下面的 BUCKET 改成你的 Bucket（默认按 fix-oss-mime.sh 里的 oss://ywweb）
rem   3. 双击运行即可
rem ==========================================

set "BUCKET=oss://ywweb"

rem 切换执行目录到脚本所在的工作区
cd /d "%~dp0"
if not exist "public\index.html" if exist "yw\public\index.html" cd /d "%~dp0yw"
set "PUBDIR=%CD%\public"

if not exist "%PUBDIR%\index.html" (
  echo 未找到 public\index.html，请把本脚本放在工作区（项目根目录）或将其上级目录中。
  pause
  exit /b 1
)

where ossutil >nul 2>nul
if errorlevel 1 (
  echo 未找到 ossutil 命令，请先安装并执行 ossutil config 配置 AccessKey。
  pause
  exit /b 1
)

echo ==========================================
echo 工作目录：%CD%
echo 目标 Bucket：%BUCKET%
echo ==========================================

pushd "%PUBDIR%"
for %%F in (index.html styles.css app.js questions.js words.js single.html data.js) do (
  if exist "%%F" (
    echo 上传 %%F ...
    ossutil cp "%%F" "%BUCKET%/" -f
    if errorlevel 1 goto err
  )
)
if exist "assets" (
  echo 上传 assets ...
  ossutil cp -r "assets" "%BUCKET%/assets" -f
  if errorlevel 1 goto err
)
popd

echo.
echo 修正 Content-Type ...
ossutil set-meta "%BUCKET%/" "Content-Type:text/html;charset=utf-8" --update -r -f --include "*.html"
if errorlevel 1 goto err
ossutil set-meta "%BUCKET%/" "Content-Type:text/css;charset=utf-8" --update -r -f --include "*.css"
if errorlevel 1 goto err
ossutil set-meta "%BUCKET%/" "Content-Type:application/javascript;charset=utf-8" --update -r -f --include "*.js"
if errorlevel 1 goto err
ossutil set-meta "%BUCKET%/" "Content-Type:image/jpeg" --update -r -f --include "*.jpg"
if errorlevel 1 goto err
ossutil set-meta "%BUCKET%/" "Content-Type:image/png" --update -r -f --include "*.png"
if errorlevel 1 goto err

echo.
echo 上传并更新完成！
echo 提示：如果使用了 CDN，请刷新 CDN 缓存，并在浏览器按 Ctrl+F5 强制刷新。
echo 提示：如果要用多文件版作为主页，请确认 OSS 静态页面默认首页设置为 index.html。
pause
exit /b 0

:err
popd 2>nul
echo.
echo 上传失败，请检查 ossutil 配置、Bucket 名称、网络和权限。
pause
exit /b 1
