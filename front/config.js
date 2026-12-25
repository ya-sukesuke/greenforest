// APIサーバー(Render)の接続先。
// GitHub Pagesで開いたときはRenderへ、Renderやローカルで開いたときは同じサーバーへ接続する。
const API_BASE = location.hostname.endsWith("github.io")
    ? "https://greenforest.onrender.com"
    : "";

// ログイン時に入力された管理者パスワード（このタブを閉じると消える）
const ADMIN_PASSWORD_KEY = "admin_password";

function adminHeaders(password = sessionStorage.getItem(ADMIN_PASSWORD_KEY) || "") {
    return { "X-Admin-Password": encodeURIComponent(password) };
}

// パスワードがサーバーに拒否されたら、ログイン画面へ戻す
function backToAdminLogin() {
    sessionStorage.removeItem(ADMIN_PASSWORD_KEY);
    alert("管理者パスワードが正しくありません。もう一度ログインしてください。");
    window.location.href = "admin.html";
}
