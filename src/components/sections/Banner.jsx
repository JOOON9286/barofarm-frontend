"use client"

import { useState, useEffect } from "react"
import "../../styles/components/sections/Banner.css"

const bannerData = [
    {
        id: 1,
        title: "로컬푸드, 자연을 담다",
        description: "유기농, 제철, 친환경 과일, 농부의 정성까지 오늘도 건강하게 시작하세요.",
        tags: ["#지구를위한한끼", "#로컬푸드사랑"],
        image: "/1212.png",
        color: "rgba(211,216,168,0.66)",
    },
    {
        id: 2,
        title: "신선함이 가득한 농산물",
        description: "지역 농부들이 정성껏 키운 신선한 농산물을 만나보세요.",
        tags: ["#신선한로컬푸드", "#농부의정성"],
        image: "/1010.png",
        color: "#e5f1fa",
    },
    {
        id: 3,
        title: "건강한 식탁의 시작",
        description: "신선함과 건강함을 한 번에, 지역 농산물로 차리는 건강한 한 끼",
        tags: ["#건강한식탁", "#로컬푸드"],
        image: "/111.png",
        color: "#F8F2DA",
    },
]

const Banner = () => {
    const [currentBanner, setCurrentBanner] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentBanner((prev) => (prev + 1) % bannerData.length)
        }, 5000)

        return () => clearInterval(interval)
    }, [])

    const handleDotClick = (index) => {
        setCurrentBanner(index)
    }

    return (
        <div className="banner-container">
            <div className="banner-slider" style={{ transform: `translateX(-${currentBanner * 100}%)` }}>
                {bannerData.map((banner) => (
                    <div key={banner.id} className="banner-slide" style={{ backgroundColor: banner.color }}>
                        <div className="banner-content">
                            <h2>{banner.title}</h2>
                            <p>{banner.description}</p>
                            <div className="banner-tags">
                                {banner.tags.map((tag, index) => (
                                    <span key={index} className="tag">
                    {tag}
                  </span>
                                ))}
                            </div>
                        </div>
                        <div className="banner-image">
                            <img src={banner.image || "/placeholder.svg"} alt={banner.title} />
                        </div>
                    </div>
                ))}
            </div>

            <div className="banner-dots">
                {bannerData.map((_, index) => (
                    <button
                        key={index}
                        className={`dot ${index === currentBanner ? "active" : ""}`}
                        onClick={() => handleDotClick(index)}
                    />
                ))}
            </div>
        </div>
    )
}

export default Banner
