import { LuPackage, LuLeaf, LuHeartHandshake } from "react-icons/lu";
import "../../styles/components/sections/Features.css";

const Features = () => {
    const features = [
        {
            id: 1,
            icon: <LuPackage className="plain-feature-icon" />,
            title: "가장 소량씩, 가장 신선하게",
            description: "적은 양으로 부담없이 즐겨요.",
        },
        {
            id: 2,
            icon: <LuHeartHandshake className="plain-feature-icon" />,
            title: "친환경 채소를 가장 저렴하게!",
            description: "합리적인 가격으로 만나요!",
        },
        {
            id: 3,
            icon: <LuLeaf className="plain-feature-icon" />,
            title: "환경에 한 발 나은 선택",
            description: "환경에 더 가까운 생산과 소비를 지지해요.",
        },
    ];

    return (
        <section className="plain-features">
            <div className="plain-features-inner">
                {features.map((feature) => (
                    <div key={feature.id} className="plain-feature">
                        <div className="plain-icon">{feature.icon}</div>
                        <div className="plain-text">
                            <h3>{feature.title}</h3>
                            <p>{feature.description}</p>
                        </div>
                    </div>
                ))}
            </div>
            <div className="plain-divider"></div>
        </section>
    );
};

export default Features;