
# 用法：
#   1. 安装并配置 ossutil（ossutil config）
#   2. 把下面 BUCKET 改成你的 Bucket，例如 oss://my-bucket
#   3. 运行：bash fix-oss-mime.sh
# 说明：MT管理器上传后 Content-Type 会变成 */*，运行本脚本可一键修正为正确类型。

BUCKET="oss://ywweb"

set -e
echo "修复 HTML ..."
ossutil set-meta "${BUCKET}/" "Content-Type:text/html;charset=utf-8" --update -r -f --include "*.html"
echo "修复 CSS ..."
ossutil set-meta "${BUCKET}/" "Content-Type:text/css;charset=utf-8" --update -r -f --include "*.css"
echo "修复 JS ..."
ossutil set-meta "${BUCKET}/" "Content-Type:application/javascript;charset=utf-8" --update -r -f --include "*.js"
echo "修复 JPG ..."
ossutil set-meta "${BUCKET}/" "Content-Type:image/jpeg" --update -r -f --include "*.jpg"
echo "修复 PNG ..."
ossutil set-meta "${BUCKET}/" "Content-Type:image/png" --update -r -f --include "*.png"
echo "全部完成。若使用了 CDN，请刷新 CDN 缓存并用 Ctrl+F5 强制刷新浏览器。"
