import Hero from '../components/Hero';
import Statistics from '../components/Statistics';
import Mission from '../components/Mission';
import Products from '../components/Products';
import Features from '../components/Features';
import Contact from '../components/Contact';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-white">
            <Header />
            <Hero />
            <Statistics />
            <Mission />
            <Products />
            <Features />
            <Contact />
            <Footer />
            <ScrollToTop />
        </div>
    );
}
