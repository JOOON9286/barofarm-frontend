"use client"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import Header from "../components/layout/Header"
import Footer from "../components/layout/Footer"
import { getLocalCart, removeFromLocalCart, updateLocalCartQuantity } from "../utils/cartUtils"
import "../styles/pages/Cart.css"

function Cart() {
    const navigate = useNavigate()
    const [localCart, setLocalCart] = useState([])
    const [selectedItems, setSelectedItems] = useState({})
    const [quantities, setQuantities] = useState({})
    const [isLoggedIn, setIsLoggedIn] = useState(false)

    // 로그인 상태 확인
    useEffect(() => {
        const token = localStorage.getItem("accessToken")
        setIsLoggedIn(!!token)
    }, [])

    // 로컬 장바구니 불러오기
    const loadLocalCart = () => {
        const cart = getLocalCart()
        setLocalCart(cart)

        // 초기 수량 설정
        const initialQuantities = {}
        const initialSelected = {}
        cart.forEach((item) => {
            initialQuantities[item.productId] = item.quantity
            initialSelected[item.productId] = true // 기본적으로 모든 상품 선택
        })
        setQuantities(initialQuantities)
        setSelectedItems(initialSelected)
    }

    useEffect(() => {
        loadLocalCart()
    }, [])

    // 상품 선택/해제
    const handleSelectItem = (productId) => {
        setSelectedItems((prev) => ({
            ...prev,
            [productId]: !prev[productId],
        }))
    }

    // 전체 선택/해제
    const handleSelectAll = () => {
        const allSelected = localCart.every((item) => selectedItems[item.productId])
        const newSelectedItems = {}
        localCart.forEach((item) => {
            newSelectedItems[item.productId] = !allSelected
        })
        setSelectedItems(newSelectedItems)
    }

    // 수량 변경
    const handleQuantityChange = (productId, change) => {
        const newQuantity = Math.max(1, (quantities[productId] || 1) + change)
        setQuantities((prev) => ({
            ...prev,
            [productId]: newQuantity,
        }))

        // 로컬 스토리지 업데이트
        updateLocalCartQuantity(productId, newQuantity)
        loadLocalCart()
    }

    // 상품 제거
    const handleRemoveItem = (productId) => {
        if (window.confirm("이 상품을 장바구니에서 제거하시겠습니까?")) {
            removeFromLocalCart(productId)
            loadLocalCart()

            // 선택 상태에서도 제거
            setSelectedItems((prev) => {
                const updated = { ...prev }
                delete updated[productId]
                return updated
            })
        }
    }

    // 선택된 상품들 삭제
    const handleDeleteSelected = () => {
        const selectedProductIds = Object.keys(selectedItems).filter((id) => selectedItems[id])
        if (selectedProductIds.length === 0) {
            alert("삭제할 상품을 선택해주세요.")
            return
        }

        if (window.confirm(`선택된 ${selectedProductIds.length}개 상품을 삭제하시겠습니까?`)) {
            selectedProductIds.forEach((productId) => {
                removeFromLocalCart(Number.parseInt(productId))
            })
            loadLocalCart()
        }
    }

    // 선택된 상품들의 총 가격 계산
    const calculateTotalPrice = () => {
        return localCart.reduce((total, item) => {
            if (selectedItems[item.productId]) {
                return total + item.price * (quantities[item.productId] || item.quantity)
            }
            return total
        }, 0)
    }

    // 배송비 계산
    const calculateShippingFee = (totalPrice) => {
        return totalPrice >= 30000 ? 0 : 3000
    }

    // 선택된 상품 개수
    const getSelectedCount = () => {
        return Object.values(selectedItems).filter(Boolean).length
    }

    // 결제하기
    const handleCheckout = () => {
        if (!isLoggedIn) {
            if (window.confirm("결제를 위해 로그인이 필요합니다. 로그인 페이지로 이동하시겠습니까?")) {
                navigate("/auth/login")
            }
            return
        }

        const selectedProducts = localCart.filter((item) => selectedItems[item.productId])
        if (selectedProducts.length === 0) {
            alert("결제할 상품을 선택해주세요.")
            return
        }

        // 선택된 상품들과 수량 정보를 결제 페이지로 전달
        const checkoutData = selectedProducts.map((item) => ({
            productId: item.productId,
            productName: item.productName,
            price: item.price,
            imageUrl: item.imageUrl,
            producerName: item.producerName,
            origin: item.origin,
            quantity: quantities[item.productId] || item.quantity,
        }))

        // 결제 페이지로 이동
        navigate("/checkout", {
            state: {
                isMultipleProducts: true,
                products: checkoutData,
                isFromLocalCart: true,
            },
        })
    }

    const totalPrice = calculateTotalPrice()
    const shippingFee = calculateShippingFee(totalPrice)
    const finalPrice = totalPrice + shippingFee
    const selectedCount = getSelectedCount()

    return (
        <div className="cart-page">
            <Header />
            <main className="cart-main">
                <div className="cart-container">
                    <h1 className="cart-title">장바구니</h1>

                    {localCart.length === 0 ? (
                        <div className="empty-cart">
                            <div className="empty-cart-icon">!</div>
                            <p className="empty-cart-message">장바구니에 담긴 상품이 없습니다</p>
                            <button className="continue-shopping-btn" onClick={() => navigate("/category")}>
                                쇼핑 계속하기
                            </button>
                        </div>
                    ) : (
                        <div className="cart-content">
                            <div className="cart-left">
                                <div className="cart-controls">
                                    <label className="select-all-checkbox">
                                        <input
                                            type="checkbox"
                                            checked={localCart.length > 0 && localCart.every((item) => selectedItems[item.productId])}
                                            onChange={handleSelectAll}
                                        />
                                        <span>
                      전체선택 {selectedCount}/{localCart.length}
                    </span>
                                    </label>
                                    <button className="delete-selected-btn" onClick={handleDeleteSelected}>
                                        선택삭제
                                    </button>
                                </div>

                                <div className="cart-items">
                                    {localCart.map((item) => (
                                        <div key={item.productId} className="cart-item">
                                            <div className="item-checkbox">
                                                <input
                                                    type="checkbox"
                                                    checked={selectedItems[item.productId] || false}
                                                    onChange={() => handleSelectItem(item.productId)}
                                                />
                                            </div>

                                            <div className="item-image">
                                                <img
                                                    src={item.imageUrl || "/placeholder.svg?height=100&width=100&query=신선한%20농산물"}
                                                    alt={item.productName}
                                                />
                                            </div>

                                            <div className="item-details">
                                                <div className="item-info">
                                                    <div className="item-producer">생산자 {item.producerName} 농부</div>
                                                    <div className="item-name">{item.productName}</div>
                                                    <div className="item-origin">생산지 {item.origin}</div>
                                                    <div className="item-price">{item.price?.toLocaleString() || 0}원</div>
                                                </div>

                                                <div className="item-controls">
                                                    <div className="quantity-controls">
                                                        <button className="quantity-btn" onClick={() => handleQuantityChange(item.productId, -1)}>
                                                            -
                                                        </button>
                                                        <span className="quantity">{quantities[item.productId] || item.quantity}</span>
                                                        <button className="quantity-btn" onClick={() => handleQuantityChange(item.productId, 1)}>
                                                            +
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>

                                            <button className="remove-btn" onClick={() => handleRemoveItem(item.productId)}>
                                                ×
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="cart-right">
                                <div className="payment-summary">
                                    <h3>결제금액</h3>
                                    <div className="price-row">
                                        <span>상품금액</span>
                                        <span>{totalPrice.toLocaleString()}원</span>
                                    </div>
                                    <div className="price-row">
                                        <span>배송비</span>
                                        <span>{shippingFee.toLocaleString()}원</span>
                                    </div>
                                    {totalPrice < 30000 && (
                                        <div className="shipping-notice">
                                            <span>30,000원 이상 주문 시 배송비 무료</span>
                                        </div>
                                    )}
                                    <div className="price-row total">
                                        <span>결제예정금액</span>
                                        <span className="total-amount">{finalPrice.toLocaleString()}원</span>
                                    </div>

                                    {!isLoggedIn ? (
                                        <button className="login-btn" onClick={() => navigate("/auth/login")}>
                                            로그인
                                        </button>
                                    ) : (
                                        <button className="checkout-btn" onClick={handleCheckout} disabled={selectedCount === 0}>
                                            주문하기
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default Cart
