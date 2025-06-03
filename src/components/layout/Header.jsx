"use client"

import { useState, useEffect, useRef } from "react"
import { useLocation, Link } from "react-router-dom"
import { FaBell } from "react-icons/fa"
import "../../styles/components/layout/Header.css"

const Header = () => {
    const [searchTerm, setSearchTerm] = useState("")
    const [isLoggedIn, setIsLoggedIn] = useState(false)
    const [userName, setUserName] = useState("")
    const [showDropdown, setShowDropdown] = useState(false)
    const dropdownRef = useRef(null)
    const location = useLocation()

    //나중엔 로그인 유저 정보에서 가져오도록 수정해야 함
    const isFarmer = location.pathname.startsWith("/farmer")

    useEffect(() => {
        // 로컬 스토리지에서 토큰 확인 (accessToken으로 변경)
        const token = localStorage.getItem("accessToken")

        if (token) {
            setIsLoggedIn(true)

            // 사용자 정보 가져오기
            // 1. 로컬 스토리지에 저장된 사용자 이름이 있는 경우
            const storedUserName = localStorage.getItem("userName")
            if (storedUserName) {
                setUserName(storedUserName)
                console.log("로컬 스토리지에서 사용자 이름을 가져왔습니다:", storedUserName)
            } else {
                // 2. JWT 토큰에서 정보 추출
                try {
                    const payload = JSON.parse(atob(token.split(".")[1]))
                    const extractedName = payload.name || payload.userName || payload.username
                    setUserName(extractedName)
                } catch (error) {
                    console.error("토큰에서 사용자 정보를 추출할 수 없습니다:", error)
                }
            }
        } else {
            console.log("토큰이 없습니다. 로그인 상태가 아닙니다.")
        }
    }, [location])

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setShowDropdown(false)
            }
        }
        document.addEventListener("mousedown", handleClickOutside)
        return () => {
            document.removeEventListener("mousedown", handleClickOutside)
        }
    }, [])

    const handleSearch = (e) => {
        e.preventDefault()
        console.log("검색어:", searchTerm)
    }

    // 백엔드 API 호출 없이 클라이언트 측에서만 로그아웃 처리
    const handleLogout = () => {
        // 1. 로컬 스토리지에서 모든 인증 관련 데이터 제거
        localStorage.removeItem("accessToken")
        localStorage.removeItem("refreshToken")
        localStorage.removeItem("userName")

        // 2. 애플리케이션 상태 초기화
        setIsLoggedIn(false)
        setUserName("")

        // 3. 로그아웃 메시지 표시 (선택사항)
        console.log("로그아웃 되었습니다.")

        // 4. 홈페이지로 리다이렉트 (필요한 경우 주석 해제)
        window.location.href = "/"

        // 또는 간단한 알림 표시 (선택사항)
        alert("로그아웃 되었습니다.")
    }

    return (
        <header className="header">
            <div className="header-container">
                <div className="logo">
                    <Link to={isFarmer ? "/farmer" : "/"}>
                        <img src="/logo.svg" alt="장바구니 아이콘" className="logo-icon" />
                    </Link>
                </div>

                {!isFarmer && (
                    <form className="search-form" onSubmit={handleSearch}>
                        <input
                            type="text"
                            placeholder="신선한 로컬푸드 농산물을 검색해보세요"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <button type="submit">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <circle cx="11" cy="11" r="8"></circle>
                                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                            </svg>
                        </button>
                    </form>
                )}

                <div className="user-area">
                    {isLoggedIn ? (
                        <div className="user-menu-group">
                            <div className="welcome-message">
                                <Link to="/mypage" className="user-name-link">
                                    <span>{userName}님</span>
                                </Link>
                                <button onClick={handleLogout} className="logout-btn">
                                    로그아웃
                                </button>
                            </div>

                            <div className="notification-wrapper" ref={dropdownRef}>
                                <FaBell
                                    className="notification-icon"
                                    onClick={() => setShowDropdown(!showDropdown)}
                                />
                                {showDropdown && (
                                    <div className="notification-dropdown">
                                        <ul>
                                            <li> 새 주문이 도착했어요!</li>
                                            <li> 리뷰가 등록되었어요</li>
                                            <li> 정산이 완료되었어요</li>
                                        </ul>
                                    </div>
                                )}
                            </div>
                        </div>
                    ) : (
                        <div className="login-button">
                            <Link to="/login">로그인/회원가입</Link>
                        </div>
                    )}
                </div>
            </div>

            <nav className="main-nav">
                <ul>
                    {!isFarmer ? (
                        <>
                            <li className={location.pathname === "/category" ? "active" : ""}>
                                <Link to="/category">카테고리</Link>
                            </li>
                            <li className={location.pathname === "/about" ? "active" : ""}>
                                <Link to="/about">로컬푸드란?</Link>
                            </li>
                            <li className={location.pathname === "/market" ? "active" : ""}>
                                <Link to="/market">로컬푸드 매장 찾기</Link>
                            </li>
                            <li className={location.pathname === "/subscription" ? "active" : ""}>
                                <Link to="/subscription">정기구독</Link>
                            </li>
                            <li className={location.pathname === "/b2b" ? "active" : ""}>
                                <Link to="/b2b">B2B 거래상담</Link>
                            </li>
                        </>
                    ) : (
                        <>
                            <li className={location.pathname === "/farmer/product" ? "active" : ""}>
                                <Link to="/farmer/product">상품 등록</Link>
                            </li>
                            <li className={location.pathname === "/farmer/sales/history" ? "active" : ""}>
                                <Link to="/farmer/sales/history">판매 내역</Link>
                            </li>
                            <li className={location.pathname === "/farmer/settlement" ? "active" : ""}>
                                <Link to="/farmer/settlement">정산 내역</Link>
                            </li>
                            <li className={location.pathname === "/farmer/profile" ? "active" : ""}>
                                <Link to="/farmer/profile">내 정보 </Link>
                            </li>
                        </>
                    )}
                </ul>
            </nav>
        </header>
    )
}

export default Header