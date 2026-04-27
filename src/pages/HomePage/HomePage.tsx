import { Helmet } from "react-helmet-async"
import { Hero } from "@widgets/Hero/Hero"
import { CategoryShowcase } from "@widgets/CategoryShowcase/CategoryShowcase"
import { FeaturedProducts } from "@widgets/FeaturedProducts/FeaturedProducts"
import { BrandStory } from "@widgets/BrandStory/BrandStory"

export const HomePage = () => {
  return (
    <>
      <Helmet>
        <title>MAISON NOIR — парфюмерный дом</title>
        <meta
          name="description"
          content="Авторские ароматы, уход и макияж — каждый продукт создан в ателье в Грассе с 1923 года."
        />
        <meta property="og:title" content="MAISON NOIR — парфюмерный дом" />
        <meta
          property="og:description"
          content="Авторские ароматы, уход и макияж от MAISON NOIR."
        />
        <meta property="og:type" content="website" />
      </Helmet>

      <Hero />
      <CategoryShowcase />
      <FeaturedProducts />
      <BrandStory />
    </>
  )
}

export default HomePage
