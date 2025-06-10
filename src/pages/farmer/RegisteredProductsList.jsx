"use client"

import { useState, useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import ReactDOM from "react-dom"
import LoadingSpinner from "../../components/common/LoadingSpinner"
import CustomAlert from "../../components/common/CustomAlert"
import { useCustomAlert } from "../../hooks/useCustomAlert"
import "../../styles/components/sections/RegisteredProductsList.css"

const RegisteredProductsList = () => {
    // 상품 목록 상태
    const [products, setProducts] = useState([])
    const [filteredProducts, setFilteredProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    // 필터링 및 검색 상태
    const [searchTerm, setSearchTerm] = useState("")
    const [categoryFilter, setCategoryFilter] = useState("all")
    const [sortOption, setSortOption] = useState("newest")

    // 페이지네이션 상태
    const [currentPage, setCurrentPage] = useState(1)
    const productsPerPage = 10

    // 삭제 모달 상태
    const [showDeleteModal, setShowDeleteModal] = useState(false)
    const [productToDelete, setProductToDelete] = useState(null)

    // 수정 모달 상태
    const [showEditModal, setShowEditModal] = useState(false)
    const [productToEdit, setProductToEdit] = useState(null)
    const [editLoading, setEditLoading] = useState(false)
    const [editError, setEditError] = useState(null)

    // 커스텀 알럿 훅 사용
    const { alertState, hideAlert, showSuccess, showError, showConfirm } = useCustomAlert()

    // 수정 폼 데이터
    const [editFormData, setEditFormData] = useState({
        productName: "",
        category: "",
        stockQuantity: "",
        price: "",
        salesUnit: "kg",
        description: "",
        origin: "",
        weight: "",
    })

    // 수정 이미지 상태
    const [editProductImage, setEditProductImage] = useState(null)
    const [editPreviewUrl, setEditPreviewUrl] = useState(null)
    const editFileInputRef = useRef(null)

    // 드롭다운 상태
    const [openDropdown, setOpenDropdown] = useState(null)
    const dropdownRef = useRef(null)
    const editModalRef = useRef(null)

    // API에서 상품 데이터 로드
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true)
                setError(null)

                // 인증 토큰 가져오기
                const accessToken = localStorage.getItem("accessToken")
                if (!accessToken) {
                    setError("로그인이 필요합니다.")
                    setLoading(false)
                    return
                }

                // API 호출
                const response = await fetch("/api/products/my", {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${accessToken}`,
                    },
                })

                if (!response.ok) {
                    if (response.status === 401) {
                        setError("인증이 만료되었습니다. 다시 로그인해주세요.")
                        localStorage.removeItem("accessToken")
                        localStorage.removeItem("refreshToken")
                        localStorage.removeItem("userName")
                        localStorage.removeItem("userId")
                        localStorage.removeItem("userEmail")
                        window.location.href = "/login"
                        return
                    }
                    throw new Error(`HTTP error! status: ${response.status}`)
                }

                const data = await response.json()
                console.log("API 응답 데이터:", data)

                // 데이터 구조 변환
                const transformedProducts = data.map((product) => ({
                    id: product.productId,
                    name: product.productName,
                    category: product.category,
                    price: product.price,
                    stockQuantity: product.stockQuantity,
                    description: product.description,
                    origin: product.origin,
                    salesUnit: product.salesUnit,
                    weight: product.weight,
                    imageUrl: product.imageUrl,
                    createdAt: product.createdAt,
                    updatedAt: product.updatedAt,
                    userId: product.userId,
                    status: "active",
                }))

                setProducts(transformedProducts)
                setFilteredProducts(transformedProducts)
                console.log("변환된 상품 데이터:", transformedProducts)
            } catch (error) {
                console.error("상품 목록 조회 실패:", error)
                setError("상품 목록을 불러오는데 실패했습니다. 다시 시도해주세요.")
            } finally {
                setLoading(false)
            }
        }

        fetchProducts()
    }, [])

    // 드롭다운 외부 클릭 감지
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setOpenDropdown(null)
            }
        }

        document.addEventListener("mousedown", handleClickOutside)
        return () => {
            document.removeEventListener("mousedown", handleClickOutside)
        }
    }, [])

    // 수정 모달 외부 클릭 및 ESC 키 감지
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (editModalRef.current && !editModalRef.current.contains(event.target)) {
                closeEditModal()
            }
        }

        const handleEscKey = (event) => {
            if (event.key === "Escape") {
                closeEditModal()
            }
        }

        if (showEditModal) {
            document.addEventListener("mousedown", handleClickOutside)
            document.addEventListener("keydown", handleEscKey)
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside)
            document.removeEventListener("keydown", handleEscKey)
        }
    }, [showEditModal])

    // 필터링 및 검색 로직
    useEffect(() => {
        let result = [...products]

        if (categoryFilter !== "all") {
            result = result.filter((product) => product.category === categoryFilter)
        }

        if (searchTerm) {
            result = result.filter((product) => product.name.toLowerCase().includes(searchTerm.toLowerCase()))
        }

        switch (sortOption) {
            case "newest":
                result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                break
            case "oldest":
                result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
                break
            case "priceAsc":
                result.sort((a, b) => a.price - b.price)
                break
            case "priceDesc":
                result.sort((a, b) => b.price - a.price)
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
        setCurrentPage(1)
    }, [products, categoryFilter, searchTerm, sortOption])

    // 페이지네이션 로직
    const indexOfLastProduct = currentPage * productsPerPage
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage
    const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct)
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage)

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber)
    }

    const toggleDropdown = (productId) => {
        setOpenDropdown(openDropdown === productId ? null : productId)
    }

    // 삭제 관련 핸들러
    const handleDeleteClick = (product) => {
        setProductToDelete(product)
        setShowDeleteModal(true)
        setOpenDropdown(null)
    }

    const confirmDelete = async () => {
        try {
            const accessToken = localStorage.getItem("accessToken")
            if (!accessToken) {
                showError("로그인이 필요합니다.")
                return
            }

            const response = await fetch(`/api/products/${productToDelete.id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                },
            })

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`)
            }

            const updatedProducts = products.filter((p) => p.id !== productToDelete.id)
            setProducts(updatedProducts)

            showSuccess("상품이 성공적으로 삭제되었습니다.")
        } catch (error) {
            console.error("상품 삭제 실패:", error)
            showError("상품 삭제에 실패했습니다. 다시 시도해주세요.")
        } finally {
            setShowDeleteModal(false)
            setProductToDelete(null)
        }
    }

    // 수정 모달 관련 핸들러
    const handleEditClick = (product) => {
        console.log("=== 수정 모달 열기 ===")
        console.log("선택된 상품:", product)

        setProductToEdit(product)
        setEditFormData({
            productName: product.name || "",
            category: product.category || "",
            stockQuantity: product.stockQuantity?.toString() || "",
            price: product.price?.toString() || "",
            salesUnit: product.salesUnit || "kg",
            description: product.description || "",
            origin: product.origin || "",
            weight: product.weight || "",
        })

        if (product.imageUrl) {
            setEditPreviewUrl(product.imageUrl)
            console.log("기존 이미지 URL:", product.imageUrl)
        } else {
            setEditPreviewUrl(null)
            console.log("기존 이미지 없음")
        }

        setEditProductImage(null)
        setEditError(null)
        setShowEditModal(true)
        setOpenDropdown(null)
    }

    const closeEditModal = () => {
        setShowEditModal(false)
        setProductToEdit(null)
        setEditFormData({
            productName: "",
            category: "",
            stockQuantity: "",
            price: "",
            salesUnit: "kg",
            description: "",
            origin: "",
            weight: "",
        })
        setEditProductImage(null)
        setEditPreviewUrl(null)
        setEditError(null)
    }

    const handleEditFormChange = (e) => {
        const { name, value } = e.target
        setEditFormData({
            ...editFormData,
            [name]: value,
        })
    }

    const handleEditImageChange = (e) => {
        const file = e.target.files[0]
        if (file) {
            console.log("=== 새 이미지 선택 ===")
            console.log("선택된 파일:", file)
            console.log("파일 이름:", file.name)
            console.log("파일 크기:", file.size)
            console.log("파일 타입:", file.type)

            setEditProductImage(file)
            const reader = new FileReader()
            reader.onloadend = () => {
                setEditPreviewUrl(reader.result)
                console.log("미리보기 URL 설정 완료")
            }
            reader.readAsDataURL(file)
        }
    }

    const handleEditImageClick = () => {
        editFileInputRef.current.click()
    }

    const handleEditSubmit = async (e) => {
        e.preventDefault()

        if (editLoading) return

        try {
            setEditLoading(true)
            setEditError(null)

            const accessToken = localStorage.getItem("accessToken")
            if (!accessToken) {
                throw new Error("로그인이 필요합니다.")
            }

            console.log("=== 상품 수정 요청 시작 ===")
            console.log("수정할 상품 ID:", productToEdit.id)
            console.log("기존 상품 데이터:", productToEdit)
            console.log("폼 데이터:", editFormData)
            console.log("새 이미지 파일:", editProductImage)
            console.log("현재 미리보기 URL:", editPreviewUrl)

            const updateData = {
                productName: editFormData.productName,
                category: editFormData.category,
                price: Number(editFormData.price),
                stockQuantity: Number(editFormData.stockQuantity),
                description: editFormData.description,
                origin: editFormData.origin,
                salesUnit: editFormData.salesUnit,
                weight: editFormData.weight,
                // 새 이미지가 선택되었으면 미리보기 URL(Base64) 전송, 아니면 기존 URL 유지
                imageUrl: editProductImage ? editPreviewUrl : productToEdit.imageUrl,
            }

            console.log("=== 이미지 처리 상태 ===")
            console.log("새 이미지 선택됨:", !!editProductImage)
            console.log("기존 이미지 URL:", productToEdit.imageUrl)
            console.log("전송할 imageUrl:", updateData.imageUrl || "없음")

            console.log("=== 백엔드로 전송할 데이터 ===")
            console.log("updateData:", updateData)
            console.log("JSON.stringify(updateData):", JSON.stringify(updateData))

            const response = await fetch(`/api/products/my/${productToEdit.id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${accessToken}`,
                },
                body: JSON.stringify(updateData),
            })

            console.log("=== 백엔드 응답 ===")
            console.log("응답 상태:", response.status)
            console.log("응답 헤더:", response.headers)

            if (!response.ok) {
                if (response.status === 401) {
                    throw new Error("인증이 만료되었습니다. 다시 로그인해주세요.")
                } else if (response.status === 404) {
                    throw new Error("상품을 찾을 수 없습니다.")
                } else if (response.status === 403) {
                    throw new Error("이 상품을 수정할 권한이 없습니다.")
                } else if (response.status === 400) {
                    const errorData = await response.json()
                    console.log("400 에러 응답 데이터:", errorData)
                    throw new Error(`입력 데이터가 올바르지 않습니다: ${errorData.message || ""}`)
                }
                throw new Error(`HTTP error! status: ${response.status}`)
            }

            const responseData = await response.json()
            console.log("백엔드 응답 데이터:", responseData)

            // 로컬 상태 업데이트 시 기존 이미지 URL 유지
            const updatedProducts = products.map((p) =>
                p.id === productToEdit.id
                    ? {
                        ...p,
                        name: updateData.productName,
                        category: updateData.category,
                        price: updateData.price,
                        stockQuantity: updateData.stockQuantity,
                        description: updateData.description,
                        origin: updateData.origin,
                        salesUnit: updateData.salesUnit,
                        weight: updateData.weight,
                        // 기존 이미지 URL 유지 (백엔드에서 이미지 처리가 안되고 있으므로)
                        imageUrl: p.imageUrl,
                    }
                    : p,
            )
            setProducts(updatedProducts)

            closeEditModal()
            showSuccess("상품이 성공적으로 수정되었습니다.")
        } catch (error) {
            console.error("상품 수정 실패:", error)
            setEditError(error.message || "상품 수정에 실패했습니다. 다시 시도해주세요.")
            showError(error.message || "상품 수정에 실패했습니다. 다시 시도해주세요.")
        } finally {
            setEditLoading(false)
        }
    }

    // 유틸리티 함수들
    const getCategoryName = (category) => {
        const categoryMap = {
            // 채소 카테고리
            root_vegetables: "고구마/감자/당근",
            leafy_greens: "시금치/쌈채소/나물",
            leafy_vegetables: "시금치/쌈채소/나물",
            cruciferous_vegetables: "브로콜리/파프리카/양배추",
            allium_vegetables: "양파/대파/마늘/배추",
            fruiting_vegetables: "오이/호박/고추",
            fruit_vegetables: "오이/호박/고추", // 추가된 매핑
            sprouts_mushrooms: "콩나물/버섯",

            // 과일 카테고리
            apple_pear: "사과/배",
            pome_fruits: "사과/배",
            citrus: "귤/오렌지/레몬",
            citrus_fruits: "귤/오렌지/레몬",
            berry: "딸기/블루베리/체리",
            berries: "딸기/블루베리/체리",
            tropical: "바나나/키위/망고",
            tropical_fruits: "바나나/키위/망고",
            stone_fruit: "복숭아/자두/살구",
            stone_fruits: "복숭아/자두/살구",
            melon: "참외/멜론/수박",
            melon_family: "참외/멜론/수박",
            grape: "포도",
            grapes: "포도",

            // 곡물 카테고리
            rice: "쌀",
            mixed_grains: "잡곡",
            mixed_grain: "잡곡", // 추가된 매핑
            brown_rice: "현미",
            nuts: "견과류",

            // 기존 카테고리 (하위 호환성 유지)
            vegetable: "채소",
            fruit: "과일",
            grain: "곡물",
            mushroom: "버섯",
            other: "기타",
        }
        return categoryMap[category] || category
    }

    const formatDate = (dateString) => {
        if (!dateString) return "-"
        try {
            const date = new Date(dateString)
            return date.toLocaleDateString("ko-KR", {
                year: "numeric",
                month: "2-digit",
                day: "2-digit",
            })
        } catch (error) {
            return dateString
        }
    }

    const handleImageError = (e) => {
        if (
            e.target.src !==
            "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIHZpZXdCb3g9IjAgMCA1MCA1MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjUwIiBoZWlnaHQ9IjUwIiBmaWxsPSIjRjVGNUY1Ii8+CjxwYXRoIGQ9Ik0yNSAyMEMyNi4zODA3IDIwIDI3LjUgMTguODgwNyAyNy41IDE3LjVDMjcuNSAxNi4xMTkzIDI2LjM4MDcgMTUgMjUgMTVDMjMuNjE5MyAxNSAyMi41IDE2LjExOTMgMjIuNSAxNy41QzIyLjUgMTguODgwNyAyMy42MTkzIDIwIDI1IDIwWiIgZmlsbD0iIzk5OTk5OSIvPgo8cGF0aCBkPSJNMzUgMzVIMTVWMzBMMjAgMjVMMjUgMzBMMzAgMjVMMzUgMzBWMzVaIiBmaWxsPSIjOTk5OTk5Ii8+Cjwvc3ZnPgo="
        ) {
            e.target.src =
                "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIHZpZXdCb3g9IjAgMCA1MCA1MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjUwIiBoZWlnaHQ9IjUwIiBmaWxsPSIjRjVGNUY1Ii8+CjxwYXRoIGQ9Ik0yNSAyMEMyNi4zODA3IDIwIDI3LjUgMTguODgwNyAyNy41IDE3LjVDMjcuNSAxNi4xMTkzIDI2LjM4MDcgMTUgMjUgMTVDMjMuNjE5MyAxNSAyMi41IDE2LjExOTMgMjIuNSAxNy41QzIyLjUgMTguODgwNyAyMy42MTkzIDIwIDI1IDIwWiIgZmlsbD0iIzk5OTk5OSIvPgo8cGF0aCBkPSJNMzUgMzVIMTVWMzBMMjAgMjVMMjUgMzBMMzAgMjVMMzUgMzBWMzVaIiBmaWxsPSIjOTk5OTk5Ii8+Cjwvc3ZnPgo="
        }
    }

    if (loading) {
        return (
            <div className="registered-products-container">
                <h2 className="page-title">등록 상품 확인</h2>
                <LoadingSpinner />
            </div>
        )
    }

    if (error) {
        return (
            <div className="registered-products-container">
                <h2 className="page-title">등록 상품 확인</h2>
                <div className="error-container">
                    <p className="error-message">{error}</p>
                    <button className="retry-button" onClick={() => window.location.reload()}>
                        다시 시도
                    </button>
                </div>
            </div>
        )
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
                                <Link to="/farmer/product">상품 등록</Link>
                            </li>
                            <li className="active">
                                <Link to="/farmer/RegisteredProductsPage">등록 상품 확인</Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="products-list-container">
                    <div className="products-header">
                        <div className="search-filter-container">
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
                                    <optgroup label="채소">
                                        <option value="root_vegetables">고구마/감자/당근</option>
                                        <option value="leafy_greens">시금치/쌈채소/나물</option>
                                        <option value="cruciferous_vegetables">브로콜리/파프리카/양배추</option>
                                        <option value="allium_vegetables">양파/대파/마늘/배추</option>
                                        <option value="fruiting_vegetables">오이/호박/고추</option>
                                        <option value="sprouts_mushrooms">콩나물/버섯</option>
                                    </optgroup>
                                    <optgroup label="과일">
                                        <option value="apple_pear">사과/배</option>
                                        <option value="citrus">귤/오렌지/레몬</option>
                                        <option value="berry">딸기/블루베리/체리</option>
                                        <option value="tropical">바나나/키위/망고</option>
                                        <option value="stone_fruit">복숭아/자두/살구</option>
                                        <option value="melon">참외/멜론/수박</option>
                                        <option value="grape">포도</option>
                                    </optgroup>
                                    <optgroup label="곡물">
                                        <option value="rice">쌀</option>
                                        <option value="mixed_grains">잡곡</option>
                                        <option value="brown_rice">현미</option>
                                        <option value="nuts">견과류</option>
                                    </optgroup>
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
                            <Link to="/farmer/Product" className="add-product-button">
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
                    </div>

                    <div className="products-table-container">
                        <table className="products-table">
                            <thead>
                            <tr>
                                <th>이미지</th>
                                <th>상품명</th>
                                <th>카테고리</th>
                                <th>가격</th>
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
                                            {product.imageUrl ? (
                                                <img
                                                    src={product.imageUrl || "/placeholder.svg"}
                                                    alt={product.name}
                                                    onError={handleImageError}
                                                />
                                            ) : (
                                                <div className="no-image-placeholder">
                                                    <div className="image-icon">
                                                        <svg
                                                            width="24"
                                                            height="24"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            xmlns="http://www.w3.org/2000/svg"
                                                        >
                                                            <rect
                                                                x="3"
                                                                y="3"
                                                                width="18"
                                                                height="18"
                                                                rx="2"
                                                                ry="2"
                                                                stroke="#9CA3AF"
                                                                strokeWidth="1.5"
                                                                fill="none"
                                                            />
                                                            <circle cx="8.5" cy="8.5" r="1.5" fill="#9CA3AF" />
                                                            <polyline points="21,15 16,10 5,21" stroke="#9CA3AF" strokeWidth="1.5" fill="none" />
                                                        </svg>
                                                    </div>
                                                    <span className="no-image-text">이미지 없음</span>
                                                </div>
                                            )}
                                        </td>
                                        <td className="product-name">{product.name}</td>
                                        <td>{getCategoryName(product.category)}</td>
                                        <td className="product-price">{product.price.toLocaleString()}원</td>
                                        <td>{product.stockQuantity}</td>
                                        <td>{formatDate(product.createdAt)}</td>
                                        <td>
                        <span className={`status-badge ${product.status}`}>
                          {product.status === "active" ? "판매중" : "품절"}
                        </span>
                                        </td>
                                        <td className="action-buttons">
                                            <div className="dropdown-container" ref={openDropdown === product.id ? dropdownRef : null}>
                                                <button
                                                    className="dropdown-trigger"
                                                    onClick={() => toggleDropdown(product.id)}
                                                    aria-label="상품 관리 메뉴"
                                                >
                                                    <svg
                                                        width="20"
                                                        height="20"
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        xmlns="http://www.w3.org/2000/svg"
                                                    >
                                                        <circle cx="12" cy="12" r="1" fill="currentColor" />
                                                        <circle cx="12" cy="5" r="1" fill="currentColor" />
                                                        <circle cx="12" cy="19" r="1" fill="currentColor" />
                                                    </svg>
                                                </button>
                                                {openDropdown === product.id && (
                                                    <div className="dropdown-menu">
                                                        <button className="dropdown-item" onClick={() => handleEditClick(product)}>
                                                            <svg
                                                                width="16"
                                                                height="16"
                                                                viewBox="0 0 24 24"
                                                                fill="none"
                                                                xmlns="http://www.w3.org/2000/svg"
                                                            >
                                                                <path
                                                                    d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
                                                                    stroke="currentColor"
                                                                    strokeWidth="2"
                                                                    strokeLinecap="round"
                                                                    strokeLinejoin="round"
                                                                />
                                                                <path
                                                                    d="m18.5 2.5 3 3L12 15l-4 1 1-4 9.5-9.5z"
                                                                    stroke="currentColor"
                                                                    strokeWidth="2"
                                                                    strokeLinecap="round"
                                                                    strokeLinejoin="round"
                                                                />
                                                            </svg>
                                                            상품 수정
                                                        </button>
                                                        <button className="dropdown-item delete" onClick={() => handleDeleteClick(product)}>
                                                            <svg
                                                                width="16"
                                                                height="16"
                                                                viewBox="0 0 24 24"
                                                                fill="none"
                                                                xmlns="http://www.w3.org/2000/svg"
                                                            >
                                                                <polyline
                                                                    points="3,6 5,6 21,6"
                                                                    stroke="currentColor"
                                                                    strokeWidth="2"
                                                                    strokeLinecap="round"
                                                                    strokeLinejoin="round"
                                                                />
                                                                <path
                                                                    d="m19,6v14a2,2 0 0,1 -2,2H7a2,2 0 0,1 -2,-2V6m3,0V4a2,2 0 0,1 2,-2h4a2,2 0 0,1 2,2v2"
                                                                    stroke="currentColor"
                                                                    strokeWidth="2"
                                                                    strokeLinecap="round"
                                                                    strokeLinejoin="round"
                                                                />
                                                            </svg>
                                                            상품 삭제
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="8" className="no-products">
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
            {showDeleteModal &&
                ReactDOM.createPortal(
                    <div
                        className="modal-overlay"
                        onClick={(e) => {
                            if (e.target.classList.contains("modal-overlay")) {
                                setShowDeleteModal(false)
                            }
                        }}
                    >
                        <div className="delete-modal" onClick={(e) => e.stopPropagation()}>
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
                    </div>,
                    document.body,
                )}

            {/* 상품 수정 모달 */}
            {showEditModal &&
                ReactDOM.createPortal(
                    <div
                        className="modal-overlay"
                        onClick={(e) => {
                            if (e.target.classList.contains("modal-overlay")) {
                                closeEditModal()
                            }
                        }}
                    >
                        <div className="edit-product-modal" ref={editModalRef} onClick={(e) => e.stopPropagation()}>
                            <div className="modal-header">
                                <h2>상품 수정</h2>
                                <button className="close-button" onClick={closeEditModal} aria-label="닫기">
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
                                        <line x1="18" y1="6" x2="6" y2="18"></line>
                                        <line x1="6" y1="6" x2="18" y2="18"></line>
                                    </svg>
                                </button>
                            </div>

                            <div className="modal-content">
                                {editError && <div className="error-message">{editError}</div>}

                                <form onSubmit={handleEditSubmit}>
                                    <div className="form-row">
                                        <div className="form-group full-width">
                                            <label htmlFor="productName">상품명</label>
                                            <input
                                                type="text"
                                                id="productName"
                                                name="productName"
                                                value={editFormData.productName}
                                                onChange={handleEditFormChange}
                                                placeholder="상품명을 입력해주세요."
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="form-row">
                                        <div className="form-group">
                                            <label htmlFor="category">카테고리</label>
                                            <select
                                                id="category"
                                                name="category"
                                                value={editFormData.category}
                                                onChange={handleEditFormChange}
                                                required
                                            >
                                                <option value="">카테고리를 선택해주세요.</option>

                                                <optgroup label="채소">
                                                    <option value="root_vegetables">고구마/감자/당근</option>
                                                    <option value="leafy_greens">시금치/쌈채소/나물</option>
                                                    <option value="cruciferous_vegetables">브로콜리/파프리카/양배추</option>
                                                    <option value="allium_vegetables">양파/대파/마늘/배추</option>
                                                    <option value="fruiting_vegetables">오이/호박/고추</option>
                                                    <option value="sprouts_mushrooms">콩나물/버섯</option>
                                                </optgroup>

                                                <optgroup label="과일">
                                                    <option value="apple_pear">사과/배</option>
                                                    <option value="citrus">귤/오렌지/레몬</option>
                                                    <option value="berry">딸기/블루베리/체리</option>
                                                    <option value="tropical">바나나/키위/망고</option>
                                                    <option value="stone_fruit">복숭아/자두/살구</option>
                                                    <option value="melon">참외/멜론/수박</option>
                                                    <option value="grape">포도</option>
                                                </optgroup>

                                                <optgroup label="곡물">
                                                    <option value="rice">쌀</option>
                                                    <option value="mixed_grains">잡곡</option>
                                                    <option value="brown_rice">현미</option>
                                                    <option value="nuts">견과류</option>
                                                </optgroup>

                                                <optgroup label="기타">
                                                    <option value="other">기타</option>
                                                </optgroup>
                                            </select>
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="stockQuantity">재고 수량</label>
                                            <input
                                                type="number"
                                                id="stockQuantity"
                                                name="stockQuantity"
                                                value={editFormData.stockQuantity}
                                                onChange={handleEditFormChange}
                                                placeholder="재고 수량을 입력해주세요."
                                                required
                                                min="0"
                                            />
                                        </div>
                                    </div>

                                    <div className="form-row">
                                        <div className="form-group">
                                            <label htmlFor="price">가격 (원)</label>
                                            <input
                                                type="number"
                                                id="price"
                                                name="price"
                                                value={editFormData.price}
                                                onChange={handleEditFormChange}
                                                placeholder="가격을 입력해주세요."
                                                required
                                                min="0"
                                            />
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="salesUnit">판매 단위</label>
                                            <select
                                                id="salesUnit"
                                                name="salesUnit"
                                                value={editFormData.salesUnit}
                                                onChange={handleEditFormChange}
                                            >
                                                <option value="kg">kg</option>
                                                <option value="g">g</option>
                                                <option value="개">개</option>
                                                <option value="박스">박스</option>
                                                <option value="묶음">묶음</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="form-row">
                                        <div className="form-group">
                                            <label htmlFor="origin">원산지</label>
                                            <input
                                                type="text"
                                                id="origin"
                                                name="origin"
                                                value={editFormData.origin}
                                                onChange={handleEditFormChange}
                                                placeholder="원산지를 입력해주세요."
                                                required
                                            />
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="weight">중량</label>
                                            <input
                                                type="text"
                                                id="weight"
                                                name="weight"
                                                value={editFormData.weight}
                                                onChange={handleEditFormChange}
                                                placeholder="중량을 입력해주세요 (예: 1kg, 500g)"
                                            />
                                        </div>
                                    </div>

                                    <div className="form-row">
                                        <div className="form-group full-width">
                                            <label>상품 이미지</label>
                                            <div className="image-upload-container" onClick={handleEditImageClick}>
                                                {editPreviewUrl ? (
                                                    <img
                                                        src={editPreviewUrl || "/placeholder.svg"}
                                                        alt="상품 이미지 미리보기"
                                                        className="image-preview"
                                                    />
                                                ) : (
                                                    <div className="image-placeholder">
                                                        <div className="placeholder-icon">
                                                            <svg
                                                                xmlns="http://www.w3.org/2000/svg"
                                                                width="40"
                                                                height="40"
                                                                viewBox="0 0 24 24"
                                                                fill="none"
                                                                stroke="currentColor"
                                                                strokeWidth="2"
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                            >
                                                                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                                                                <circle cx="8.5" cy="8.5" r="1.5" />
                                                                <polyline points="21 15 16 10 5 21" />
                                                            </svg>
                                                        </div>
                                                        <p>이미지 선택</p>
                                                    </div>
                                                )}
                                                <input
                                                    type="file"
                                                    id="editProductImage"
                                                    name="editProductImage"
                                                    onChange={handleEditImageChange}
                                                    accept="image/*"
                                                    className="hidden-file-input"
                                                    ref={editFileInputRef}
                                                    style={{ display: "none" }}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="form-row">
                                        <div className="form-group full-width">
                                            <label htmlFor="description">상품 설명</label>
                                            <textarea
                                                id="description"
                                                name="description"
                                                value={editFormData.description}
                                                onChange={handleEditFormChange}
                                                placeholder="상품 설명을 입력해주세요."
                                                rows="5"
                                            />
                                        </div>
                                    </div>

                                    <div className="form-actions">
                                        <button type="button" className="cancel-button" onClick={closeEditModal} disabled={editLoading}>
                                            취소
                                        </button>
                                        <button type="submit" className="submit-button" disabled={editLoading}>
                                            {editLoading ? "수정 중..." : "수정 완료"}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>,
                    document.body,
                )}

            {/* 커스텀 알럿 컴포넌트 */}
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
        </div>
    )
}

export default RegisteredProductsList
