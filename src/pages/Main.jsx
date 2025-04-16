// src/pages/Home.jsx
import Header from "../components/Header"
import Banner from "../components/Banner"
import ProductList from "../components/ProductList"
import Features from "../components/Features"
import Footer from "../components/Footer"
import "../App.css"

function Home() {
    return (
        <div className="App">
            <Header />
            <main>
                <Banner />
                <Features />
                <ProductList />
            </main>
            <Footer />
        </div>
    )
}

export default Home
