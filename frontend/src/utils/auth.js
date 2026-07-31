export function saveToken(token) {

    localStorage.setItem(
        "token",
        token
    );

}


export function getToken() {

    return localStorage.getItem("token");

}


export function isAuthenticated() {

    return getToken() !== null;

}


export function logout() {

    localStorage.removeItem("token");

}