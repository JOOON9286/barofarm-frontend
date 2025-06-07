// 로컬 스토리지 기반 장바구니 유틸리티 함수들

// 로컬 장바구니 키
const LOCAL_CART_KEY = "barofarm_local_cart"

// 로컬 장바구니 가져오기
export const getLocalCart = () => {
    try {
        const cart = localStorage.getItem(LOCAL_CART_KEY)
        return cart ? JSON.parse(cart) : []
    } catch (error) {
        console.error("로컬 장바구니 조회 오류:", error)
        return []
    }
}

// 로컬 장바구니에 상품 추가
export const addToLocalCart = (product) => {
    try {
        const cart = getLocalCart()
        const existingItemIndex = cart.findIndex((item) => item.productId === product.productId)

        if (existingItemIndex > -1) {
            // 이미 존재하는 상품이면 수량 증가
            cart[existingItemIndex].quantity += 1
        } else {
            // 새로운 상품 추가
            cart.push({
                productId: product.productId,
                productName: product.productName,
                price: product.price,
                imageUrl: product.imageUrl,
                producerName: product.producerName || product.userName,
                origin: product.origin,
                quantity: 1,
                addedAt: new Date().toISOString(),
            })
        }

        localStorage.setItem(LOCAL_CART_KEY, JSON.stringify(cart))
        return true
    } catch (error) {
        console.error("로컬 장바구니 추가 오류:", error)
        return false
    }
}

// 로컬 장바구니에서 상품 제거
export const removeFromLocalCart = (productId) => {
    try {
        const cart = getLocalCart()
        const updatedCart = cart.filter((item) => item.productId !== productId)
        localStorage.setItem(LOCAL_CART_KEY, JSON.stringify(updatedCart))
        return true
    } catch (error) {
        console.error("로컬 장바구니 제거 오류:", error)
        return false
    }
}

// 로컬 장바구니 수량 업데이트
export const updateLocalCartQuantity = (productId, quantity) => {
    try {
        const cart = getLocalCart()
        const itemIndex = cart.findIndex((item) => item.productId === productId)

        if (itemIndex > -1) {
            if (quantity <= 0) {
                // 수량이 0 이하면 제거
                cart.splice(itemIndex, 1)
            } else {
                cart[itemIndex].quantity = quantity
            }
            localStorage.setItem(LOCAL_CART_KEY, JSON.stringify(cart))
            return true
        }
        return false
    } catch (error) {
        console.error("로컬 장바구니 수량 업데이트 오류:", error)
        return false
    }
}

// 로컬 장바구니 비우기
export const clearLocalCart = () => {
    try {
        localStorage.removeItem(LOCAL_CART_KEY)
        return true
    } catch (error) {
        console.error("로컬 장바구니 비우기 오류:", error)
        return false
    }
}

// 로컬 장바구니 개수 가져오기
export const getLocalCartCount = () => {
    const cart = getLocalCart()
    return cart.reduce((total, item) => total + item.quantity, 0)
}

// 로그인 시 로컬 장바구니를 서버로 동기화 (필요시 구현)
export const syncLocalCartToServer = async () => {
    // 서버 API가 준비되면 구현
    return true
}
