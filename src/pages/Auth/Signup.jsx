"use client"

import { useState } from "react"
import { Link } from "react-router-dom"
import "../../styles/pages/Auth.css"

function Signup() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [name, setName] = useState("")
    const [phone, setPhone] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault()

        if (password !== confirmPassword) {
            alert("비밀번호가 일치하지 않습니다.")
            return
        }

        console.log("회원가입 시도:", { email, password, name, phone })

        fetch('http://localhost:8080/api/users/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password, name, phone }),
        })
            .then(response => {
                if (response.ok) {
                    alert('회원가입이 완료되었습니다. 로그인 페이지로 이동합니다.')
                    window.location.href = '/auth/login'
                } else {
                    return response.json().then(data => {
                        throw new Error(data.message || '회원가입 실패')
                    })
                }
            })
            .catch(error => {
                console.error('회원가입 오류:', error)
                alert(`회원가입 실패: ${error.message}`)
            })
    }

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="logo-container">
                    <img src="/logo.svg" alt="BAROFARM 로고" className="logo" />
                </div>
                <h2 className="auth-title">회원가입</h2>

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
                    <div className="form-group">
                        <input
                            type="password"
                            placeholder="비밀번호를 다시 입력하세요"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                            className="form-input"
                        />
                    </div>
                    <div className="form-group">
                        <input
                            type="text"
                            placeholder="이름을 입력하세요"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            className="form-input"
                        />
                    </div>
                    <div className="form-group">
                        <input
                            type="tel"
                            placeholder="전화번호를 입력하세요"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            required
                            className="form-input"
                        />
                    </div>
                    <button type="submit" className="auth-button">
                        회원가입
                    </button>
                </form>

                <div className="auth-links">
                    <Link to="/auth/login" className="auth-link">
                        이미 계정이 있으신가요? 로그인하기
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Signup
