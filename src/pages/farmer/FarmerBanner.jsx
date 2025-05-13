import { useState, useEffect } from "react"
import "../../styles/pages/Farmer/FarmerBanner.css"

const farmerBannerData = [
    {
        id: 1,
        title: "농부님을 위한 바른 유통 시작",
        description: "정성껏 키운 농산물을 직접 등록하고 판매하세요.",
        tags: ["#직접판매", "#농산물관리"],
        image: "/vegetable-box.png",
        color: "#f0fdf4",
    },
    {
        id: 2,
        title: "판매부터 정산까지, 한 곳에서",
        description: "판매 내역과 정산 내역을 쉽고 편하게 관리하세요.",
        tags: ["#정산간편", "#판매기록"],
        image: "/sale.png",
        color: "#e8f5e9",
    },
    {
        id: 3,
        title: "농부를 위한 전용 페이지",
        description: "내 정보 수정, 상품 등록 등 모든 기능을 한 곳에서!",
        tags: ["#내정보관리", "#바로팜"],
        image: "/farmer2.jpg",
        color: "#fff8e1",
    },
]

const FarmerBanner = () => {
    const [currentBanner, setCurrentBanner] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentBanner((prev) => (prev + 1) % farmerBannerData.length)
        }, 5000)

        return () => clearInterval(interval)
    }, [])

    return (
        <div className="farmer-banner-container">
            <div className="farmer-banner-slider" style={{ transform: `translateX(-${currentBanner * 100}%)` }}>
                {farmerBannerData.map((banner) => (
                    <div key={banner.id} className="farmer-banner-slide" style={{ backgroundColor: banner.color }}>
                        <div className="farmer-banner-content">
                            <h2>{banner.title}</h2>
                            <p>{banner.description}</p>
                            <div className="farmer-banner-tags">
                                {banner.tags.map((tag, index) => (
                                    <span key={index} className="farmer-tag">{tag}</span>
                                ))}
                            </div>
                        </div>
                        <div className="farmer-banner-image">
                            <img src={banner.image} alt={banner.title} />
                        </div>
                    </div>
                ))}
            </div>

            <div className="farmer-banner-dots">
                {farmerBannerData.map((_, index) => (
                    <button
                        key={index}
                        className={`farmer-dot ${index === currentBanner ? "active" : ""}`}
                        onClick={() => setCurrentBanner(index)}
                    />
                ))}
            </div>
        </div>
    )
}

export default FarmerBanner