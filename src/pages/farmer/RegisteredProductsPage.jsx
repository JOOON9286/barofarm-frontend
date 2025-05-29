import Header from "../../components/layout/Header"
import Footer from "../../components/layout/Footer"
import RegisteredProductsList from "./RegisteredProductsList"
import "../../App.css"

function RegisteredProductsPage() {
    return (
        <div className="App">
            <Header />
            <main className="farmer-main">
                <RegisteredProductsList />
            </main>
            <Footer />
        </div>
    )
}

export default RegisteredProductsPage
