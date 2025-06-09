import { useEffect, useState } from "react"
import axios from "axios"
import "../../../styles/pages/User/B2BStatusSection.css"

function B2BStatusSection() {
    const [b2bList, setB2bList] = useState([])

    useEffect(() => {
        const fetchData = async () => {
            try {
                const token = localStorage.getItem("accessToken")
                const res = await axios.get("http://localhost:8080/api/b2b/my", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                })
                setB2bList(res.data)
            } catch (err) {
                console.error("B2B 목록 가져오기 실패:", err)
            }
        }

        fetchData()
    }, [])

    return (
        <div className="b2b-status-section">
            <h2>나의 B2B 상담 신청 현황</h2>
            {b2bList.length === 0 ? (
                <p>아직 신청한 상담이 없습니다.</p>
            ) : (
                <table className="b2b-status-table">
                    <thead>
                    <tr>
                        <th>기관명</th>
                        <th>이메일</th>
                        <th>지역</th>
                        <th>상태</th>
                    </tr>
                    </thead>
                    <tbody>
                    {b2bList.map((item, idx) => (
                        <tr key={idx}>
                            <td>{item.businessName}</td>
                            <td>{item.email}</td>
                            <td>{item.region1} {item.region2}</td>
                            <td>{item.status === "pending" ? "대기 중" : "승인 완료"}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            )}
        </div>
    )
}

export default B2BStatusSection