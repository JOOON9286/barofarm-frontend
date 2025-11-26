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
                console.log("로그인 응답 데이터:", data) // 응답 데이터 전체 로깅

                if (data.accessToken) {
                    // accessToken과 refreshToken 저장
                    localStorage.setItem("accessToken", data.accessToken)
                    localStorage.setItem("refreshToken", data.refreshToken)

                    // JWT 토큰에서 정보 추출
                    const payload = JSON.parse(atob(data.accessToken.split(".")[1]))
                    console.log("JWT 페이로드:", payload) // JWT 페이로드 전체 로깅

                    const role = payload.role
                    console.log("role:", role)

                    // userId 저장 (여러 소스에서 시도)
                    let userId = null

                    // 1. 백엔드 응답에서 user_id 확인 (우선순위 1)
                    if (data.user_id) {
                        userId = data.user_id
                        console.log("백엔드 응답에서 user_id 추출:", userId)
                    }
                    // 2. 백엔드 응답에서 userId 확인 (우선순위 2)
                    else if (data.userId) {
                        userId = data.userId
                        console.log("백엔드 응답에서 userId 추출:", userId)
                    }
                    // 3. 백엔드 응답에서 id 확인 (우선순위 3)
                    else if (data.id) {
                        userId = data.id
                        console.log("백엔드 응답에서 id 추출:", userId)
                    }
                    // 4. JWT 토큰에서 user_id 확인 (우선순위 4)
                    else if (payload.user_id) {
                        userId = payload.user_id
                        console.log("JWT 토큰에서 user_id 추출:", userId)
                    }
                    // 5. JWT 토큰에서 sub 확인 (우선순위 5)
                    else if (payload.sub) {
                        userId = payload.sub
                        console.log("JWT 토큰에서 sub 추출:", userId)
                    }
                    // 6. JWT 토큰에서 userId 확인 (우선순위 6)
                    else if (payload.userId) {
                        userId = payload.userId
                        console.log("JWT 토큰에서 userId 추출:", userId)
                    }
                    // 7. JWT 토큰에서 id 확인 (우선순위 7)
                    else if (payload.id) {
                        userId = payload.id
                        console.log("JWT 토큰에서 id 추출:", userId)
                    }

                    // userId가 있으면 localStorage에 저장
                    if (userId) {
                        localStorage.setItem("userId", userId)
                        console.log("userId를 localStorage에 저장했습니다:", userId)
                    } else {
                        console.warn("userId를 찾을 수 없습니다. 백엔드 응답과 JWT 토큰을 확인하세요.")
                    }

                    // 이메일 저장
                    localStorage.setItem("userEmail", email)
                    console.log("userEmail을 localStorage에 저장했습니다:", email)

                    // userName 저장 (기존 코드)
                    const userName = data.name || data.userName || data.username
                    if (userName) {
                        localStorage.setItem("userName", userName)
                        alert(`${userName}님, 환영합니다!`)
                    }

                    setIsLoading(false)

                    if (role === "ROLE_FARMER") {
                        window.location.href = "/farmer"
                    } else {
                        window.location.href = "/"
                    }
                    if (role === "ROLE_ADMIN") {
                        // 관리자일 경우 /admin 경로로 이동
                        window.location.href = "/admin"
                    } else if (role === "ROLE_FARMER") {
                        // 농부일 경우 /farmer 경로로 이동
                        window.location.href = "/farmer"
                    } else {
                        // 일반 사용자일 경우 메인 페이지로 이동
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
