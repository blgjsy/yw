@echo off
chcp 65001 >nul
setlocal

rem 用法：
rem   1. 先安装并配置 ossutil（ossutil config）
rem   2. 把下面的 BUCKET 改成你的 Bucket，例如 oss://my-bucket
rem   3. 双击运行本文件，或命令行执行 fix-oss-mime.bat
rem 说明：MT管理器上传后 Content-Type 会变成 */*，运行本脚本可一键修正为正确类型。

set "BUCKET=oss://ywweb"

echo 修复 HTML ...
ossutil set-meta "%BUCKET%/" "Content-Type:text/html;charset=utf-8" --update -r -f --include "*.html"
if errorlevel 1 goto err
echo 修复 CSS ...
ossutil set-meta "%BUCKET%/" "Content-Type:text/css;charset=utf-8" --update -r -f --include "*.css"
if errorlevel 1 goto err
echo 修复 JS ...
ossutil set-meta "%BUCKET%/" "Content-Type:application/javascript;charset=utf-8" --update -r -f --include "*.js"
if errorlevel 1 goto err
echo 修复 JPG ...
ossutil set-meta "%BUCKET%/" "Content-Type:image/jpeg" --update -r -f --include "*.jpg"
if errorlevel 1 goto err
echo 修复 PNG ...
ossutil set-meta "%BUCKET%/" "Content-Type:image/png" --update -r -f --include "*.png"
if errorlevel 1 goto err
echo.
echo 全部完成。若使用了 CDN，请刷新 CDN 缓存并用 Ctrl+F5 强制刷新浏览器。
pause
exit /b 0

:err
echo.
echo 执行失败，请检查 ossutil 是否已安装并配置，或 BUCKET 是否填写正确。
pause
exit /b 1
