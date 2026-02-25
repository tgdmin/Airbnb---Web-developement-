export default function Register(props) {
    function submitRegister(formData) {
        const name = formData.get("name")
        const email = formData.get("email")
        const password = formData.get("password")
        console.log(name)
        console.log(email)
        console.log(password)
    }

    return (
        <form action={submitRegister} className="register-field">
            <h1 id="register-title">Register</h1>
            <div id="register-input-container">
                <input type="text" name="name" id="register-input" placeholder="Steve Jobs"/>
                <input type="email" name="email" id="register-input" placeholder="your@email.com"/>
                <input type="password" name="password" id="register-input" placeholder="password"/>
            </div>

            <button id="register-btn-2">Register</button>
            <h4 id="register-text-2">Already a member? <a id="login-text-2" onClick={props.toggleLoginPage}>Login now</a></h4>
        </form>
    )
}
