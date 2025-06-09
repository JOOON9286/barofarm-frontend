"use client"

import { useState, useEffect, useRef } from "react"
import { useLocation, Link, useNavigate } from "react-router-dom"
import "../../styles/components/layout/Header.css"
import { getLocalCartCount } from "../../utils/cartUtils"
import { useCustomAlert } from "../../hooks/useCustomAlert"
import CustomAlert from "../common/CustomAlert"

const Header = () => {
    const [searchTerm, setSearchTerm] = useState("")
    const [isLoggedIn, setIsLoggedIn] = useState(false)
    const [userName, setUserName] = useState("")
    const [showDropdown, setShowDropdown] = useState(false)
    const dropdownRef = useRef(null)
    const location = useLocation()
    const navigate = useNavigate()
    const [cartCount, setCartCount] = useState(0)

    // 커스텀 알럿 훅 사용
    const { alertState, showConfirm, hideAlert } = useCustomAlert()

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

    useEffect(() => {
        // 장바구니 아이템 개수 업데이트
        const updateCartCount = () => {
            const count = getLocalCartCount()
            setCartCount(count)
        }

        updateCartCount()

        // 로컬 스토리지 변경 감지
        const handleStorageChange = () => {
            updateCartCount()
        }

        window.addEventListener("storage", handleStorageChange)

        // 1초마다 장바구니 개수 확인 (다른 탭에서 변경 감지를 위해)
        const interval = setInterval(updateCartCount, 1000)

        return () => {
            window.removeEventListener("storage", handleStorageChange)
            clearInterval(interval)
        }
    }, [])

    const handleSearch = (e) => {
        e.preventDefault()
        if (searchTerm.trim()) {
            // 검색어가 있을 경우에만 검색 결과 페이지로 이동
            navigate(`/search?q=${encodeURIComponent(searchTerm.trim())}`)
            setSearchTerm("") // 검색 후 검색창 비우기
        } else {
            // 검색어가 없을 경우 알림
            alert("검색어를 입력해주세요.")
        }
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

    // 비로그인 사용자가 찜하기 클릭 시 처리 - 커스텀 알럿 사용
    const handleWishlistClick = (e) => {
        e.preventDefault()
        showConfirm(
            "로그인하셔야 찜 서비스를 이용하실 수 있습니다.\n로그인 페이지로 이동하시겠습니까?",
            () => {
                window.location.href = "/auth/login"
            },
            "로그인 필요",
        )
    }

    return (
        <>
            <header className="header">
                <div className="header-container">
                    <div className="logo">
                        <Link to={isFarmer ? "/farmer" : "/"}>
                            <img src="/logo.svg" alt="바로팜 로고" className="logo-icon" />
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
                        <div className="icon-group">
                            {/* 사용자 아이콘 - 로그인/로그아웃/마이페이지 */}
                            <div className="user-icon-wrapper" ref={dropdownRef}>
                                <svg
                                    className="header-icon user-icon"
                                    onClick={() => setShowDropdown(!showDropdown)}
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                    <circle cx="12" cy="7" r="4" />
                                </svg>

                                {showDropdown && (
                                    <div className="user-dropdown">
                                        {isLoggedIn ? (
                                            <ul>
                                                <li>
                                                    <Link to="/mypage" onClick={() => setShowDropdown(false)}>
                                                        {userName}님의 마이페이지
                                                    </Link>
                                                </li>
                                                <li>
                                                    <button onClick={handleLogout} className="dropdown-logout-btn">
                                                        로그아웃
                                                    </button>
                                                </li>
                                            </ul>
                                        ) : (
                                            <ul>
                                                <li>
                                                    <Link to="/auth/login" onClick={() => setShowDropdown(false)}>
                                                        로그인/회원가입
                                                    </Link>
                                                </li>
                                            </ul>
                                        )}
                                    </div>
                                )}
                            </div>

                            {/* 찜하기 아이콘 - 항상 표시 */}
                            {isLoggedIn ? (
                                <Link to="/mypage?tab=wishlist" className="icon-wrapper">
                                    <svg
                                        className="header-icon heart-icon"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                    >
                                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                                    </svg>
                                </Link>
                            ) : (
                                <div className="icon-wrapper" onClick={handleWishlistClick}>
                                    <svg
                                        className="header-icon heart-icon"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                    >
                                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                                    </svg>
                                </div>
                            )}

                            {/* 장바구니 아이콘 */}
                            <Link to="/cart" className="icon-wrapper cart-icon-wrapper">
                                <svg
                                    className="header-icon cart-icon"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                >
                                    <circle cx="8" cy="21" r="1" />
                                    <circle cx="19" cy="21" r="1" />
                                    <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57L20.05 7H5.12" />
                                </svg>
                                {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                            </Link>
                        </div>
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

            {/* 커스텀 알럿 컴포넌트 - alertState 연결 */}
            <CustomAlert
                isOpen={alertState.isOpen}
                onClose={hideAlert}
                title={alertState.title}
                message={alertState.message}
                type={alertState.type}
                showCancel={alertState.showCancel}
                confirmText={alertState.confirmText}
                cancelText={alertState.cancelText}
                onConfirm={alertState.onConfirm}
                onCancel={alertState.onCancel}
            />
        </>
    )
}

export default Header
