
export function redirectToLogin(callbackUrl) {
    const loginUrl = new URL('/login.html', window.location.origin);
    if (callbackUrl) {
        loginUrl.searchParams.set('callback', callbackUrl);
    }
    window.location.href = loginUrl.toString();
}