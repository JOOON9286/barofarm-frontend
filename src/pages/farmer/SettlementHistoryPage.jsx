import Header from "../../components/layout/Header"
import Footer from "../../components/layout/Footer"
import SettlementHistory from "../../pages/farmer/SettlementHistory"
import "../../styles/pages/Farmer/SettlementHistoryPage.css"

const SettlementHistoryPage = () => {
    return (
        <div className="settlement-history-page">
            <Header />
            <div className="settlement-history-container">
                <SettlementHistory />
                <Footer />
            </div>
        </div>
    )
}

export default SettlementHistoryPage
