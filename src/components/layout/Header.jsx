"use client"

import { useState } from "react"
import { useLocation, Link } from "react-router-dom"
import "../../styles/components/layout/Header.css"

const Header = () => {
    const [searchTerm, setSearchTerm] = useState("")
    const location = useLocation()

    //나중엔 로그인 유저 정보에서 가져오도록 수정해야 함
    const isFarmer = location.pathname.startsWith("/farmer")

    const handleSearch = (e) => {
        e.preventDefault()
        console.log("검색어:", searchTerm)
    }

    return (
        <header className="header">
            <div className="header-container">
                <div className="logo">
                    <Link to="/">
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

                <div className="login-button">
                    <Link to="/login">로그인/회원가입</Link>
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
                            <li className={location.pathname === "/farmer/sales" ? "active" : ""}>
                                <Link to="/farmer/sales">판매 내역</Link>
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