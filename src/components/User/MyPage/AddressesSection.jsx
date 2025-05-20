"use client"

import { useState, useEffect } from "react"
import LoadingSpinner from "../../common/LoadingSpinner"
import ErrorMessage from "../../common/ErrorMessage"
import "../../../styles/components/User/MyPage/AddressesSection.css"

function AddressesSection() {
    const [addresses, setAddresses] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    // API 기본 URL
    const API_BASE_URL = "http://localhost:8080/api"

    // 인증 헤더 생성 함수
    const getAuthHeaders = () => {
        const token = localStorage.getItem("accessToken")
        return {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
        }
    }

    // 배송지 정보 가져오기
    const fetchAddresses = async () => {
        try {
            setLoading(true)

            const response = await fetch(`${API_BASE_URL}/addresses`, {
                method: "GET",
                headers: getAuthHeaders(),
            })

            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`)
            }

            const data = await response.json()

            // API 응답 데이터 형식에 맞게 매핑
            const formattedAddresses = data.map((address) => ({
                id: address.id,
                name: address.name,
                recipient: address.recipient,
                address: address.address,
                phone: address.phone,
                isDefault: address.isDefault,
            }))

            setAddresses(formattedAddresses)
            setError(null)
        } catch (err) {
            console.error("배송지 정보를 가져오는 중 오류 발생:", err)
            setError(err.message)

            // 사용자 정보에서 기본 주소 추출하여 기본 배송지로 설정 (백업)
            try {
                const userResponse = await fetch(`${API_BASE_URL}/users/me`, {
                    method: "GET",
                    headers: getAuthHeaders(),
                })

                if (userResponse.ok) {
                    const userData = await userResponse.json()
                    if (userData.address) {
                        setAddresses([
                            {
                                id: 1,
                                name: "기본 주소",
                                recipient: userData.name,
                                address: userData.address,
                                phone: userData.phone,
                                isDefault: true,
                            },
                        ])
                    } else {
                        setAddresses([])
                    }
                } else {
                    setAddresses([])
                }
            } catch (userErr) {
                console.error("사용자 정보를 가져오는 중 오류 발생:", userErr)
                setAddresses([])
            }
        } finally {
            setLoading(false)
        }
    }

    // 배송지 기본 배송지로 설정
    const handleSetDefaultAddress = async (addressId) => {
        try {
            const response = await fetch(`${API_BASE_URL}/addresses/${addressId}/default`, {
                method: "PUT",
                headers: getAuthHeaders(),
            })

            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`)
            }

            alert("기본 배송지가 변경되었습니다.")
            fetchAddresses()
        } catch (err) {
            console.error("기본 배송지 설정 중 오류 발생:", err)
            alert("기본 배송지 설정에 실패했습니다. 다시 시도해주세요.")
        }
    }

    // 배송지 삭제
    const handleDeleteAddress = async (addressId) => {
        if (!window.confirm("정말로 이 배송지를 삭제하시겠습니까?")) {
            return
        }

        try {
            const response = await fetch(`${API_BASE_URL}/addresses/${addressId}`, {
                method: "DELETE",
                headers: getAuthHeaders(),
            })

            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`)
            }

            alert("배송지가 삭제되었습니다.")
            fetchAddresses()
        } catch (err) {
            console.error("배송지 삭제 중 오류 발생:", err)
            alert("배송지 삭제에 실패했습니다. 다시 시도해주세요.")
        }
    }

    useEffect(() => {
        fetchAddresses()
    }, [])

    return (
        <div className="addresses-section">
            <h2>배송지 관리</h2>
            {loading ? (
                <LoadingSpinner />
            ) : error ? (
                <ErrorMessage message={`배송지 정보를 불러올 수 없습니다: ${error}`} onRetry={fetchAddresses} />
            ) : (
                <>
                    <div className="addresses-header">
                        <p>배송지를 관리하고 기본 배송지를 설정하세요.</p>
                        <button className="add-address-button">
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
                            새 배송지 추가
                        </button>
                    </div>

                    {addresses.length > 0 ? (
                        <div className="addresses-list">
                            {addresses.map((address) => (
                                <div key={address.id} className={`address-card ${address.isDefault ? "default" : ""}`}>
                                    <div className="address-header">
                                        <div className="address-name">{address.name}</div>
                                        {address.isDefault && <div className="default-badge">기본 배송지</div>}
                                    </div>
                                    <div className="address-content">
                                        <div className="address-recipient">{address.recipient}</div>
                                        <div className="address-full">{address.address}</div>
                                        <div className="address-phone">{address.phone}</div>
                                    </div>
                                    <div className="address-actions">
                                        {!address.isDefault && (
                                            <button className="set-default-button" onClick={() => handleSetDefaultAddress(address.id)}>
                                                기본 배송지로 설정
                                            </button>
                                        )}
                                        <button className="edit-address-button">수정</button>
                                        <button className="delete-address-button" onClick={() => handleDeleteAddress(address.id)}>
                                            삭제
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state">
                            <div className="empty-icon">📍</div>
                            <p>등록된 배송지가 없습니다.</p>
                            <button className="shop-now-button">배송지 추가하기</button>
                        </div>
                    )}
                </>
            )}
        </div>
    )
}

export default AddressesSection
