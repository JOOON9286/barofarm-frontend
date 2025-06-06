// src/pages/Buy/BuyPage.jsx
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import Cookies from "js-cookie"
import Header from "../../components/layout/Header"
import "../../styles/pages/Buy/BuyPage.css"

const BuyPage = () => {
    const navigate = useNavigate()
    const [cartItems, setCartItems] = useState([])
    const [deliveryDate, setDeliveryDate] = useState("")
    const [deliveryTime, setDeliveryTime] = useState("")

    useEffect(() => {
        const storedCart = Cookies.get("cart")
        if (storedCart) {
            const parsed = JSON.parse(storedCart)
            setCartItems(parsed)
            if (parsed.length > 0) {
                setDeliveryDate(parsed[0].deliveryDate || "")
                setDeliveryTime(parsed[0].deliveryTime || "")
            }
        }
    }, [])

    const getTotal = () => {
        return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
    }

    const getFinalTotal = () => {
        const total = getTotal()
        return total >= 30000 ? total : total + 3000
    }

    return (
        <>
            <Header />
            <div className="buy-container">
                <h2 className="buy-title">🛒 구매 정보 입력</h2>

                <div className="buy-section">
                    <h3>📦 배송지 정보</h3>
                    <input type="text" placeholder="수령인 이름" />
                    <input type="text" placeholder="연락처 (휴대폰)" />
                    <input type="text" placeholder="배송 주소" />
                    <textarea placeholder="배송 요청사항 (선택)" rows={3}></textarea>

                    {deliveryDate && deliveryTime && (
                        <div className="delivery-info">
                            <p>배송 날짜: <strong>{deliveryDate}</strong></p>
                            <p>배송 시간: <strong>{deliveryTime}</strong></p>
                        </div>
                    )}
                </div>

                <div className="buy-section">
                    <h3>🧾 주문 상품</h3>
                    <div className="order-items">
                        {cartItems.map((item, index) => (
                            <div key={index} className="order-card">
                                <img src={item.imageUrl} alt={item.productName} />
                                <div className="order-info">
                                    <h4>{item.productName}</h4>
                                    <p>생산 농가: {item.farm}</p>
                                    <p>수량: {item.quantity}개</p>
                                    <p>단가: {item.price.toLocaleString()}원</p>
                                    <p>총 금액: {(item.price * item.quantity).toLocaleString()}원</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="buy-section">
                    <h3>💳 결제 방법</h3>
                    <select>
                        <option>신용카드</option>
                        <option>무통장입금</option>
                        <option>카카오페이</option>
                    </select>
                </div>

                <div className="buy-summary">
                    <p>총 결제 금액: <strong>{getFinalTotal().toLocaleString()}원</strong></p>
                    <div className="buy-buttons">
                        <button className="buy-back" onClick={() => navigate("/cart")}>← 장바구니로 돌아가기</button>
                        <button className="buy-submit">결제하기</button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default BuyPage
