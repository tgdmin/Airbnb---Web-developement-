export default function Login(props) {
    function submitLogin(formData) {
        const email = formData.get("email")
        const password = formData.get("password")
        console.log(email)
        console.log(password)
    }
    return(
        <form action={submitLogin} className="login-field">
                <h1 id="login-title">Login</h1>
                    <div id="login-input-container">
                        <input type="text" name="email" id="login-input" placeholder="your@email.com"/>
                        <input type="password" name="password" id="login-input" placeholder="password"/>
                    </div>
                    <button id="login-btn-2">Login</button>
                <h4 id="login-text-1">Don't have an account yet? <a id="register-text-1" onClick={props.toggleLoginPage}>Resgister now</a></h4>
        </form>
    )
}