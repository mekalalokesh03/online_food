import MainLayout from "../../layouts/MainLayout";
import Hero from "../../components/Hero/Hero";
import Categories from "../../components/Categories/Categories";
import FeaturedRestaurants from "../../components/FeaturedRestaurants/FeaturedRestaurants";
import WhyChooseUs from "../../components/WhyChooseUs/WhyChooseUs";

function Home() {
  return (
    <MainLayout>
      <Hero />
      <Categories />
      <FeaturedRestaurants />
      <WhyChooseUs />
    </MainLayout>
  );
}

export default Home;