"use client"

import { useState, useRef, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import "../../styles/components/sections/ProductRegistrationForm.css"

const ProductRegistrationForm = () => {
    const navigate = useNavigate()
    const [productData, setProductData] = useState({
        productName: "", // 엔티티와 일치하도록 name → productName으로 변경
        category: "",
        stockQuantity: "", // 엔티티와 일치하도록 quantity → stockQuantity으로 변경
        price: "",
        salesUnit: "", // 판매 단위 (예: 1팩) - 새로 추가
        unit: "kg", // 무게 단위 (기존 필드)
        weight: "", // 중량 (예: 1~5kg) - 사용자 직접 입력으로 변경
        description: "",
        origin: "",
        harvestDate: "",
    })

    const [productImage, setProductImage] = useState(null)
    const [previewUrl, setPreviewUrl] = useState(null)
    const fileInputRef = useRef(null)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState(null)
    const [token, setToken] = useState("")
    const [userId, setUserId] = useState(null)

    // 컴포넌트 마운트 시 로컬 스토리지에서 토큰과 사용자 ID 가져오기
    useEffect(() => {
        // 여러 가능한 토큰 키 이름 확인
        const accessToken = localStorage.getItem("accessToken")
        const authToken = localStorage.getItem("authToken")
        const jwtToken = localStorage.getItem("jwtToken")
        const simpleToken = localStorage.getItem("token")

        // 사용자 ID 가져오기
        const storedUserId = localStorage.getItem("userId")
        if (storedUserId) {
            setUserId(storedUserId)
            console.log("사용자 ID:", storedUserId)
        }

        // 사용 가능한 토큰 설정 (우선순위 순)
        if (accessToken) {
            setToken(accessToken)
            console.log("accessToken을 사용합니다.")
        } else if (authToken) {
            setToken(authToken)
            console.log("authToken을 사용합니다.")
        } else if (jwtToken) {
            setToken(jwtToken)
            console.log("jwtToken을 사용합니다.")
        } else if (simpleToken) {
            setToken(simpleToken)
            console.log("token을 사용합니다.")
        } else {
            console.log("저장된 토큰을 찾을 수 없습니다.")
        }
    }, [])

    // 자동 계산 로직 제거 (weight는 사용자가 직접 입력)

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
        setIsLoading(true)
        setError(null)

        // 로컬 스토리지에 상품 저장 함수
        const saveProductToLocalStorage = () => {
            try {
                // 상품 ID 생성
                const productId = Date.now()

                // 현재 날짜를 YYYY-MM-DD 형식으로 변환
                const today = new Date()
                const createdAt = today.toISOString().split("T")[0]

                // 저장할 상품 데이터 생성
                const newProduct = {
                    productId: productId,
                    ...productData,
                    price: Number(productData.price),
                    createdAt: createdAt,
                    updatedAt: createdAt,
                    imageUrl: previewUrl || "/placeholder.svg?height=80&width=80",
                    userId: userId || "unknown", // 사용자 ID 저장
                }

                // localStorage에서 기존 상품 목록 가져오기
                const existingProducts = JSON.parse(localStorage.getItem("registeredProducts") || "[]")

                // 새 상품 추가
                const updatedProducts = [...existingProducts, newProduct]

                // localStorage에 저장
                localStorage.setItem("registeredProducts", JSON.stringify(updatedProducts))

                toast.success("상품이 로컬 스토리지에 저장되었습니다.")

                // 등록 상품 확인 페이지로 이동
                navigate("/farmer/product/registerproductlist")
            } catch (localStorageError) {
                console.error("로컬 스토리지 저장 오류:", localStorageError)
                toast.error("로컬 스토리지 저장에 실패했습니다.")
            }
        }

        try {
            // 토큰이 없으면 로컬 스토리지에 저장
            if (!token) {
                console.warn("토큰이 없습니다. 로컬 스토리지에 저장합니다.")
                saveProductToLocalStorage()
                return
            }

            // 이미지 업로드가 필요한 경우 먼저 이미지를 업로드하고 URL을 받아야 함
            let imageUrl = null
            if (productImage) {
                // 실제로는 이미지 업로드 API를 호출하고 URL을 받아야 함
                // 예: imageUrl = await uploadImage(productImage);
                imageUrl = previewUrl // 임시로 미리보기 URL 사용
            }

            // 현재 날짜 및 시간
            const now = new Date().toISOString()

            // 백엔드에 전송할 데이터 준비 (JSON 형식)
            const productRequestData = {
                productName: productData.productName,
                category: productData.category,
                stockQuantity: productData.stockQuantity, // String 타입 유지
                price: Number.parseInt(productData.price, 10), // int 타입으로 변환
                salesUnit: productData.salesUnit || `${productData.stockQuantity}${productData.unit}`, // 판매 단위
                weight: productData.weight, // 사용자가 직접 입력한 중량
                description: productData.description || "",
                origin: productData.origin,
                imageUrl: imageUrl,
                // ISO 형식 날짜 문자열 - 백엔드에서 LocalDateTime으로 변환 필요
                createdAt: now,
                updatedAt: now,
                // 백엔드에서 userId로 User 객체를 찾아 설정해야 함
                userId: userId,
            }

            // 디버깅을 위해 전송 데이터 로깅 추가
            console.log("전송할 데이터:", productRequestData)
            console.log("salesUnit 값:", productRequestData.salesUnit)
            console.log("weight 값:", productRequestData.weight)

            // API 요청 옵션
            const requestOptions = {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(productRequestData),
            }

            // API 요청 보내기
            const response = await fetch("/api/products", requestOptions)

            // 응답 확인
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}))
                throw new Error(errorData.message || `서버 오류: ${response.status}`)
            }

            const result = await response.json().catch(() => ({}))

            // 성공 메시지 표시
            toast.success("상품이 성공적으로 등록되었습니다.")

            // 등록 상품 확인 페이지로 이동
            navigate("/farmer/product/registerproductlist")
        } catch (err) {
            console.error("상품 등록 오류:", err)
            setError(err.message || "상품 등록 중 오류가 발생했습니다.")
            toast.error(err.message || "상품 등록 중 오류가 발생했습니다.")

            // 오류 발생 시 로컬 스토리지에 백업 저장 (선택적)
            const saveToLocalStorageConfirm = window.confirm("서버 저장에 실패했습니다. 로컬에 임시 저장하시겠습니까?")

            if (saveToLocalStorageConfirm) {
                saveProductToLocalStorage()
            }
        } finally {
            setIsLoading(false)
        }
    }

    const handleCancel = () => {
        // 취소 시 등록 상품 확인 페이지로 이동
        navigate("/farmer/product/registerproductlist")
    }

    return (
        <>
            <div className="product-registration-container">
                <h2 className="page-title">상품 등록</h2>

                <div className="registration-content">
                    <div className="sidebar">
                        <div className="sidebar-section active">
                            <h3>상품관리</h3>
                            <ul>
                                <li className="active">
                                    <a href="/farmer/product">상품 등록</a>
                                </li>
                                <li>
                                    <a href="/farmer/product/registerproductlist">등록 상품 확인</a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="registration-form-container">
                        <h3 className="section-title">상품정보</h3>

                        {error && (
                            <div className="error-message">
                                <p>{error}</p>
                            </div>
                        )}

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
                                        disabled={isLoading}
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="category">카테고리</label>
                                    <select
                                        id="category"
                                        name="category"
                                        value={productData.category}
                                        onChange={handleChange}
                                        required
                                        disabled={isLoading}
                                    >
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
                                    <div className="quantity-input-group">
                                        <input
                                            type="number"
                                            id="stockQuantity"
                                            name="stockQuantity"
                                            value={productData.stockQuantity}
                                            onChange={handleChange}
                                            placeholder="수량을 입력해주세요."
                                            required
                                            min="1"
                                            disabled={isLoading}
                                        />
                                        <select id="unit" name="unit" value={productData.unit} onChange={handleChange} disabled={isLoading}>
                                            <option value="kg">kg</option>
                                            <option value="g">g</option>
                                            <option value="개">개</option>
                                            <option value="박스">박스</option>
                                            <option value="묶음">묶음</option>
                                        </select>
                                    </div>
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
                                        disabled={isLoading}
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="salesUnit">판매 단위</label>
                                    <input
                                        type="text"
                                        id="salesUnit"
                                        name="salesUnit"
                                        value={productData.salesUnit}
                                        onChange={handleChange}
                                        placeholder="예: 1팩, 1묶음 (미입력시 자동 계산)"
                                        disabled={isLoading}
                                    />
                                    {!productData.salesUnit && (
                                        <small className="form-text text-muted">
                                            미입력시 "{productData.stockQuantity}
                                            {productData.unit}"으로 자동 설정됩니다.
                                        </small>
                                    )}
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
                                        disabled={isLoading}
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
                                        placeholder="예: 1~5kg, 약 500g, 2kg 내외"
                                        disabled={isLoading}
                                        required
                                    />
                                    <small className="form-text text-muted">
                                        농산물의 실제 중량을 입력해주세요. (예: 1~5kg, 약 500g)
                                    </small>
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="harvestDate">수확일</label>
                                    <input
                                        type="date"
                                        id="harvestDate"
                                        name="harvestDate"
                                        value={productData.harvestDate}
                                        onChange={handleChange}
                                        disabled={isLoading}
                                    />
                                </div>

                                <div className="form-group">{/* 빈 공간 유지 (레이아웃 일관성을 위해) */}</div>
                            </div>

                            <div className="form-row">
                                <div className="form-group full-width">
                                    <label>상품 이미지</label>
                                    <div
                                        className={`image-upload-container ${isLoading ? "disabled" : ""}`}
                                        onClick={isLoading ? null : handleImageClick}
                                    >
                                        {previewUrl ? (
                                            <img
                                                src={previewUrl || "/placeholder.svg"}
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
                                            id="productImage"
                                            name="productImage"
                                            onChange={handleImageChange}
                                            accept="image/*"
                                            className="hidden-file-input"
                                            ref={fileInputRef}
                                            disabled={isLoading}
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
                                        disabled={isLoading}
                                    ></textarea>
                                </div>
                            </div>

                            <div className="form-actions">
                                <button type="button" className="cancel-button" onClick={handleCancel} disabled={isLoading}>
                                    취소
                                </button>
                                <button type="submit" className="submit-button" disabled={isLoading}>
                                    {isLoading ? "등록 중..." : "등록하기"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ProductRegistrationForm
