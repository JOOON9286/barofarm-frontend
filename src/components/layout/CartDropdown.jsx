"use client"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { FaTimes } from "react-icons/fa"
import { getLocalCart, removeFromLocalCart, updateLocalCartQuantity } from "../../utils/cartUtils"
import "../../styles/components/layout/CartDropdown.css"

const CartDropdown = ({ isOpen, onClose }) => {
    const navigate = useNavigate()
    const [cartItems, setCartItems] = useState([])

    useEffect(() => {
        if (isOpen) {
            loadCartItems()
        }
    }, [isOpen])

    const loadCartItems = () => {
        const items = getLocalCart()
        setCartItems(items)
    }

    const handleQuantityChange = (productId, change) => {
        const item = cartItems.find((item) => item.productId === productId)
        if (item) {
            const newQuantity = Math.max(1, item.quantity + change)
            updateLocalCartQuantity(productId, newQuantity)
            loadCartItems()
        }
    }

    const handleRemoveItem = (productId) => {
        removeFromLocalCart(productId)
        loadCartItems()
    }

    const calculateTotal = () => {
        return cartItems.reduce((total, item) => total + item.price * item.quantity, 0)
    }

    const handleCheckout = () => {
        // 로그인 확인
        const token = localStorage.getItem("accessToken")
        if (!token) {
            if (window.confirm("결제를 위해 로그인이 필요합니다. 로그인 페이지로 이동하시겠습니까?")) {
                navigate("/auth/login")
            }
            return
        }

        // 결제 페이지로 이동
        navigate("/checkout", {
            state: {
                isMultipleProducts: true,
                products: cartItems,
                isFromLocalCart: true,
            },
        })

        onClose()
    }

    const handleViewCart = () => {
        // 장바구니 전체 페이지로 이동 (구현 예정)
        alert("장바구니 전체보기 기능은 준비 중입니다.")
    }

    const handleShopNow = () => {
        navigate("/category")
        onClose()
    }

    if (!isOpen) return null

    return (
        <div className="cart-dropdown">
            <div className="cart-dropdown-header">
                <h3>장바구니</h3>
                <button className="close-btn" onClick={onClose}>
                    <FaTimes />
                </button>
            </div>

            {cartItems.length === 0 ? (
                <div className="empty-cart">
                    <div className="empty-cart-icon">🛒</div>
                    <p className="empty-cart-message">장바구니가 비어있습니다.</p>
                    <button className="shop-now-btn" onClick={handleShopNow}>
                        쇼핑하러 가기
                    </button>
                </div>
            ) : (
                <>
                    <div className="cart-items">
                        {cartItems.map((item) => (
                            <div key={item.productId} className="cart-item">
                                <div className="cart-item-image">
                                    <img
                                        src={item.imageUrl || "/placeholder.svg?height=60&width=60&query=농산물"}
                                        alt={item.productName}
                                    />
                                </div>
                                <div className="cart-item-details">
                                    <div className="cart-item-name">{item.productName}</div>
                                    <div className="cart-item-price">{item.price?.toLocaleString()}원</div>
                                    <div className="cart-item-quantity">
                                        <button className="quantity-btn" onClick={() => handleQuantityChange(item.productId, -1)}>
                                            -
                                        </button>
                                        <span className="quantity-value">{item.quantity}</span>
                                        <button className="quantity-btn" onClick={() => handleQuantityChange(item.productId, 1)}>
                                            +
                                        </button>
                                    </div>
                                    <button className="cart-item-remove" onClick={() => handleRemoveItem(item.productId)}>
                                        삭제
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="cart-summary">
                        <div className="cart-total">
                            <span>총 금액</span>
                            <span>{calculateTotal().toLocaleString()}원</span>
                        </div>
                        <div className="cart-actions">
                            <button className="view-cart-btn" onClick={handleViewCart}>
                                장바구니 보기
                            </button>
                            <button className="checkout-btn" onClick={handleCheckout}>
                                결제하기
                            </button>
                        </div>
                    </div>
                </>
            )}
        </div>
    )
}

export default CartDropdown
