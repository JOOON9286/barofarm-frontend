"use client"

import { useState, useEffect } from "react"
import "../../../styles/components/User/MyPage/AddAddressModal.css" // 같은 스타일 재사용

function EditAddressModal({ address, onClose, onAddressUpdated }) {
    const [formData, setFormData] = useState({
        name: address.name || "",
        addressName: address.addressName || address.name || "", // addressName 필드 추가
        recipientName: address.recipient || "",
        recipientPhone: address.phone || "",
        zipCode: address.zipCode || "",
        streetAddress: address.streetAddress || "",
        detailAddress: address.detailAddress || "",
        deliveryRequest: address.deliveryRequest || "",
        isDefault: address.isDefault || false,
    })
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const [scriptLoaded, setScriptLoaded] = useState(false)

    // Daum 우편번호 API 스크립트 로드
    useEffect(() => {
        const script = document.createElement("script")
        script.src = "//t1.daumcdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js"
        script.async = true
        script.onload = () => setScriptLoaded(true)
        document.body.appendChild(script)

        return () => {
            document.body.removeChild(script)
        }
    }, [])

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

    // 입력값 변경 핸들러
    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target
        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }))
    }

    // 우편번호 검색 (Daum 우편번호 API 사용)
    const handleZipCodeSearch = () => {
        if (!scriptLoaded) {
            alert("우편번호 검색 서비스를 불러오는 중입니다. 잠시 후 다시 시도해주세요.")
            return
        }

        new window.daum.Postcode({
            oncomplete: (data) => {
                // 도로명 주소 우선, 없으면 지번 주소 사용
                let fullAddress = data.roadAddress || data.jibunAddress
                let extraAddress = ""

                // 법정동/법정리 이름
                if (data.bname !== "") {
                    extraAddress += data.bname
                }

                // 건물명
                if (data.buildingName !== "") {
                    extraAddress += extraAddress !== "" ? `, ${data.buildingName}` : data.buildingName
                }

                // 참고항목 추가
                if (extraAddress !== "") {
                    fullAddress += ` (${extraAddress})`
                }

                // 폼 데이터 업데이트
                setFormData((prev) => ({
                    ...prev,
                    zipCode: data.zonecode,
                    streetAddress: fullAddress,
                }))

                // 상세주소 입력란에 포커스
                document.getElementById("detailAddress").focus()
            },
            width: "100%",
            height: "100%",
        }).open()
    }

    // 폼 제출 핸들러
    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")

        // 필수 필드 검증
        if (
            !formData.name ||
            !formData.recipientName ||
            !formData.zipCode ||
            !formData.streetAddress ||
            !formData.recipientPhone
        ) {
            setError("모든 필수 항목을 입력해주세요.")
            return
        }

        // 전화번호 형식 검증
        const phoneRegex = /^[0-9-]+$/
        if (!phoneRegex.test(formData.recipientPhone)) {
            setError("올바른 전화번호 형식을 입력해주세요.")
            return
        }

        try {
            setLoading(true)

            // 백엔드 DTO에 맞는 형식으로 데이터 전송
            const addressData = {
                addressName: formData.name, // 프론트엔드의 name을 백엔드의 addressName으로 매핑
                recipientName: formData.recipientName,
                recipientPhone: formData.recipientPhone,
                zipCode: formData.zipCode,
                streetAddress: formData.streetAddress,
                detailAddress: formData.detailAddress,
                deliveryRequest: formData.deliveryRequest,
                isDefault: formData.isDefault,
            }

            console.log("수정할 배송지 데이터:", addressData) // 디버깅용 로그

            const response = await fetch(`${API_BASE_URL}/users/me/addresses/${address.id}`, {
                method: "PUT",
                headers: getAuthHeaders(),
                body: JSON.stringify(addressData),
            })

            if (!response.ok) {
                const errorData = await response.json()
                throw new Error(errorData.message || "배송지 수정에 실패했습니다.")
            }

            alert("배송지가 성공적으로 수정되었습니다.")
            onAddressUpdated()
            onClose()
        } catch (err) {
            console.error("배송지 수정 중 오류 발생:", err)
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h3>배송지 수정</h3>
                    <button className="close-button" onClick={onClose}>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="add-address-form">
                    {error && <div className="error-message">{error}</div>}

                    <div className="form-group">
                        <label htmlFor="name">배송지명 *</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder="예: 집, 회사, 친구집"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="recipientName">받는 사람 *</label>
                        <input
                            type="text"
                            id="recipientName"
                            name="recipientName"
                            value={formData.recipientName}
                            onChange={handleInputChange}
                            placeholder="받는 사람 이름을 입력하세요"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="recipientPhone">연락처 *</label>
                        <input
                            type="tel"
                            id="recipientPhone"
                            name="recipientPhone"
                            value={formData.recipientPhone}
                            onChange={handleInputChange}
                            placeholder="010-1234-5678"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="zipCode">우편번호 *</label>
                        <div className="zipcode-group">
                            <input
                                type="text"
                                id="zipCode"
                                name="zipCode"
                                value={formData.zipCode}
                                onChange={handleInputChange}
                                placeholder="우편번호"
                                readOnly
                                required
                            />
                            <button type="button" className="zipcode-search-button" onClick={handleZipCodeSearch}>
                                우편번호 검색
                            </button>
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="streetAddress">주소 *</label>
                        <input
                            type="text"
                            id="streetAddress"
                            name="streetAddress"
                            value={formData.streetAddress}
                            onChange={handleInputChange}
                            placeholder="주소"
                            readOnly
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="detailAddress">상세주소</label>
                        <input
                            type="text"
                            id="detailAddress"
                            name="detailAddress"
                            value={formData.detailAddress}
                            onChange={handleInputChange}
                            placeholder="상세주소를 입력하세요"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="deliveryRequest">배송 요청사항</label>
                        <input
                            type="text"
                            id="deliveryRequest"
                            name="deliveryRequest"
                            value={formData.deliveryRequest}
                            onChange={handleInputChange}
                            placeholder="부재시 경비실에 맡겨주세요 등의 요청사항"
                        />
                    </div>

                    <div className="form-group checkbox-group">
                        <label className="checkbox-label">
                            <input type="checkbox" name="isDefault" checked={formData.isDefault} onChange={handleInputChange} />
                            <span className="checkmark"></span>
                            기본 배송지로 설정
                        </label>
                    </div>

                    <div className="form-actions">
                        <button type="button" className="cancel-button" onClick={onClose}>
                            취소
                        </button>
                        <button type="submit" className="submit-button" disabled={loading}>
                            {loading ? "수정 중..." : "배송지 수정"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default EditAddressModal
