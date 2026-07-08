// src/api/tokenService.js
const TOKEN_KEY = "accessToken";
const REFRESH_KEY = "refreshToken";

export const tokenService = {
    getLocalAccessToken() {
        return localStorage.getItem(TOKEN_KEY);
    },
    getLocalRefreshToken() {
        return localStorage.getItem(REFRESH_KEY);
    },
    updateLocalAccessToken(token) {
        localStorage.setItem(TOKEN_KEY, token);
    },
    setTokens({ accessToken, refreshToken }) {
        localStorage.setItem(TOKEN_KEY, accessToken);
        localStorage.setItem(REFRESH_KEY, refreshToken);
    },
    clearTokens() {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(REFRESH_KEY);
    },
};
