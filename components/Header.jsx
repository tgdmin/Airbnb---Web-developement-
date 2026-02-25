export default function Header(props) {
    function btnName() {
        if (props.loginPage === "main") {
            return "Login"
        } else if (props.loginPage === "login") {
            return "Register"
        } else {
            return "Login"
        }
    }
    return(
        <div className="header">
            <div className="logo">
                <a href="index.html" id="logo-text">airbnb</a>
            </div>
            <div className="navigation">
                <nav id="header-nav">
                    <li id="header-li"><a href="#">Benefits</a></li>
                    <li id="header-li"><a href="#">Specifications</a></li>
                    <li id="header-li"><a href="#">How-to</a></li>
                    <li id="header-li"><a href="#">Contact Us</a></li>
                </nav>
            </div>
            <div>
                <button id="login-btn" onClick={() => {
                    props.toggleLoginPage()
                }}>{btnName()}</button>
            </div>
        </div>
    )
}

