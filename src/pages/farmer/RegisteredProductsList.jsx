"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import "../../styles/components/sections/RegisteredProductsList.css"

const RegisteredProductsList = () => {
    // 상품 목록 상태
    const [products, setProducts] = useState([])
    const [filteredProducts, setFilteredProducts] = useState([])

    // 필터링 및 검색 상태
    const [searchTerm, setSearchTerm] = useState("")
    const [categoryFilter, setCategoryFilter] = useState("all")
    const [sortOption, setSortOption] = useState("newest")

    // 페이지네이션 상태
    const [currentPage, setCurrentPage] = useState(1)
    const productsPerPage = 10

    // 모달 상태
    const [showDeleteModal, setShowDeleteModal] = useState(false)
    const [productToDelete, setProductToDelete] = useState(null)

    // localStorage에서 상품 데이터 로드
    useEffect(() => {
        const loadProducts = () => {
            // localStorage에서 상품 데이터 가져오기
            const savedProducts = JSON.parse(localStorage.getItem("registeredProducts") || "[]")

            // 데이터가 있으면 사용, 없으면 샘플 데이터 사용
            if (savedProducts.length > 0) {
                setProducts(savedProducts)
                setFilteredProducts(savedProducts)
            } else {
                // 샘플 데이터 (처음 방문 시에만 사용)
                const sampleProducts = [
                    {
                        id: 1,
                        name: "유기농 당근 1kg",
                        category: "vegetable",
                        price: 4900,
                        discount: 18,
                        stock: 50,
                        createdAt: "2023-05-15",
                        isOrganic: true,
                        status: "active",
                        image: "/placeholder.svg?height=80&width=80",
                    },
                    {
                        id: 2,
                        name: "유기농 오이 3개",
                        category: "vegetable",
                        price: 3000,
                        discount: 25,
                        stock: 30,
                        createdAt: "2023-05-20",
                        isOrganic: true,
                        status: "active",
                        image: "/placeholder.svg?height=80&width=80",
                    },
                    {
                        id: 3,
                        name: "유기농 애호박 1개",
                        category: "vegetable",
                        price: 1800,
                        discount: 40,
                        stock: 25,
                        createdAt: "2023-06-01",
                        isOrganic: true,
                        status: "active",
                        image: "/placeholder.svg?height=80&width=80",
                    },
                ]
                setProducts(sampleProducts)
                setFilteredProducts(sampleProducts)
            }
        }

        loadProducts()
    }, [])

    // 필터링 및 검색 로직
    useEffect(() => {
        let result = [...products]

        // 카테고리 필터링
        if (categoryFilter !== "all") {
            result = result.filter((product) => product.category === categoryFilter)
        }

        // 검색어 필터링
        if (searchTerm) {
            result = result.filter((product) => product.name.toLowerCase().includes(searchTerm.toLowerCase()))
        }

        // 정렬
        switch (sortOption) {
            case "newest":
                result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                break
            case "oldest":
                result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
                break
            case "priceAsc":
                result.sort(
                    (a, b) =>
                        (a.discount > 0 ? a.price * (1 - a.discount / 100) : a.price) -
                        (b.discount > 0 ? b.price * (1 - b.discount / 100) : b.price),
                )
                break
            case "priceDesc":
                result.sort(
                    (a, b) =>
                        (b.discount > 0 ? b.price * (1 - b.discount / 100) : b.price) -
                        (a.discount > 0 ? a.price * (1 - a.discount / 100) : a.price),
                )
                break
            case "nameAsc":
                result.sort((a, b) => a.name.localeCompare(b.name))
                break
            case "nameDesc":
                result.sort((a, b) => b.name.localeCompare(a.name))
                break
            default:
                break
        }

        setFilteredProducts(result)
        setCurrentPage(1) // 필터링 시 첫 페이지로 리셋
    }, [products, categoryFilter, searchTerm, sortOption])

    // 페이지네이션 로직
    const indexOfLastProduct = currentPage * productsPerPage
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage
    const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct)
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage)

    // 페이지 변경 핸들러
    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber)
    }

    // 상품 삭제 핸들러
    const handleDeleteClick = (product) => {
        setProductToDelete(product)
        setShowDeleteModal(true)
    }

    const confirmDelete = () => {
        // 상품 삭제
        const updatedProducts = products.filter((p) => p.id !== productToDelete.id)
        setProducts(updatedProducts)

        // localStorage 업데이트
        localStorage.setItem("registeredProducts", JSON.stringify(updatedProducts))

        setShowDeleteModal(false)
        setProductToDelete(null)
    }

    // 카테고리 한글 이름 변환 함수
    const getCategoryName = (category) => {
        const categoryMap = {
            vegetable: "채소",
            fruit: "과일",
            grain: "곡물",
            mushroom: "버섯",
            nut: "견과류",
            other: "기타",
        }
        return categoryMap[category] || category
    }

    return (
        <div className="registered-products-container">
            <h2 className="page-title">등록 상품 확인</h2>

            <div className="products-content">
                <div className="sidebar">
                    <div className="sidebar-section active">
                        <h3>상품관리</h3>
                        <ul>
                            <li>
                                <Link to="/farmer/FarmerProduct">상품 등록</Link>
                            </li>
                            <li className="active">
                                <Link to="/farmer/RegisteredProductsPage">등록 상품 확인</Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="products-list-container">
                    <div className="products-filter">
                        <div className="search-box">
                            <input
                                type="text"
                                placeholder="상품명 검색"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <button className="search-button">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="20"
                                    height="20"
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
                        </div>

                        <div className="filter-options">
                            <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
                                <option value="all">전체 카테고리</option>
                                <option value="vegetable">채소</option>
                                <option value="fruit">과일</option>
                                <option value="grain">곡물</option>
                                <option value="mushroom">버섯</option>
                                <option value="nut">견과류</option>
                                <option value="other">기타</option>
                            </select>

                            <select value={sortOption} onChange={(e) => setSortOption(e.target.value)}>
                                <option value="newest">최신순</option>
                                <option value="oldest">오래된순</option>
                                <option value="priceAsc">가격 낮은순</option>
                                <option value="priceDesc">가격 높은순</option>
                                <option value="nameAsc">이름 오름차순</option>
                                <option value="nameDesc">이름 내림차순</option>
                            </select>
                        </div>
                    </div>

                    <div className="products-summary">
                        <p>
                            총 <span className="highlight">{filteredProducts.length}</span>개의 상품이 등록되어 있습니다.
                        </p>
                        <Link to="/farmer/FarmerProduct" className="add-product-button">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <line x1="12" y1="5" x2="12" y2="19"></line>
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                            </svg>
                            새 상품 등록
                        </Link>
                    </div>

                    <div className="products-table-container">
                        <table className="products-table">
                            <thead>
                            <tr>
                                <th>이미지</th>
                                <th>상품명</th>
                                <th>카테고리</th>
                                <th>가격</th>
                                <th>할인</th>
                                <th>재고</th>
                                <th>등록일</th>
                                <th>상태</th>
                                <th>관리</th>
                            </tr>
                            </thead>
                            <tbody>
                            {currentProducts.length > 0 ? (
                                currentProducts.map((product) => (
                                    <tr key={product.id}>
                                        <td className="product-image">
                                            <img src={product.image || "/placeholder.svg"} alt={product.name} />
                                        </td>
                                        <td className="product-name">{product.name}</td>
                                        <td>{getCategoryName(product.category)}</td>
                                        <td className="product-price">
                                            {product.discount > 0 ? (
                                                <>
                                                    <span className="original-price">{product.price.toLocaleString()}원</span>
                                                    <span className="discounted-price">
                              {Math.round(product.price * (1 - product.discount / 100)).toLocaleString()}원
                            </span>
                                                </>
                                            ) : (
                                                <span>{product.price.toLocaleString()}원</span>
                                            )}
                                        </td>
                                        <td className="discount-cell">
                                            {product.discount > 0 ? <span className="">{product.discount}%</span> : "-"}
                                        </td>
                                        <td>{product.stock}개</td>
                                        <td>{product.createdAt}</td>
                                        <td>
                        <span className={`status-badge ${product.status}`}>
                          {product.status === "active" ? "판매중" : "품절"}
                        </span>
                                        </td>
                                        <td className="action-buttons">
                                            <Link to={`/farmer/product/producteditpage/${product.id}`} className="edit-button">
                                                수정
                                            </Link>
                                            <button className="delete-button" onClick={() => handleDeleteClick(product)}>
                                                삭제
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="9" className="no-products">
                                        등록된 상품이 없습니다.
                                    </td>
                                </tr>
                            )}
                            </tbody>
                        </table>
                    </div>

                    {totalPages > 1 && (
                        <div className="pagination">
                            <button
                                className="pagination-button"
                                onClick={() => handlePageChange(currentPage - 1)}
                                disabled={currentPage === 1}
                            >
                                &lt;
                            </button>
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                                <button
                                    key={page}
                                    className={`pagination-button ${currentPage === page ? "active" : ""}`}
                                    onClick={() => handlePageChange(page)}
                                >
                                    {page}
                                </button>
                            ))}
                            <button
                                className="pagination-button"
                                onClick={() => handlePageChange(currentPage + 1)}
                                disabled={currentPage === totalPages}
                            >
                                &gt;
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* 삭제 확인 모달 */}
            {showDeleteModal && (
                <div className="modal-overlay">
                    <div className="delete-modal">
                        <h3>상품 삭제</h3>
                        <p>
                            <strong>{productToDelete?.name}</strong> 상품을 정말 삭제하시겠습니까?
                        </p>
                        <p className="warning">이 작업은 되돌릴 수 없습니다.</p>
                        <div className="modal-buttons">
                            <button className="cancel-button" onClick={() => setShowDeleteModal(false)}>
                                취소
                            </button>
                            <button className="confirm-delete-button" onClick={confirmDelete}>
                                삭제
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default RegisteredProductsList
