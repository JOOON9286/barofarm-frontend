"use client"

import { useState } from "react"
import { Link } from "react-router-dom"
import "../../styles/pages/Auth.css"

function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [isLoading, setIsLoading] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        setIsLoading(true)

        fetch("http://localhost:8080/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ email, password }),
        })
            .then((response) => {
                if (!response.ok) {
                    throw new Error("로그인 실패: " + response.statusText)
                }
                return response.json()
            })
            .then((data) => {
                if (data.accessToken) {
                    localStorage.setItem("accessToken", data.accessToken)
                    localStorage.setItem("refreshToken", data.refreshToken)

                    const userName = data.name || data.userName || data.username
                    if (userName) {
                        localStorage.setItem("userName", userName)
                        alert(`${userName}님, 환영합니다!`)
                    }


                    const payload = JSON.parse(atob(data.accessToken.split(".")[1]))
                    const role = payload.role
                    console.log("role:", role)

                    setIsLoading(false)

                    if (role === "ROLE_FARMER") {
                        window.location.href = "/farmer"
                    } else {
                        window.location.href = "/"
                    }
                } else {
                    alert("로그인 실패: accessToken이 없습니다.")
                    setIsLoading(false)
                }
            })
            .catch((error) => {
                console.error("로그인 오류:", error)
                alert("로그인에 실패했습니다.")
                setIsLoading(false)
            })
    }

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="logo-container">
                    <Link to="/">
                        <img src="/logo.svg" alt="BAROFARM 로고" className="logo" />
                    </Link>
                </div>

                <h2 className="auth-title">로그인</h2>

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-group">
                        <input
                            type="email"
                            placeholder="이메일을 입력하세요"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="form-input"
                            disabled={isLoading}
                        />
                    </div>
                    <div className="form-group">
                        <input
                            type="password"
                            placeholder="비밀번호를 입력하세요"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="form-input"
                            disabled={isLoading}
                        />
                    </div>
                    <button type="submit" className="auth-button" disabled={isLoading}>
                        {isLoading ? "로그인 중..." : "로그인"}
                    </button>
                </form>

                <div className="auth-links">
                    <Link to="/auth/signup" className="auth-link">회원가입</Link>
                    <span className="divider">|</span>
                    <Link to="/auth/forgot-password" className="auth-link">비밀번호 찾기</Link>
                </div>
            </div>
        </div>
    )
}

export default Login
