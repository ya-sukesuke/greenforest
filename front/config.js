// APIサーバー(Render)の接続先。
// GitHub Pagesで開いたときはRenderへ、Renderやローカルで開いたときは同じサーバーへ接続する。
const API_BASE = location.hostname.endsWith("github.io")
    ? "https://greenforest.onrender.com"
    : "";
