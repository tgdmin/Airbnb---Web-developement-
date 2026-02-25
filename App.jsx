import Header from "./components/Header"
import Content from "./components/Content"
import Data from "./data"
import React from "react"
import Login from "./components/Login"
import Register from "./components/Register"

export default function App() {
    const contentEl = Data.map((dataEl) => {
        return (
            <Content
                key={dataEl.id}
                {...dataEl}
            />
        );
    });

    const [loginPage, setLoginPage] = React.useState("main")
    function toggleLoginPage() {
        if (loginPage === "main" || loginPage === "register") {
            setLoginPage(prevLoginPage => "login") 
        } else if (loginPage === "login") {
            setLoginPage(prevLoginPage => "register") 
        } 
    }

    return(
        <>
            <Header loginPage = {loginPage} toggleLoginPage = {toggleLoginPage}/>
            {loginPage === "main" && <div id="content">
                <div className="title">
                    <h1 id="big-title">Browse anything.</h1>
                </div>
                <div className="container">
                    {contentEl}
                </div>
            </div>}

            {loginPage === "login" && <Login toggleLoginPage = {toggleLoginPage}/>}
            {loginPage === "register" && <Register toggleLoginPage = {toggleLoginPage}/>}
        </>
    )
}
