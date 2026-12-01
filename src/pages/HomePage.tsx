import Hero from "../components/homepage/Hero";
import SocialProof from "../components/homepage/SocialProof";
import HowItWorks from "../components/homepage/HowItWorks";
import WhyEngageX from "../components/homepage/WhyEngageX";
// Pricing section hidden for now — uncomment this import and <PricingPlansSection /> below to show it again
// import PricingPlansSection from "../components/homepage/PricingPlansSection";
import ClientAccess from "../components/homepage/ClientAccess";

const HomePage: React.FC = () => {
    return (
        <main className="font-montserrat">
            <Hero />
            <SocialProof />
            <HowItWorks />
            <WhyEngageX />
            {/* <PricingPlansSection /> */}
            <ClientAccess />
            {/* <Pricing /> */}
        </main>
    );
};

export default HomePage;
