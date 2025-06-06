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
    const [sortOption, setSortOption] = useState("new")
    const [selectedPriceRange, setSelectedPriceRange] = useState("")
    const [priceRange, setPriceRange] = useState([0, 100000])
    const [currentPage, setCurrentPage] = useState(1)
    const [hoveredProduct, setHoveredProduct] = useState(null)
    const [userId, setUserId] = useState(null)
    const [filterCounts, setFilterCounts] = useState({
        priceRanges: {
            under_2900: 0,
            range_2900_4900: 0,
            range_4900_9900: 0,
            over_10000: 0,
            all: 0,
        },
    })
    const productsPerPage = 20 // 상품을 몇 개씩 보여줄지 설정

    // API 설정
    const API_BASE_URL = "http://localhost:8080/api"

    const getAuthHeaders = () => {
        const token = localStorage.getItem("accessToken")
        return {
            "Content-Type": "application/json",
            ...(token && { Authorization: `Bearer ${token}` }),
        }
    }

    // JWT 토큰에서 userId 추출
    const getUserIdFromToken = () => {
        try {
            const token = localStorage.getItem("accessToken")
            if (!token) {
                console.log("토큰이 없습니다.")
                return null
            }

            // JWT 토큰은 header.payload.signature 형태
            const payload = token.split(".")[1]
            if (!payload) {
                console.log("토큰 형식이 올바르지 않습니다.")
                return null
            }

            // Base64 디코딩
            const decodedPayload = JSON.parse(atob(payload))
            console.log("디코딩된 토큰 페이로드:", decodedPayload)

            // 가능한 userId 필드들 확인
            const possibleUserIdFields = ["userId", "id", "sub", "user_id", "memberId", "userSeq"]
            for (const field of possibleUserIdFields) {
                if (decodedPayload[field]) {
                    console.log(`토큰에서 ${field} 발견:`, decodedPayload[field])
                    return decodedPayload[field]
                }
            }

            console.log("토큰에서 userId를 찾을 수 없습니다.")
            return null
        } catch (error) {
            console.error("토큰 디코딩 오류:", error)
            return null
        }
    }

    // 사용자 정보 가져오기
    useEffect(() => {
        const token = localStorage.getItem("accessToken")
        if (token) {
            const extractedUserId = getUserIdFromToken()
            if (extractedUserId) {
                setUserId(extractedUserId)
                console.log("추출된 userId:", extractedUserId)
            }
        }
    }, [])

    // 카테고리 이름과 설명 매핑
    const categoryInfo = {
        vegetable: {
            name: "채소",
            icon: "🥕",
            description: "신선한 제철 채소를 만나보세요",
            subcategories: [
                { name: "고구마/감자/당근", link: "/category/vegetable?sub=root_vegetables" },
                { name: "시금치/쌈채소/나물", link: "/category/vegetable?sub=leafy_greens" },
                { name: "브로콜리/파프리카/양배추", link: "/category/vegetable?sub=cruciferous_vegetables" },
                { name: "양파/대파/마늘/배추", link: "/category/vegetable?sub=allium_vegetables" },
                { name: "오이/호박/고추", link: "/category/vegetable?sub=fruit_vegetables" },
                { name: "콩나물/버섯", link: "/category/vegetable?sub=sprouts_mushrooms" },
            ],
        },
        fruit: {
            name: "과일",
            icon: "🍎",
            description: "달콤한 제철 과일을 만나보세요",
            subcategories: [
                { name: "사과/배", link: "/category/fruit?sub=apple_pear" },
                { name: "귤/오렌지/레몬", link: "/category/fruit?sub=citrus" },
                { name: "딸기/블루베리/체리", link: "/category/fruit?sub=berry" },
                { name: "바나나/키위/망고", link: "/category/fruit?sub=tropical" },
                { name: "복숭아/자두/살구", link: "/category/fruit?sub=stone_fruit" },
                { name: "참외/멜론/수박", link: "/category/fruit?sub=melon" },
                { name: "포도", link: "/category/fruit?sub=grape" },
            ],
        },
        grain: {
            name: "곡물",
            icon: "🌾",
            description: "건강한 국내산 곡물을 만나보세요",
            subcategories: [
                { name: "쌀", link: "/category/grain?sub=rice" },
                { name: "잡곡", link: "/category/grain?sub=mixed_grain" },
                { name: "현미", link: "/category/grain?sub=brown_rice" },
                { name: "견과류", link: "/category/grain?sub=nuts" },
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

    // 서브카테고리 파라미터 가져오기
    const searchParams = new URLSearchParams(location.search)
    const subCategory = searchParams.get("sub")

    // 장바구니 담기 기능
    const handleAddToCart = async (e, productId) => {
        e.stopPropagation() // 이벤트 버블링 방지

        try {
            const token = localStorage.getItem("accessToken")
            if (!token) {
                alert("로그인이 필요합니다.")
                return
            }

            // 토큰에서 userId 다시 확인
            const currentUserId = userId || getUserIdFromToken()
            console.log("현재 userId:", currentUserId)

            if (!currentUserId) {
                alert("사용자 정보를 가져올 수 없습니다. 다시 로그인해주세요.")
                return
            }

            // 요청 데이터에 userId 추가
            const requestData = {
                productId: productId,
                userId: currentUserId,
            }
            console.log("전송할 데이터:", requestData)

            const response = await fetch(`${API_BASE_URL}/wishlist`, {
                method: "POST",
                headers: getAuthHeaders(),
                body: JSON.stringify(requestData),
            })

            console.log("응답 상태:", response.status)

            if (!response.ok) {
                const errorText = await response.text()
                console.log("에러 응답 내용:", errorText)

                if (response.status === 403) {
                    alert("로그인이 필요하거나 권한이 없습니다.")
                    return
                }
                throw new Error(`HTTP error! Status: ${response.status}, Message: ${errorText}`)
            }

            alert("장바구니에 추가되었습니다!")
        } catch (error) {
            console.error("장바구니 담기 오류:", error)
            alert("장바구니 담기에 실패했습니다. 다시 시도해주세요.")
        }
    }

    // 상품 데이터 가져오기 (백엔드 API 호출)
    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true)
            try {
                const response = await fetch("http://localhost:8080/api/products")
                if (!response.ok) {
                    throw new Error("상품 데이터를 불러오는데 실패했습니다.")
                }
                const data = await response.json()

                // 카테고리별로 필터링
                const filteredProducts = filterProductsByCategory(data, category, subCategory)
                setProducts(filteredProducts)

                // 필터 카운트 계산
                calculateFilterCounts(filteredProducts)
            } catch (error) {
                console.error("상품 데이터 로딩 오류:", error)
                setProducts([])
            } finally {
                setLoading(false)
            }
        }

        fetchProducts()
    }, [category, subCategory])

    // 필터 카운트 계산 함수
    const calculateFilterCounts = (products) => {
        // 가격대별 상품 수 계산
        let under2900Count = 0
        let range2900To4900Count = 0
        let range4900To9900Count = 0
        let over10000Count = 0

        products.forEach((product) => {
            if (product.price < 2900) {
                under2900Count++
            } else if (product.price >= 2900 && product.price <= 4900) {
                range2900To4900Count++
            } else if (product.price > 4900 && product.price <= 9900) {
                range4900To9900Count++
            } else if (product.price > 10000) {
                over10000Count++
            }
        })

        setFilterCounts({
            priceRanges: {
                under_2900: under2900Count,
                range_2900_4900: range2900To4900Count,
                range_4900_9900: range4900To9900Count,
                over_10000: over10000Count,
                all: products.length,
            },
        })
    }

    // 카테고리별 상품 필터링 함수
    const filterProductsByCategory = (products, mainCategory, subCategory) => {
        return products.filter((product) => {
            // 메인 카테고리 필터링
            if (mainCategory === "vegetable" && !isVegetableCategory(product.category)) {
                return false
            }
            if (mainCategory === "fruit" && !isFruitCategory(product.category)) {
                return false
            }
            if (mainCategory === "grain" && !isGrainCategory(product.category)) {
                return false
            }

            // 서브카테고리 필터링
            if (subCategory) {
                return product.category === subCategory
            }

            return true
        })
    }

    // 카테고리 판별 함수들
    const isVegetableCategory = (category) => {
        const vegetableCategories = [
            "root_vegetables",
            "leafy_greens",
            "cruciferous_vegetables",
            "allium_vegetables",
            "fruit_vegetables",
            "sprouts_mushrooms",
        ]
        return vegetableCategories.includes(category)
    }

    const isFruitCategory = (category) => {
        const fruitCategories = ["apple_pear", "citrus", "berry", "tropical", "stone_fruit", "melon", "grape"]
        return fruitCategories.includes(category)
    }

    const isGrainCategory = (category) => {
        const grainCategories = ["rice", "mixed_grain", "brown_rice", "nuts"]
        return grainCategories.includes(category)
    }

    // 가격 필터 변경 핸들러
    const handlePriceFilterChange = (range) => {
        setSelectedPriceRange(range)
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
            if (selectedPriceRange) {
                switch (selectedPriceRange) {
                    case "under_2900":
                        if (product.price >= 2900) return false
                        break
                    case "2900_4900":
                        if (product.price < 2900 || product.price > 4900) return false
                        break
                    case "4900_9900":
                        if (product.price < 4900 || product.price > 9900) return false
                        break
                    case "over_10000":
                        if (product.price < 10000) return false
                        break
                    default:
                        break
                }
            }

            return true
        })
        .sort((a, b) => {
            switch (sortOption) {
                case "price_asc":
                    return a.price - b.price
                case "price_desc":
                    return b.price - a.price
                case "new":
                    return new Date(b.createdAt) - new Date(a.createdAt)
                default:
                    return 0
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
                                <h4 className="kurly-filter-group-title">가격</h4>
                                <div className="kurly-price-ranges">
                                    <label className="kurly-price-range-option">
                                        <input
                                            type="radio"
                                            name="price-range"
                                            checked={selectedPriceRange === ""}
                                            onChange={() => handlePriceFilterChange("")}
                                        />
                                        <span>전체</span>
                                        <span className="kurly-filter-count">{filterCounts.priceRanges.all}</span>
                                    </label>
                                    <label className="kurly-price-range-option">
                                        <input
                                            type="radio"
                                            name="price-range"
                                            checked={selectedPriceRange === "under_2900"}
                                            onChange={() => handlePriceFilterChange("under_2900")}
                                        />
                                        <span>2,900원 미만</span>
                                        <span className="kurly-filter-count">{filterCounts.priceRanges.under_2900}</span>
                                    </label>
                                    <label className="kurly-price-range-option">
                                        <input
                                            type="radio"
                                            name="price-range"
                                            checked={selectedPriceRange === "2900_4900"}
                                            onChange={() => handlePriceFilterChange("2900_4900")}
                                        />
                                        <span>2,900원 ~ 4,900원</span>
                                        <span className="kurly-filter-count">{filterCounts.priceRanges.range_2900_4900}</span>
                                    </label>
                                    <label className="kurly-price-range-option">
                                        <input
                                            type="radio"
                                            name="price-range"
                                            checked={selectedPriceRange === "4900_9900"}
                                            onChange={() => handlePriceFilterChange("4900_9900")}
                                        />
                                        <span>4,900원 ~ 9,900원</span>
                                        <span className="kurly-filter-count">{filterCounts.priceRanges.range_4900_9900}</span>
                                    </label>
                                    <label className="kurly-price-range-option">
                                        <input
                                            type="radio"
                                            name="price-range"
                                            checked={selectedPriceRange === "over_10000"}
                                            onChange={() => handlePriceFilterChange("over_10000")}
                                        />
                                        <span>10,000원 이상</span>
                                        <span className="kurly-filter-count">{filterCounts.priceRanges.over_10000}</span>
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
                                    className={`kurly-sort-option ${sortOption === "new" ? "active" : ""}`}
                                    onClick={() => handleSortChange("new")}
                                >
                                    신상품순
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
                                        key={product.productId}
                                        className="kurly-product-card"
                                        onClick={() => (window.location.href = `/product/${product.productId}`)}
                                        onMouseEnter={() => setHoveredProduct(product.productId)}
                                        onMouseLeave={() => setHoveredProduct(null)}
                                    >
                                        <div className="kurly-product-image">
                                            <img
                                                src={product.imageUrl || "/placeholder.svg?height=200&width=200"}
                                                alt={product.productName}
                                                onError={(e) => {
                                                    e.target.src = "/placeholder.svg?height=200&width=200"
                                                }}
                                            />
                                            {hoveredProduct === product.productId && (
                                                <button className="kurly-cart-button" onClick={(e) => handleAddToCart(e, product.productId)}>
                                                    <svg
                                                        width="18"
                                                        height="18"
                                                        viewBox="0 0 18 18"
                                                        fill="none"
                                                        xmlns="http://www.w3.org/2000/svg"
                                                    >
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
                                            )}
                                        </div>

                                        <div className="kurly-product-info">
                                            <div className="kurly-product-brand">생산자 {product.producerName || "농부"}</div>
                                            <h3 className="kurly-product-name">{product.productName}</h3>
                                            <p className="kurly-product-description">
                                                생산지 {product.origin} • {product.weight} • {product.salesUnit}
                                            </p>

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
