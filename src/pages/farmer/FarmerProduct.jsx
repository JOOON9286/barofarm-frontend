import Header from "../../components/layout/Header"
import Footer from "../../components/layout/Footer"
import ProductRegistrationForm from "./ProductRegistrationForm"

import "../../App.css"

function FarmerProduct() {
    return (
        <div className="App">
            <Header />
            <main className="farmer-main">
                <ProductRegistrationForm />
            </main>
            <Footer />
        </div>
    )
}

export default FarmerProduct
