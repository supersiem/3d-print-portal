export const user = {
    getUser: () => {
        return {
            name: localStorage.getItem('userName') || undefined,
            email: localStorage.getItem('userEmail') || undefined,
            isAdmin: localStorage.getItem('userIsAdmin') === 'true' || false,
            weburl: localStorage.getItem('userWeburl') || undefined,
            authToken: {
                token: localStorage.getItem('authToken') || undefined,
                expiresUnix: parseInt(localStorage.getItem('authTokenExpires')) || undefined,
            },
        };
    },
    setUser: (name, email, isAdmin, weburl) => {
        localStorage.setItem('userName', name);
        localStorage.setItem('userEmail', email);
        localStorage.setItem('userIsAdmin', isAdmin);
        localStorage.setItem('userWeburl', weburl);
    },
    setAuthToken: (token, expiresUnix) => {
        localStorage.setItem('authToken', token);
        localStorage.setItem('authTokenExpires', expiresUnix.toString());
    },
    logout: () => {
        localStorage.removeItem('userName');
        localStorage.removeItem('userEmail');
        localStorage.removeItem('userIsAdmin');
        localStorage.removeItem('userWeburl');
        localStorage.removeItem('authToken');
        localStorage.removeItem('authTokenExpires');
    }
}