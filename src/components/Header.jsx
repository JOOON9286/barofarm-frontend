"use client"

import { useState } from "react"
import "./Header.css"

const Header = () => {
    const [searchTerm, setSearchTerm] = useState("")

    const handleSearch = (e) => {
        e.preventDefault()
        console.log("검색어:", searchTerm)
    }

    return (
        <header className="header">
            <div className="header-container">
                <   div className="logo">
                    <a href="/">
                        <img src="/logo.svg" alt="장바구니 아이콘" className="logo-icon" />

                    </a>
                </div>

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

                <div className="login-button">
                    <a href="/login">로그인/회원가입</a>
                </div>
            </div>

            <nav className="main-nav">
                <ul>
                    <li className="active">
                        <a href="/category">카테고리</a>
                    </li>
                    <li>
                        <a href="/about">로컬푸드란?</a>
                    </li>
                    <li>
                        <a href="/market">로컬푸드 매장 찾기</a>
                    </li>
                    <li>
                        <a href="/subscription">정기구독</a>
                    </li>
                    <li>
                        <a href="/b2b">B2B 거래상담</a>
                    </li>
                </ul>
            </nav>
        </header>
    )
}

export default Header
