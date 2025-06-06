import Cookies from "js-cookie"
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"

import Header from "../../components/layout/Header"
import "../../styles/pages/User/CartPage.css"

const CartPage = () => {
    const navigate = useNavigate()
    const [cartItems, setCartItems] = useState([])
    const [showConfirm, setShowConfirm] = useState(false)
    const [itemToDelete, setItemToDelete] = useState(null)

    useEffect(() => {
        const cookieData = Cookies.get("cart")
        if (cookieData) {
            try {
                const parsed = JSON.parse(cookieData)
                setCartItems(parsed)
                console.log("✅ 쿠키에서 불러온 cart:", parsed)
            } catch (e) {
                console.error("❌ 쿠키 파싱 오류:", e)
            }
        }
    }, [])
    const updateCookie = (updatedCart) => {
        Cookies.set("cart", JSON.stringify(updatedCart), {
            expires: 1 / 24,
            path: "/", // ✅ path 명시 (중요)
            sameSite: "Lax",
            secure: false
        })
    }

    const changeQuantity = (id, amount) => {
        const updatedCart = cartItems.map(item =>
            item.productId === id
                ? { ...item, quantity: Math.max(1, item.quantity + amount) }
                : item
        )
        setCartItems(updatedCart)
        updateCookie(updatedCart)
    }

    const confirmDelete = (id) => {
        setShowConfirm(true)
        setItemToDelete(id)
    }

    const removeItem = (id) => {
        const updatedCart = cartItems.filter(item => item.productId !== id)
        setCartItems(updatedCart)
        updateCookie(updatedCart)
        setShowConfirm(false)
        setItemToDelete(null)
    }

    const getTotal = () => {
        return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
    }

    const getFinalTotal = () => {
        const total = getTotal()
        return total >= 30000 ? total : total + 3000
    }

    const handleBuy = () => {
        const token = localStorage.getItem("accessToken")
        if (!token) {
            alert("비회원은 구매를 위해 로그인이 필요합니다.")
            navigate("/login")
            return
        }
        navigate("/buy")
    }

    return (
        <>
            <Header />
            <div className="cart-container">
                <h2 className="cart-title">장바구니</h2>
                <p className="cart-subtitle">담은 상품을 확인하고 구매를 진행하세요.</p>

                {cartItems.length === 0 ? (
                    <p className="empty-message">장바구니에 담긴 상품이 없습니다.</p>
                ) : (
                    <div className="cart-list">
                        {cartItems.map((item, index) => (
                            <div key={item.productId || index} className="cart-item">
                                <img
                                    src={`/images/no-image.jpg`}
                                    alt={item.productName}
                                    className="cart-img"
                                />

                                <div className="cart-info">
                                    <h3>{item.productName}</h3>
                                    <p className="cart-meta">
                                        생산 농가: <strong>{item.farm || item.origin || "농장 정보 없음"}</strong>
                                    </p>
                                    <p className="cart-meta">1개당: {item.price.toLocaleString()}원</p>
                                    <div className="qty-control">
                                        <button onClick={() => changeQuantity(item.productId, -1)}>-</button>
                                        <span>{item.quantity}</span>
                                        <button onClick={() => changeQuantity(item.productId, 1)}>+</button>
                                    </div>
                                </div>
                                <div className="cart-total">
                                    <span className="total-label">총 가격</span>
                                    <span className="total-price">
                                        {(item.price * item.quantity).toLocaleString()}원
                                    </span>
                                    <button className="remove-btn" onClick={() => confirmDelete(item.productId)}>삭제
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                <div className="cart-summary">
                    <p>총 상품금액: {getTotal().toLocaleString()}원</p>
                    <p>
                        배송비:{" "}
                        {getTotal() >= 30000 ? (
                            <span style={{ color: "#3bb77e" }}>무료</span>
                        ) : (
                            "3,000원"
                        )}
                    </p>
                    <h3>최종 결제 금액: {getFinalTotal().toLocaleString()}원</h3>
                </div>

                <div className="cart-action">
                    <button className="buy-btn" onClick={handleBuy}>바로 구매하기</button>
                </div>
            </div>

            {showConfirm && (
                <div className="modal-overlay">
                    <div className="confirm-modal">
                        <p>정말 삭제하시겠습니까?</p>
                        <div className="modal-buttons">
                            <button className="confirm-btn" onClick={() => removeItem(itemToDelete)}>확인</button>
                            <button className="cancel-btn" onClick={() => {
                                setShowConfirm(false)
                                setItemToDelete(null)
                            }}>취소</button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default CartPage
