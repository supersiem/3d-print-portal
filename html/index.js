import { user } from './local.js';
import { redirectToLogin } from './generic.js';

// check of er userdata in local storage staat
const currentUser = user.getUser();

if (currentUser.authToken) {
    if (currentUser.authToken.expiresUnix && currentUser.authToken.expiresUnix > Math.floor(Date.now() / 1000)) {
        // token is nog geldig
        console.log('User is logged in:', currentUser);
    } else {
        // token is verlopen
        console.log('Auth token has expired. Logging out user.');
        user.logout();
        redirectToLogin(window.location.href);
    }
} else {
    // geen token gevonden, gebruiker is niet ingelogd
    console.log('No auth token found. User is not logged in.');
    redirectToLogin(window.location.href);
}
