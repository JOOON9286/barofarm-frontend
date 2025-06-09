"use client"

import { useState, useEffect } from "react"
import LoadingSpinner from "../../common/LoadingSpinner"
import ErrorMessage from "../../common/ErrorMessage"
import AddAddressModal from "./AddAddressModal"
import "../../../styles/components/User/MyPage/AddressesSection.css"
import EditAddressModal from "./EditAddressModal"

function AddressesSection() {
    const [addresses, setAddresses] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [showAddModal, setShowAddModal] = useState(false)
    const [editingAddress, setEditingAddress] = useState(null)
    const [showEditModal, setShowEditModal] = useState(false)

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

            const response = await fetch(`${API_BASE_URL}/users/me/addresses`, {
                method: "GET",
                headers: getAuthHeaders(),
            })

            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`)
            }

            const data = await response.json()
            console.log("=== 배송지 API 응답 원본 데이터 ===")
            console.log(data)

            // API 응답 데이터 형식에 맞게 매핑
            const addressesArray = Array.isArray(data) ? data : data.content || data.addresses || []

            const formattedAddresses = addressesArray.map((address, index) => {
                const formatted = {
                    id: address.id,
                    name: address.addressName || `배송지 ${index + 1}`, // addressName 필드 사용
                    recipient: address.recipientName || "",
                    address: `${address.streetAddress || ""} ${address.detailAddress || ""}`.trim(),
                    phone: address.recipientPhone || "",
                    // 백엔드에서 'default' 필드명을 사용하므로 이를 매핑
                    isDefault: address.isDefault === true || address.isDefault === "true" || address.isDefault === 1,
                    zipCode: address.zipCode || "",
                    streetAddress: address.streetAddress || "",
                    detailAddress: address.detailAddress || "",
                    deliveryRequest: address.deliveryRequest || "",
                    addressName: address.addressName || "", // addressName 필드 추가
                }

                return formatted
            })

            setAddresses(formattedAddresses)
            setError(null)
        } catch (err) {
            console.error("배송지 정보를 가져오는 중 오류 발생:", err)
            setError(err.message)
            setAddresses([])
        } finally {
            setLoading(false)
        }
    }

    // 배송지 기본 배송지로 설정
    const handleSetDefaultAddress = async (addressId) => {
        try {
            console.log("기본 배송지 설정:", addressId)

            const response = await fetch(`${API_BASE_URL}/users/me/addresses/${addressId}/default`, {
                method: "PUT",
                headers: getAuthHeaders(),
            })

            if (!response.ok) {
                const errorText = await response.text()
                throw new Error(`HTTP error! Status: ${response.status} - ${errorText}`)
            }

            // 목록 새로고침
            await fetchAddresses()
        } catch (err) {
            console.error("기본 배송지 설정 오류:", err)
            alert("기본 배송지 설정에 실패했습니다.")
        }
    }

    // 배송지 삭제
    const handleDeleteAddress = async (addressId) => {
        if (!window.confirm("정말로 이 배송지를 삭제하시겠습니까?")) {
            return
        }

        try {
            const response = await fetch(`${API_BASE_URL}/users/me/addresses/${addressId}`, {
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
            alert("배송지 삭제에 실패했습니다.")
        }
    }

    // 배송지 추가 성공 핸들러
    const handleAddressAdded = () => {
        setShowAddModal(false)
        fetchAddresses()
    }

    // 수정 버튼 클릭 핸들러 추가
    const handleEditAddress = (address) => {
        setEditingAddress(address)
        setShowEditModal(true)
    }

    // 기본 배송지 찾기
    const defaultAddress = addresses.find((addr) => addr.isDefault)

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
                        <button className="add-address-button" onClick={() => setShowAddModal(true)}>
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

                    {defaultAddress && <div className="current-address-label">현재 설정된 주소</div>}

                    {addresses.length > 0 ? (
                        <div className="addresses-list">
                            {addresses.map((address) => (
                                <div key={address.id} className={`address-card ${address.isDefault ? "default" : ""}`}>
                                    <div className="address-header">
                                        <div className="address-name">
                                            {address.name}
                                            {address.isDefault && <span className="default-badge">기본 배송지</span>}
                                        </div>
                                    </div>
                                    <div className="address-content">
                                        <div className="address-recipient">{address.recipient}</div>
                                        <div className="address-full">
                                            {address.zipCode && `[${address.zipCode}] `}
                                            {address.address}
                                        </div>
                                        <div className="address-phone">{address.phone}</div>
                                        {address.deliveryRequest && (
                                            <div className="address-request">
                                                <span className="request-label">요청사항:</span> {address.deliveryRequest}
                                            </div>
                                        )}
                                    </div>
                                    <div className="address-actions">
                                        {!address.isDefault && (
                                            <button className="set-default-button" onClick={() => handleSetDefaultAddress(address.id)}>
                                                기본 배송지로 설정
                                            </button>
                                        )}
                                        <button className="edit-address-button" onClick={() => handleEditAddress(address)}>
                                            수정
                                        </button>
                                        <button className="delete-address-button" onClick={() => handleDeleteAddress(address.id)}>
                                            삭제
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state">
                            <p>등록된 배송지가 없습니다.</p>
                        </div>
                    )}
                </>
            )}

            {/* 배송지 추가 모달 */}
            {showAddModal && <AddAddressModal onClose={() => setShowAddModal(false)} onAddressAdded={handleAddressAdded} />}
            {/* 배송지 수정 모달 */}
            {showEditModal && editingAddress && (
                <EditAddressModal
                    address={editingAddress}
                    onClose={() => setShowEditModal(false)}
                    onAddressUpdated={fetchAddresses}
                />
            )}
        </div>
    )
}

export default AddressesSection
