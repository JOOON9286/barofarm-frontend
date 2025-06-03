"use client"

import { useState, useRef, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import "../../styles/components/sections/ProductRegistrationForm.css"

const ProductEditForm = () => {
    const navigate = useNavigate()
    const { productId } = useParams()
    const [loading, setLoading] = useState(true)
    const [submitting, setSubmitting] = useState(false)
    const [notFound, setNotFound] = useState(false)
    const [error, setError] = useState(null)

    const [productData, setProductData] = useState({
        productName: "",
        category: "",
        stockQuantity: "",
        price: "",
        salesUnit: "kg",
        description: "",
        origin: "",
        weight: "",
    })

    const [productImage, setProductImage] = useState(null)
    const [previewUrl, setPreviewUrl] = useState(null)
    const fileInputRef = useRef(null)

    // 상품 데이터 불러오기
    useEffect(() => {
        const loadProductData = async () => {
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

                // API 호출로 상품 데이터 가져오기
                const response = await fetch(`/api/products/my/${productId}`, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${accessToken}`,
                    },
                })

                if (!response.ok) {
                    if (response.status === 401) {
                        setError("인증이 만료되었습니다. 다시 로그인해주세요.")
                        // 토큰 만료 시 로그인 페이지로 리다이렉트
                        localStorage.removeItem("accessToken")
                        localStorage.removeItem("refreshToken")
                        localStorage.removeItem("userName")
                        localStorage.removeItem("userId")
                        localStorage.removeItem("userEmail")
                        window.location.href = "/auth/login"
                        return
                    } else if (response.status === 404) {
                        setNotFound(true)
                        setLoading(false)
                        return
                    } else if (response.status === 403) {
                        setError("이 상품에 접근할 권한이 없습니다.")
                        setLoading(false)
                        return
                    }
                    throw new Error(`HTTP error! status: ${response.status}`)
                }

                const product = await response.json()
                console.log("API 응답 데이터:", product)

                // 백엔드 응답을 프론트엔드 형식에 맞게 변환
                setProductData({
                    productName: product.productName || "",
                    category: product.category || "",
                    stockQuantity: product.stockQuantity?.toString() || "",
                    price: product.price?.toString() || "",
                    salesUnit: product.salesUnit || "kg",
                    description: product.description || "",
                    origin: product.origin || "",
                    weight: product.weight || "",
                })

                // 이미지 미리보기 설정
                if (product.imageUrl) {
                    setPreviewUrl(product.imageUrl)
                }

                setLoading(false)
            } catch (error) {
                console.error("상품 데이터 로드 실패:", error)
                setError("상품 정보를 불러오는데 실패했습니다.")
                setLoading(false)
            }
        }

        if (productId) {
            loadProductData()
        }
    }, [productId])

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target
        setProductData({
            ...productData,
            [name]: type === "checkbox" ? checked : value,
        })
    }

    const handleImageChange = (e) => {
        const file = e.target.files[0]
        if (file) {
            setProductImage(file)
            const reader = new FileReader()
            reader.onloadend = () => {
                setPreviewUrl(reader.result)
            }
            reader.readAsDataURL(file)
        }
    }

    const handleImageClick = () => {
        fileInputRef.current.click()
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (submitting) return // 중복 제출 방지

        try {
            setSubmitting(true)
            setError(null)

            // 인증 토큰 가져오기
            const accessToken = localStorage.getItem("accessToken")
            if (!accessToken) {
                alert("로그인이 필요합니다.")
                return
            }

            // 백엔드 API에 맞는 데이터 구조로 변환
            const updateData = {
                productName: productData.productName,
                category: productData.category,
                price: Number(productData.price),
                stockQuantity: Number(productData.stockQuantity),
                description: productData.description,
                origin: productData.origin,
                salesUnit: productData.salesUnit,
                weight: productData.weight,
                // 이미지는 별도 처리 필요 (현재는 기존 이미지 유지)
            }

            console.log("전송할 데이터:", updateData)

            // PUT API 호출
            const response = await fetch(`/api/products/my/${productId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${accessToken}`,
                },
                body: JSON.stringify(updateData),
            })

            if (!response.ok) {
                if (response.status === 401) {
                    alert("인증이 만료되었습니다. 다시 로그인해주세요.")
                    localStorage.removeItem("accessToken")
                    localStorage.removeItem("refreshToken")
                    localStorage.removeItem("userName")
                    localStorage.removeItem("userId")
                    localStorage.removeItem("userEmail")
                    window.location.href = "/auth/login"
                    return
                } else if (response.status === 404) {
                    alert("상품을 찾을 수 없습니다.")
                    return
                } else if (response.status === 403) {
                    alert("이 상품을 수정할 권한이 없습니다.")
                    return
                } else if (response.status === 400) {
                    const errorData = await response.json()
                    alert(`입력 데이터가 올바르지 않습니다: ${errorData.message || ""}`)
                    return
                }
                throw new Error(`HTTP error! status: ${response.status}`)
            }

            const updatedProduct = await response.json()
            console.log("수정된 상품 데이터:", updatedProduct)

            // 성공 메시지 표시
            alert("상품이 성공적으로 수정되었습니다.")

            // 등록 상품 확인 페이지로 이동
            navigate("/farmer/RegisteredProductsPage")
        } catch (error) {
            console.error("상품 수정 실패:", error)
            alert("상품 수정에 실패했습니다. 다시 시도해주세요.")
        } finally {
            setSubmitting(false)
        }
    }

    const handleCancel = () => {
        // 취소 시 등록 상품 확인 페이지로 이동
        navigate("/farmer/RegisteredProductsPage")
    }

    if (loading) {
        return (
            <div className="product-registration-container">
                <div className="loading-message">상품 정보를 불러오는 중입니다...</div>
            </div>
        )
    }

    if (notFound) {
        return (
            <div className="product-registration-container">
                <div className="error-message">
                    <h2>상품을 찾을 수 없습니다</h2>
                    <p>요청하신 상품 정보를 찾을 수 없습니다.</p>
                    <button className="submit-button" onClick={() => navigate("/farmer/RegisteredProductsPage")}>
                        상품 목록으로 돌아가기
                    </button>
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="product-registration-container">
                <div className="error-message">
                    <h2>오류가 발생했습니다</h2>
                    <p>{error}</p>
                    <button className="submit-button" onClick={() => navigate("/farmer/RegisteredProductsPage")}>
                        상품 목록으로 돌아가기
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="product-registration-container">
            <h2 className="page-title">상품 수정</h2>

            <div className="registration-content">
                <div className="sidebar">
                    <div className="sidebar-section active">
                        <h3>상품관리</h3>
                        <ul>
                            <li>
                                <a href="/farmer/product">상품 등록</a>
                            </li>
                            <li className="active">
                                <a href="/farmer/RegisteredProductsPage">등록 상품 확인</a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="registration-form-container">
                    <h3 className="section-title">상품정보 수정</h3>

                    <form className="registration-form" onSubmit={handleSubmit}>
                        <div className="form-row">
                            <div className="form-group full-width">
                                <label htmlFor="productName">상품명</label>
                                <input
                                    type="text"
                                    id="productName"
                                    name="productName"
                                    value={productData.productName}
                                    onChange={handleChange}
                                    placeholder="상품명을 입력해주세요."
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="category">카테고리</label>
                                <select id="category" name="category" value={productData.category} onChange={handleChange} required>
                                    <option value="">카테고리를 선택해주세요.</option>
                                    <optgroup label="채소">
                                        <option value="root_vegetables">고구마/감자/당근</option>
                                        <option value="leafy_greens">시금치/쌈채소/나물</option>
                                        <option value="cruciferous_vegetables">브로콜리/파프리카/양배추</option>
                                        <option value="allium_vegetables">양파/대파/마늘/배추</option>
                                        <option value="fruit_vegetables">오이/호박/고추</option>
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
                                        <option value="mixed_grain">잡곡</option>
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
                                    value={productData.stockQuantity}
                                    onChange={handleChange}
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
                                    value={productData.price}
                                    onChange={handleChange}
                                    placeholder="가격을 입력해주세요."
                                    required
                                    min="0"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="salesUnit">판매 단위</label>
                                <select id="salesUnit" name="salesUnit" value={productData.salesUnit} onChange={handleChange}>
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
                                    value={productData.origin}
                                    onChange={handleChange}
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
                                    value={productData.weight}
                                    onChange={handleChange}
                                    placeholder="중량을 입력해주세요 (예: 1kg, 500g)"
                                />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group full-width">
                                <label>상품 이미지</label>
                                <div className="image-upload-container" onClick={handleImageClick}>
                                    {previewUrl ? (
                                        <img src={previewUrl || "/placeholder.svg"} alt="상품 이미지 미리보기" className="image-preview" />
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
                                        id="productImage"
                                        name="productImage"
                                        onChange={handleImageChange}
                                        accept="image/*"
                                        className="hidden-file-input"
                                        ref={fileInputRef}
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
                                    value={productData.description}
                                    onChange={handleChange}
                                    placeholder="상품 설명을 입력해주세요."
                                    rows="5"
                                ></textarea>
                            </div>
                        </div>

                        <div className="form-actions">
                            <button type="button" className="cancel-button" onClick={handleCancel} disabled={submitting}>
                                취소
                            </button>
                            <button type="submit" className="submit-button" disabled={submitting}>
                                {submitting ? "수정 중..." : "수정 완료"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default ProductEditForm
