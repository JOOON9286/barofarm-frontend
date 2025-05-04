"use client"

import { useState } from "react"
import { Link } from "react-router-dom"
import "../../styles/pages/Auth.css"

function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault()

        console.log("로그인 시도:", { email, password })

        fetch("http://localhost:8080/api/users/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ email, password }),
        })
            .then((response) => response.text())  // 텍스트로 응답 받기
            .then((text) => {
                if (text.includes("로그인 성공")) {
                    // 텍스트 응답에서 로그인 성공을 확인
                    localStorage.setItem("token", "your_token") // 실제 토큰 값 설정 필요
                    alert("로그인 성공!")
                    window.location.href = "/"  //로그인 성공시 메인화면
                } else {
                    throw new Error("로그인 실패")
                }
            })
            .catch((error) => {
                console.error("로그인 오류:", error)
                alert("로그인에 실패했습니다.")
            })
    }

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="logo-container">
                    <img src="/logo.svg" alt="BAROFARM 로고" className="logo" />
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
                        />
                    </div>
                    <button type="submit" className="auth-button">
                        로그인
                    </button>
                </form>

                <div className="auth-links">
                    <Link to="/auth/signup" className="auth-link">
                        회원가입
                    </Link>
                    <span className="divider">|</span>
                    <Link to="/auth/forgot-password" className="auth-link">
                        비밀번호 찾기
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Login
