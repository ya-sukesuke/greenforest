// admin.js
const loginSection = document.getElementById('loginSection');
const dashboardSection = document.getElementById('dashboardSection');
const passwordInput = document.getElementById('passwordInput');
const loginBtn = document.getElementById('loginBtn');
const errorMessage = document.getElementById('errorMessage');
const logoutBtn = document.getElementById('logoutBtn');

// ログイン状態のチェック
function checkLoginState() {
    if (sessionStorage.getItem(ADMIN_PASSWORD_KEY)) {
        loginSection.classList.add('hidden');
        dashboardSection.classList.remove('hidden');
    } else {
        loginSection.classList.remove('hidden');
        dashboardSection.classList.add('hidden');
    }
}

// エラー表示
function showLoginError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
}

// ログイン処理（パスワードの確認はサーバーが行う）
async function handleLogin() {
    const password = passwordInput.value;
    if (!password || loginBtn.disabled) return;

    errorMessage.classList.add('hidden');
    loginBtn.disabled = true;
    loginBtn.textContent = '確認中...（最大1分ほど）';

    try {
        const res = await fetch(API_BASE + '/admin/login', {
            method: 'POST',
            headers: adminHeaders(password)
        });

        if (res.ok) {
            sessionStorage.setItem(ADMIN_PASSWORD_KEY, password);
            passwordInput.value = '';
            checkLoginState();
        } else if (res.status === 401) {
            showLoginError('パスワードが正しくありません。');
        } else if (res.status === 503) {
            showLoginError('サーバーに管理者パスワードが設定されていないか、起動中です。');
        } else {
            showLoginError('サーバーエラーが発生しました。');
        }
    } catch (e) {
        showLoginError('サーバーに接続できませんでした。少し待ってからもう一度お試しください。');
    } finally {
        loginBtn.disabled = false;
        loginBtn.textContent = 'ログイン';
    }
}

// ログアウト処理
function handleLogout() {
    sessionStorage.removeItem(ADMIN_PASSWORD_KEY);
    checkLoginState();
}

loginBtn.addEventListener('click', handleLogin);
passwordInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        handleLogin();
    }
});

logoutBtn.addEventListener('click', handleLogout);

// 初期チェック
checkLoginState();
