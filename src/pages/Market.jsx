"use client"

import { useState } from "react"
import Header from "../components/layout/Header"
import Footer from "../components/layout/Footer"
import "../App.css"
import "../styles/pages/Market.css"

function Market() {
    const [selectedRegion, setSelectedRegion] = useState("전체")

    const regions = ["전체", "서울", "경기", "인천", "강원", "충청", "전라", "경상", "제주"]

    const markets = [
        {
            id: 1,
            name: "강남 로컬푸드 직매장",
            address: "서울특별시 강남구 테헤란로 123",
            phone: "02-1234-5678",
            hours: "09:00 - 20:00 (월-토), 10:00 - 18:00 (일)",
            region: "서울",
            image: "/placeholder.svg?height=200&width=300",
        },
        {
            id: 2,
            name: "분당 로컬푸드 마켓",
            address: "경기도 성남시 분당구 판교로 123",
            phone: "031-123-4567",
            hours: "09:00 - 21:00 (매일)",
            region: "경기",
            image: "/placeholder.svg?height=200&width=300",
        },
        {
            id: 3,
            name: "송도 친환경 로컬푸드",
            address: "인천광역시 연수구 송도동 123",
            phone: "032-123-4567",
            hours: "10:00 - 20:00 (매일)",
            region: "인천",
            image: "/placeholder.svg?height=200&width=300",
        },
        {
            id: 4,
            name: "춘천 로컬푸드 직매장",
            address: "강원도 춘천시 중앙로 123",
            phone: "033-123-4567",
            hours: "09:00 - 19:00 (월-토), 휴무 (일)",
            region: "강원",
            image: "/placeholder.svg?height=200&width=300",
        },
        {
            id: 5,
            name: "청주 농부의 시장",
            address: "충청북도 청주시 상당구 상당로 123",
            phone: "043-123-4567",
            hours: "09:00 - 18:00 (월-토), 휴무 (일)",
            region: "충청",
            image: "/placeholder.svg?height=200&width=300",
        },
        {
            id: 6,
            name: "전주 로컬푸드 마켓",
            address: "전라북도 전주시 완산구 전주로 123",
            phone: "063-123-4567",
            hours: "09:00 - 19:00 (매일)",
            region: "전라",
            image: "/placeholder.svg?height=200&width=300",
        },
    ]

    const filteredMarkets =
        selectedRegion === "전체" ? markets : markets.filter((market) => market.region === selectedRegion)

    return (
        <div className="App">
            <Header />
            <main>
                <div className="hero-section">
                    <div className="container">
                        <h1 className="hero-title">로컬푸드 매장 찾기</h1>
                        <p className="hero-description">
                            가까운 로컬푸드 매장을 찾아보세요. 신선한 지역 농산물을 직접 만나볼 수 있습니다.
                        </p>
                    </div>
                </div>

                <div className="market-section">
                    <div className="container">
                        <div className="region-filter">
                            <h2 className="filter-title">지역 선택</h2>
                            <div className="filter-buttons">
                                {regions.map((region) => (
                                    <button
                                        key={region}
                                        onClick={() => setSelectedRegion(region)}
                                        className={`filter-button ${selectedRegion === region ? "active" : ""}`}
                                    >
                                        {region}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="markets-grid">
                            {filteredMarkets.map((market) => (
                                <div key={market.id} className="market-card">
                                    <img src={market.image || "/placeholder.svg"} alt={market.name} className="market-image" />
                                    <div className="market-info">
                                        <h3 className="market-name">{market.name}</h3>
                                        <p className="market-detail">
                                            <strong>주소:</strong> {market.address}
                                        </p>
                                        <p className="market-detail">
                                            <strong>전화:</strong> {market.phone}
                                        </p>
                                        <p className="market-detail">
                                            <strong>영업시간:</strong> {market.hours}
                                        </p>
                                        <div className="market-region-tag">{market.region}</div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {filteredMarkets.length === 0 && <div className="no-markets">해당 지역에 등록된 매장이 없습니다.</div>}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default Market
