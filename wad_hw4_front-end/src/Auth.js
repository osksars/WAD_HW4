export default {
    user: { authenticated: false },
    authenticated: function () {
        return fetch("http://localhost:3000/auth/authenticate", {
            credentials: 'include'
        })
            .then((response) => response.json())
            .then((data) => {
                this.user.authenticated = data.authenticated;
                return this.user.authenticated;
            })
            .catch((e) => {
                console.log("error authenticating");
                return false;
            });
    }
}