"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import "../../styles/pages/Auth.css"

function Signup() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [name, setName] = useState("")
    const [phone, setPhone] = useState("")
    const [postcode, setPostcode] = useState("")
    const [address, setAddress] = useState("")
    const [detailAddress, setDetailAddress] = useState("")

    // 다음 우편번호 스크립트 로드
    useEffect(() => {
        const script = document.createElement("script")
        script.src = "//t1.daumcdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js"
        script.async = true
        document.body.appendChild(script)

        return () => {
            document.body.removeChild(script)
        }
    }, [])

    // 우편번호 검색 함수
    const handlePostcodeSearch = () => {
        new window.daum.Postcode({
            oncomplete: (data) => {
                // 우편번호와 주소 정보를 해당 필드에 넣는다.
                setPostcode(data.zonecode)
                setAddress(data.address)
                // 상세주소 필드로 포커스 이동
                document.getElementById("detailAddress").focus()
            },
        }).open()
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        if (password !== confirmPassword) {
            alert("비밀번호가 일치하지 않습니다.")
            return
        }

        // 주소 정보를 하나의 문자열로 합치기
        const fullAddress = `(${postcode}) ${address} ${detailAddress}`.trim()

        const signupData = {
            email,
            password,
            name,
            phone,
            address: fullAddress,
        }

        console.log("회원가입 시도:", signupData)

        fetch("http://localhost:8080/api/auth/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(signupData),
        })
            .then((response) => {
                if (response.ok) {
                    alert("회원가입이 완료되었습니다. 로그인 페이지로 이동합니다.")
                    window.location.href = "/auth/login"
                } else {
                    return response.json().then((data) => {
                        throw new Error(data.message || "회원가입 실패")
                    })
                }
            })
            .catch((error) => {
                console.error("회원가입 오류:", error)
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

                    {/* 주소 입력 필드 추가 */}
                    <div className="form-group address-group">
                        <div className="postcode-container">
                            <input
                                type="text"
                                placeholder="우편번호"
                                value={postcode}
                                readOnly
                                className="form-input postcode-input"
                            />
                            <button type="button" onClick={handlePostcodeSearch} className="postcode-button">
                                우편번호 검색
                            </button>
                        </div>
                    </div>
                    <div className="form-group">
                        <input type="text" placeholder="주소" value={address} readOnly className="form-input" />
                    </div>
                    <div className="form-group">
                        <input
                            id="detailAddress"
                            type="text"
                            placeholder="상세주소를 입력하세요"
                            value={detailAddress}
                            onChange={(e) => setDetailAddress(e.target.value)}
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
