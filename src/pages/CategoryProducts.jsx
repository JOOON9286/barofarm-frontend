"use client"

import React from "react"
import { useState, useEffect } from "react"
import { useParams, useLocation } from "react-router-dom"
import Header from "../components/layout/Header"
import Footer from "../components/layout/Footer"
import "../App.css"
import "../styles/pages/CategoryProducts.css"

function CategoryProducts() {
    const { category } = useParams()
    const location = useLocation()
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [sortOption, setSortOption] = useState("recommend")
    const [filterOptions, setFilterOptions] = useState({
        morningDelivery: false,
        localOnly: false,
    })
    const [priceRange, setPriceRange] = useState([0, 100000])
    const [currentPage, setCurrentPage] = useState(1)
    const productsPerPage = 12

    // 카테고리 이름과 설명 매핑
    const categoryInfo = {
        vegetable: {
            name: "채소",
            icon: "🥕",
            description: "신선한 제철 채소를 만나보세요",
            subcategories: [
                { name: "고구마/감자/당근", link: "/category/vegetable?sub=root" },
                { name: "시금치/쌈채소/나물", link: "/category/vegetable?sub=leafy" },
                { name: "브로콜리/파프리카/양배추", link: "/category/vegetable?sub=cruciferous" },
                { name: "양파/대파/마늘/배추", link: "/category/vegetable?sub=allium" },
                { name: "오이/호박/고추", link: "/category/vegetable?sub=cucumber" },
                { name: "냉동이식간편채소", link: "/category/vegetable?sub=frozen" },
                { name: "콩나물/버섯", link: "/category/vegetable?sub=bean" },
            ],
        },
        fruit: {
            name: "과일",
            icon: "🍎",
            description: "달콤한 제철 과일을 만나보세요",
            subcategories: [
                { name: "제철과일", link: "/category/fruit?sub=seasonal" },
                { name: "국산과일", link: "/category/fruit?sub=domestic" },
                { name: "수입과일", link: "/category/fruit?sub=imported" },
                { name: "냉동과일", link: "/category/fruit?sub=frozen" },
                { name: "견과류", link: "/category/fruit?sub=nuts" },
                { name: "쌀/잡곡", link: "/category/fruit?sub=rice" },
            ],
        },
        grain: {
            name: "곡물",
            icon: "🌾",
            description: "건강한 국내산 곡물을 만나보세요",
            subcategories: [
                { name: "쌀", link: "/category/grain?sub=rice" },
                { name: "잡곡", link: "/category/grain?sub=mixed" },
                { name: "현미", link: "/category/grain?sub=brown" },
                { name: "견과류", link: "/category/grain?sub=nuts" },
                { name: "건조과일", link: "/category/grain?sub=dried" },
                { name: "건강분말", link: "/category/grain?sub=powder" },
            ],
        },
        processed: {
            name: "가공식품",
            icon: "🍯",
            description: "정성껏 만든 건강한 가공식품",
            subcategories: [
                { name: "김치/반찬", link: "/category/processed?sub=kimchi" },
                { name: "간편식/냉동", link: "/category/processed?sub=frozen" },
                { name: "양념/소스", link: "/category/processed?sub=sauce" },
                { name: "장류/오일", link: "/category/processed?sub=paste" },
                { name: "건강식품", link: "/category/processed?sub=health" },
                { name: "다이어트식품", link: "/category/processed?sub=diet" },
            ],
        },
    }

    // 현재 카테고리 정보
    const currentCategory = categoryInfo[category] || {
        name: "상품 목록",
        icon: "🛒",
        description: "다양한 상품을 만나보세요",
        subcategories: [],
    }

    // 상품 데이터 가져오기 (실제로는 API 호출)
    useEffect(() => {
        setLoading(true)

        // 더미 데이터 생성
        const dummyProducts = generateDummyProducts(category, 59)

        // API 호출 시뮬레이션
        setTimeout(() => {
            setProducts(dummyProducts)
            setLoading(false)
        }, 500)
    }, [category])

    // 더미 상품 데이터 생성 함수
    const generateDummyProducts = (category, count) => {
        const categoryNames = {
            vegetable: [
                "청경채",
                "시금치",
                "양상추",
                "당근",
                "감자",
                "고구마",
                "브로콜리",
                "양배추",
                "파프리카",
                "오이",
                "호박",
                "고추",
                "양파",
                "대파",
                "마늘",
                "배추",
            ],
            fruit: [
                "사과",
                "배",
                "귤",
                "딸기",
                "포도",
                "바나나",
                "키위",
                "망고",
                "복숭아",
                "자두",
                "수박",
                "참외",
                "블루베리",
                "체리",
            ],
            grain: ["쌀", "보리", "현미", "찹쌀", "흑미", "귀리", "퀴노아", "잡곡", "콩", "팥", "호두", "아몬드", "캐슈넛"],
            processed: [
                "김치",
                "반찬",
                "국/탕/찌개",
                "냉동식품",
                "즉석밥",
                "양념",
                "소스",
                "장류",
                "오일",
                "건강식품",
                "다이어트식품",
            ],
        }

        const names = categoryNames[category] || ["상품"]
        const origins = ["강원도", "경상북도", "전라남도", "제주도", "충청남도", "경기도"]
        const brands = ["생산자", "로컬팜", "친환경농장", "유기농장", "자연농장"]

        return Array.from({ length: count }, (_, i) => {
            const name = `${names[i % names.length]} ${Math.floor(i / names.length) + 1}kg`
            const price = Math.floor(Math.random() * 20000) + 5000
            const brand = brands[Math.floor(Math.random() * brands.length)]
            const description = `${origins[Math.floor(Math.random() * origins.length)]} ${brand}`

            return {
                id: i + 1,
                name,
                price,
                description,
                origin: origins[Math.floor(Math.random() * origins.length)],
                image: "/tot.png",
                // `/placeholder.svg?height=200&width=200&query=${encodeURIComponent(name)}`
                rating: (Math.random() * 1 + 4).toFixed(1),
                reviewCount: Math.floor(Math.random() * 900) + 100,
                isLocal: Math.random() > 0.5,
                isMorningDelivery: Math.random() > 0.3,
            }
        })
    }

    // 필터 변경 핸들러
    const handleFilterChange = (filter) => {
        setFilterOptions({
            ...filterOptions,
            [filter]: !filterOptions[filter],
        })
        setCurrentPage(1)
    }

    // 정렬 변경 핸들러
    const handleSortChange = (option) => {
        setSortOption(option)
        setCurrentPage(1)
    }

    // 가격 범위 변경 핸들러
    const handlePriceRangeChange = (e, index) => {
        const newRange = [...priceRange]
        newRange[index] = Number.parseInt(e.target.value)
        setPriceRange(newRange)
        setCurrentPage(1)
    }

    // 필터링 및 정렬 적용
    const filteredAndSortedProducts = products
        .filter((product) => {
            // 가격 필터
            if (product.price < priceRange[0] || product.price > priceRange[1]) {
                return false
            }

            // 배송 필터
            if (filterOptions.localOnly && !product.isLocal) return false
            if (filterOptions.morningDelivery && !product.isMorningDelivery) return false

            return true
        })
        .sort((a, b) => {
            switch (sortOption) {
                case "price_asc":
                    return a.price - b.price
                case "price_desc":
                    return b.price - a.price
                case "rating":
                    return b.rating - a.rating
                case "new":
                    return b.id - a.id
                case "popular":
                    return b.reviewCount - a.reviewCount
                case "recommend":
                default:
                    return 0 // 추천순은 랜덤 정렬로 가정
            }
        })

    // 페이지네이션
    const indexOfLastProduct = currentPage * productsPerPage
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage
    const currentProducts = filteredAndSortedProducts.slice(indexOfFirstProduct, indexOfLastProduct)
    const totalPages = Math.ceil(filteredAndSortedProducts.length / productsPerPage)

    // 페이지 변경 핸들러
    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber)
        window.scrollTo(0, 0)
    }

    return (
        <div className="App">
            <Header />
            <main className="kurly-main">
                {/* 카테고리 제목 */}
                <div className="kurly-category-title">
                    <h1>{currentCategory.name}</h1>
                    <p>{currentCategory.description}</p>
                </div>

                {/* 서브카테고리 메뉴 */}
                {currentCategory.subcategories.length > 0 && (
                    <div className="kurly-subcategory-container">
                        <div className="kurly-subcategory-grid">
                            {currentCategory.subcategories.map((subcat, index) => (
                                <a key={index} href={subcat.link} className="kurly-subcategory-item">
                                    {subcat.name}
                                </a>
                            ))}
                        </div>
                    </div>
                )}

                <div className="kurly-container">
                    {/* 필터 사이드바 */}
                    <aside className="kurly-filters">
                        <div className="kurly-filter-section">
                            <h3 className="kurly-filter-title">필터</h3>

                            <div className="kurly-filter-group">
                                <h4 className="kurly-filter-group-title">배송</h4>
                                <div className="kurly-filter-options">
                                    <label className="kurly-filter-option">
                                        <input
                                            type="checkbox"
                                            checked={filterOptions.morningDelivery}
                                            onChange={() => handleFilterChange("morningDelivery")}
                                        />
                                        <span>새벽배송</span>
                                        <span className="kurly-filter-count">5</span>
                                    </label>
                                    <label className="kurly-filter-option">
                                        <input
                                            type="checkbox"
                                            checked={filterOptions.localOnly}
                                            onChange={() => handleFilterChange("localOnly")}
                                        />
                                        <span>로컬팜 Only</span>
                                        <span className="kurly-filter-count">5</span>
                                    </label>
                                </div>
                            </div>

                            <div className="kurly-filter-group">
                                <h4 className="kurly-filter-group-title">가격</h4>
                                <div className="kurly-price-ranges">
                                    <label className="kurly-price-range-option">
                                        <input type="radio" name="price-range" />
                                        <span>2,990원 미만</span>
                                        <span className="kurly-filter-count">10</span>
                                    </label>
                                    <label className="kurly-price-range-option">
                                        <input type="radio" name="price-range" />
                                        <span>2,990원 ~ 3,990원</span>
                                        <span className="kurly-filter-count">11</span>
                                    </label>
                                    <label className="kurly-price-range-option">
                                        <input type="radio" name="price-range" />
                                        <span>3,990원 ~ 5,490원</span>
                                        <span className="kurly-filter-count">22</span>
                                    </label>
                                    <label className="kurly-price-range-option">
                                        <input type="radio" name="price-range" />
                                        <span>5,490원 이상</span>
                                        <span className="kurly-filter-count">16</span>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* 상품 목록 */}
                    <div className="kurly-content">
                        <div className="kurly-products-header">
                            <div className="kurly-products-count">
                                총 <span>{filteredAndSortedProducts.length}</span>개
                            </div>
                            <div className="kurly-sort-options">
                                <button
                                    className={`kurly-sort-option ${sortOption === "recommend" ? "active" : ""}`}
                                    onClick={() => handleSortChange("recommend")}
                                >
                                    추천순
                                </button>
                                <button
                                    className={`kurly-sort-option ${sortOption === "new" ? "active" : ""}`}
                                    onClick={() => handleSortChange("new")}
                                >
                                    신상품순
                                </button>
                                <button
                                    className={`kurly-sort-option ${sortOption === "popular" ? "active" : ""}`}
                                    onClick={() => handleSortChange("popular")}
                                >
                                    판매량순
                                </button>
                                <button
                                    className={`kurly-sort-option ${sortOption === "price_asc" ? "active" : ""}`}
                                    onClick={() => handleSortChange("price_asc")}
                                >
                                    낮은 가격순
                                </button>
                                <button
                                    className={`kurly-sort-option ${sortOption === "price_desc" ? "active" : ""}`}
                                    onClick={() => handleSortChange("price_desc")}
                                >
                                    높은 가격순
                                </button>
                            </div>
                        </div>

                        {loading ? (
                            <div className="kurly-loading">
                                <div className="kurly-spinner"></div>
                                <p>상품을 불러오는 중입니다...</p>
                            </div>
                        ) : currentProducts.length === 0 ? (
                            <div className="kurly-no-products">
                                <p>해당 조건에 맞는 상품이 없습니다.</p>
                            </div>
                        ) : (
                            <div className="kurly-products-grid">
                                {currentProducts.map((product) => (
                                    <div
                                        key={product.id}
                                        className="kurly-product-card"
                                        onClick={() => (window.location.href = `/product/${product.id}`)}
                                    >
                                        <div className="kurly-product-image">
                                            <img src={product.image || "/placeholder.svg"} alt={product.name} />
                                            <button className="kurly-cart-button">
                                                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path
                                                        d="M1.5 1.5H3.5L5.5 11.5H14.5L16.5 4.5H4.5"
                                                        stroke="currentColor"
                                                        strokeWidth="1.5"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    />
                                                    <circle cx="7" cy="15" r="1.5" fill="currentColor" />
                                                    <circle cx="13" cy="15" r="1.5" fill="currentColor" />
                                                </svg>
                                                담기
                                            </button>
                                        </div>

                                        <div className="kurly-product-info">
                                            <div className="kurly-product-brand">생산자</div>
                                            <h3 className="kurly-product-name">{product.name}</h3>
                                            <p className="kurly-product-description">{product.description}</p>

                                            <div className="kurly-product-price">
                                                <span className="kurly-current-price">{product.price.toLocaleString()}원</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* 페이지네이션 */}
                        {!loading && filteredAndSortedProducts.length > 0 && (
                            <div className="kurly-pagination">
                                <button
                                    className="kurly-page-button"
                                    disabled={currentPage === 1}
                                    onClick={() => handlePageChange(currentPage - 1)}
                                >
                                    &lt;
                                </button>

                                {Array.from({ length: totalPages }, (_, i) => i + 1)
                                    .filter((page) => {
                                        // 현재 페이지 주변의 페이지만 표시
                                        return page === 1 || page === totalPages || Math.abs(page - currentPage) <= 2
                                    })
                                    .map((page, index, array) => {
                                        // 건너뛴 페이지가 있으면 ... 표시
                                        if (index > 0 && array[index - 1] !== page - 1) {
                                            return (
                                                <React.Fragment key={`ellipsis-${page}`}>
                                                    <span className="kurly-page-ellipsis">...</span>
                                                    <button
                                                        className={`kurly-page-button ${currentPage === page ? "active" : ""}`}
                                                        onClick={() => handlePageChange(page)}
                                                    >
                                                        {page}
                                                    </button>
                                                </React.Fragment>
                                            )
                                        }

                                        return (
                                            <button
                                                key={page}
                                                className={`kurly-page-button ${currentPage === page ? "active" : ""}`}
                                                onClick={() => handlePageChange(page)}
                                            >
                                                {page}
                                            </button>
                                        )
                                    })}

                                <button
                                    className="kurly-page-button"
                                    disabled={currentPage === totalPages}
                                    onClick={() => handlePageChange(currentPage + 1)}
                                >
                                    &gt;
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default CategoryProducts
