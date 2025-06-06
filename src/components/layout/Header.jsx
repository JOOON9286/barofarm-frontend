"use client"

import { useState, useEffect, useRef } from "react"
import { useLocation, Link } from "react-router-dom"
import { FaBell, FaShoppingCart } from "react-icons/fa"
import Cookies from "js-cookie"
import "../../styles/components/layout/Header.css"

const Header = () => {
    const [searchTerm, setSearchTerm] = useState("")
    const [isLoggedIn, setIsLoggedIn] = useState(false)
    const [userName, setUserName] = useState("")
    const [showDropdown, setShowDropdown] = useState(false)
    const [cartCount, setCartCount] = useState(0)
    const dropdownRef = useRef(null)
    const location = useLocation()
    const isFarmer = location.pathname.startsWith("/farmer")

    // 로그인 여부와 사용자 이름 가져오기
    useEffect(() => {
        const token = localStorage.getItem("accessToken")
        if (token) {
            setIsLoggedIn(true)

            const storedUserName = localStorage.getItem("userName")
            if (storedUserName) {
                setUserName(storedUserName)
            } else {
                try {
                    const payload = JSON.parse(atob(token.split(".")[1]))
                    const extractedName = payload.name || payload.userName || payload.username
                    setUserName(extractedName)
                } catch (error) {
                    console.error("토큰에서 사용자 정보를 추출할 수 없습니다:", error)
                }
            }
        } else {
            setIsLoggedIn(false)
        }
    }, [location])

    // 장바구니 수량 계산
    useEffect(() => {
        const storedCart = Cookies.get("cart")
        if (storedCart) {
            try {
                const parsed = JSON.parse(storedCart)
                setCartCount(parsed.length)
            } catch (e) {
                console.error("장바구니 쿠키 파싱 오류", e)
            }
        } else {
            setCartCount(0)
        }
    }, [location])

    // 외부 클릭 시 드롭다운 닫기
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

    // 로그아웃
    const handleLogout = () => {
        localStorage.removeItem("accessToken")
        localStorage.removeItem("refreshToken")
        localStorage.removeItem("userName")
        setIsLoggedIn(false)
        setUserName("")
        alert("로그아웃 되었습니다.")
        window.location.href = "/"
    }

    // 검색
    const handleSearch = (e) => {
        e.preventDefault()
        console.log("검색어:", searchTerm)
    }

    return (
        <header className="header">
            <div className="header-container">
                <div className="logo">
                    <Link to={isFarmer ? "/farmer" : "/"}>
                        <img src="/logo.svg" alt="로고" className="logo-icon" />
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
                                <circle cx="11" cy="11" r="8" />
                                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                        </button>
                    </form>
                )}

                <div className="user-area">
                    <div className="user-menu-group">
                        {/* 장바구니 아이콘은 항상 표시 */}
                        <Link to="/cart" className="cart-icon-link">
                            <div className="cart-icon-wrapper">
                                <FaShoppingCart size={22} />
                                {cartCount > 0 && (
                                    <span className="cart-badge">{cartCount}</span>
                                )}
                            </div>
                        </Link>

                        {/* 로그인 상태에 따라 분기 */}
                        {isLoggedIn ? (
                            <>
                                <Link to="/mypage" className="user-name-link">
                                    <span>{userName}님</span>
                                </Link>
                                <button onClick={handleLogout} className="logout-btn">
                                    로그아웃
                                </button>
                            </>
                        ) : (
                            <div className="login-button">
                                <Link to="/login">로그인/회원가입</Link>
                            </div>
                        )}
                    </div>

                    <div className="notification-wrapper" ref={dropdownRef}>
                        <FaBell
                            className="notification-icon"
                            onClick={() => setShowDropdown(!showDropdown)}
                        />
                        {showDropdown && (
                            <div className="notification-dropdown">
                                <ul>
                                    <li>새 주문이 도착했어요!</li>
                                    <li>리뷰가 등록되었어요</li>
                                    <li>정산이 완료되었어요</li>
                                </ul>
                            </div>
                        )}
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
                                <Link to="/farmer/profile">내 정보</Link>
                            </li>
                        </>
                    )}
                </ul>
            </nav>
        </header>
    )
}

export default Header
