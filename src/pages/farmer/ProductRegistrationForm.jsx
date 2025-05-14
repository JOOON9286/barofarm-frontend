"use client"

import { useState, useRef } from "react"
import { useNavigate } from "react-router-dom"
import Header from "../../components/layout/Header"
import Footer from "../../components/layout/Footer"
import "../../styles/components/sections/ProductRegistrationForm.css"

const ProductRegistrationForm = () => {
    const navigate = useNavigate()
    const [productData, setProductData] = useState({
        name: "",
        category: "",
        quantity: "",
        price: "",
        unit: "kg",
        deliveryTime: "",
        description: "",
        isOrganic: false,
        origin: "",
        harvestDate: "",
        expiryDate: "",
        discount: 0,
    })

    const [productImage, setProductImage] = useState(null)
    const [previewUrl, setPreviewUrl] = useState(null)
    const fileInputRef = useRef(null)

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

    const handleSubmit = (e) => {
        e.preventDefault()

        // 상품 ID 생성 (실제로는 서버에서 생성됨)
        const productId = Date.now()

        // 현재 날짜를 YYYY-MM-DD 형식으로 변환
        const today = new Date()
        const createdAt = today.toISOString().split("T")[0]

        // 저장할 상품 데이터 생성
        const newProduct = {
            id: productId,
            ...productData,
            price: Number(productData.price),
            discount: Number(productData.discount),
            stock: Number(productData.quantity),
            createdAt: createdAt,
            status: "active",
            image: previewUrl || "/placeholder.svg?height=80&width=80",
        }

        // localStorage에서 기존 상품 목록 가져오기
        const existingProducts = JSON.parse(localStorage.getItem("registeredProducts") || "[]")

        // 새 상품 추가
        const updatedProducts = [...existingProducts, newProduct]

        // localStorage에 저장
        localStorage.setItem("registeredProducts", JSON.stringify(updatedProducts))

        // 성공 메시지 표시
        alert("상품이 성공적으로 등록되었습니다.")

        // 등록 상품 확인 페이지로 이동
        navigate("/farmer/product/registerproductlist")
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

                        <form className="registration-form" onSubmit={handleSubmit}>
                            <div className="form-row">
                                <div className="form-group full-width">
                                    <label htmlFor="name">상품명</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={productData.name}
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
                                        <option value="vegetable">채소</option>
                                        <option value="fruit">과일</option>
                                        <option value="grain">곡물</option>
                                        <option value="mushroom">버섯</option>
                                        <option value="nut">견과류</option>
                                        <option value="other">기타</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="quantity">수량</label>
                                    <div className="quantity-input-group">
                                        <input
                                            type="number"
                                            id="quantity"
                                            name="quantity"
                                            value={productData.quantity}
                                            onChange={handleChange}
                                            placeholder="수량을 입력해주세요."
                                            required
                                            min="1"
                                        />
                                        <select id="unit" name="unit" value={productData.unit} onChange={handleChange}>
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
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="deliveryTime">배달시간</label>
                                    <input
                                        type="time"
                                        id="deliveryTime"
                                        name="deliveryTime"
                                        value={productData.deliveryTime}
                                        onChange={handleChange}
                                        required
                                    />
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
                                    <label htmlFor="discount">할인율 (%)</label>
                                    <input
                                        type="number"
                                        id="discount"
                                        name="discount"
                                        value={productData.discount}
                                        onChange={handleChange}
                                        placeholder="할인율을 입력해주세요."
                                        min="0"
                                        max="100"
                                    />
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
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="expiryDate">유통기한</label>
                                    <input
                                        type="date"
                                        id="expiryDate"
                                        name="expiryDate"
                                        value={productData.expiryDate}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group checkbox-group">
                                    <input
                                        type="checkbox"
                                        id="isOrganic"
                                        name="isOrganic"
                                        checked={productData.isOrganic}
                                        onChange={handleChange}
                                    />
                                    <label htmlFor="isOrganic">유기농 인증 상품</label>
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group full-width">
                                    <label>상품 이미지</label>
                                    <div className="image-upload-container" onClick={handleImageClick}>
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
                                <button type="button" className="cancel-button" onClick={handleCancel}>
                                    취소
                                </button>
                                <button type="submit" className="submit-button">
                                    등록하기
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
