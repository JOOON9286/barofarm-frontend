"use client"

import React from "react"
import { useState, useEffect } from "react"
import { useSearchParams } from "react-router-dom"
import Header from "../components/layout/Header"
import Footer from "../components/layout/Footer"
import "../App.css"
import "../styles/pages/Search.css"
import { addToLocalCart } from "../utils/cartUtils"

function Search() {
    const [searchParams] = useSearchParams()
    const searchQuery = searchParams.get("q") || ""
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [sortOption, setSortOption] = useState("new")
    const [selectedPriceRange, setSelectedPriceRange] = useState("")
    const [currentPage, setCurrentPage] = useState(1)
    const [filterCounts, setFilterCounts] = useState({
        priceRanges: {
            under_2900: 0,
            range_2900_4900: 0,
            range_4900_9900: 0,
            over_10000: 0,
            all: 0,
        },
    })
    const productsPerPage = 21

    // 검색 결과 가져오기
    useEffect(() => {
        const fetchSearchResults = async () => {
            setLoading(true)
            try {
                const response = await fetch("http://localhost:8080/api/products")
                if (!response.ok) {
                    throw new Error("상품 데이터를 불러오는데 실패했습니다.")
                }
                const data = await response.json()

                // 검색어로 필터링
                const filteredProducts = data.filter(
                    (product) =>
                        product.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        (product.description && product.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
                        (product.origin && product.origin.toLowerCase().includes(searchQuery.toLowerCase())) ||
                        (product.userName && product.userName.toLowerCase().includes(searchQuery.toLowerCase())),
                )

                setProducts(filteredProducts)
                calculateFilterCounts(filteredProducts)
            } catch (error) {
                console.error("검색 결과 로딩 오류:", error)
                setProducts([])
            } finally {
                setLoading(false)
            }
        }

        if (searchQuery) {
            fetchSearchResults()
        } else {
            setProducts([])
            setLoading(false)
        }
    }, [searchQuery])

    // 필터 카운트 계산 함수
    const calculateFilterCounts = (products) => {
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

    // 장바구니 담기 기능
    const handleAddToCart = async (e, product) => {
        e.stopPropagation()

        try {
            const success = addToLocalCart(product)
            if (success) {
                alert("장바구니에 추가되었습니다!")
                window.dispatchEvent(new Event("storage"))
            } else {
                alert("장바구니 추가에 실패했습니다.")
            }
        } catch (error) {
            console.error("장바구니 담기 오류:", error)
            alert("장바구니 담기에 실패했습니다. 다시 시도해주세요.")
        }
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
                {/* 검색 결과 제목 */}
                <div className="kurly-category-title">
                    <h1>검색 결과</h1>
                    <p>'{searchQuery}'에 대한 검색 결과입니다</p>
                </div>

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
                                    >
                                        <div className="kurly-product-image">
                                            <img
                                                src={product.imageUrl || "/placeholder.svg?height=200&width=200"}
                                                alt={product.productName}
                                                onError={(e) => {
                                                    e.target.src = "/placeholder.svg?height=200&width=200"
                                                }}
                                            />
                                        </div>

                                        {/* 담기 버튼을 사진 바로 아래에 배치 */}
                                        <button className="kurly-add-to-cart-button" onClick={(e) => handleAddToCart(e, product)}>
                                            <svg width="16" height="16" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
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

                                        <div className="kurly-product-info">
                                            <h3 className="kurly-product-name">{product.productName}</h3>
                                            <p className="kurly-product-description">
                                                생산자 {product.userName || "농부"} • {product.origin} • {product.weight || "200g"} •{" "}
                                                {product.salesUnit || "1팩"}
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
                                        return page === 1 || page === totalPages || Math.abs(page - currentPage) <= 2
                                    })
                                    .map((page, index, array) => {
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

export default Search
