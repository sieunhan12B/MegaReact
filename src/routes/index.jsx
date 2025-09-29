import { lazy } from 'react';
const Home = lazy(() => import('@/pages/Home'));
const ProductHotspot = lazy(() => import('@/pages/ProductHotspot'));
const FoodDelivery = lazy(() => import('@/pages/FoodDelivery'));
const FoodDeliveryAccounts = lazy(() => import('@/pages/FoodDelivery/Accounts'));
const FoodDeliveryLogin = lazy(() => import('@/pages/FoodDelivery/Login'));
const FoodDeliveryRegistration = lazy(() => import('@/pages/FoodDelivery/Registration'));
const FoodDeliveryRestaurantDetail = lazy(() => import('@/pages/FoodDelivery/RestaurantDetail'));
const FoodDeliveryRestaurantListing = lazy(() => import('@/pages/FoodDelivery/RestaurantListing'));
const CreativeStartup = lazy(() => import('@/pages/CreativeStartup'));
const CreativeStartupSingleBlog = lazy(() => import('@/pages/CreativeStartup/SingleBlog'));
const CreativeStartupStandalone = lazy(() => import('@/pages/CreativeStartup/Standalone'));
const CreativeStartupStandardBlog = lazy(() => import('@/pages/CreativeStartup/StandardBlog'));
const AdAgency = lazy(() => import('@/pages/AdAgency'));
const PersonalHotspot = lazy(() => import('@/pages/PersonalHotspot'));
const DarkAgency = lazy(() => import('@/pages/DarkAgency'));
const DarkAgencyStandalone = lazy(() => import('@/pages/DarkAgency/Standalone'));
const CreativePiling = lazy(() => import('@/pages/CreativePiling'));
const Skincare = lazy(() => import('@/pages/Skincare'));
const SkincareStandalone = lazy(() => import('@/pages/Skincare/Standalone'));
const ModelAgency = lazy(() => import('@/pages/ModelAgency'));
const ModelAgencyAbout = lazy(() => import('@/pages/ModelAgency/About'));
const ModelAgencyContact = lazy(() => import('@/pages/ModelAgency/Contact'));
const ModelAgencyHowItWorks = lazy(() => import('@/pages/ModelAgency/HowItWorks'));
const ModelAgencyModels = lazy(() => import('@/pages/ModelAgency/Models'));
const Gym = lazy(() => import('@/pages/Gym'));
const GymContact = lazy(() => import('@/pages/Gym/Contact'));
const GymGallery = lazy(() => import('@/pages/Gym/Gallery'));
const GymPricing = lazy(() => import('@/pages/Gym/Pricing'));
const GymSchedule = lazy(() => import('@/pages/Gym/Schedule'));
const Football = lazy(() => import('@/pages/Football'));
const FootballStandalone = lazy(() => import('@/pages/Football/Standalone'));
const Coffee = lazy(() => import('@/pages/Coffee'));
const CoffeeStandalone = lazy(() => import('@/pages/Coffee/Standalone'));
const Surfing = lazy(() => import('@/pages/Surfing'));
const SurfingStandalone = lazy(() => import('@/pages/Surfing/Standalone'));
const InnovativeParallax = lazy(() => import('@/pages/InnovativeParallax'));
const InteriorDesigner = lazy(() => import('@/pages/InteriorDesigner'));
const InteriorDesignerStandalone = lazy(() => import('@/pages/InteriorDesigner/Standalone'));
const Event = lazy(() => import('@/pages/Event'));
const AboutEvent = lazy(() => import('@/pages/Event/AboutEvent'));
const Wedding = lazy(() => import('@/pages/Wedding'));
const WeddingStandalone = lazy(() => import('@/pages/Wedding/Standalone'));
const PortfolioColumn = lazy(() => import('@/pages/PortfolioColumn'));
const Personal = lazy(() => import('@/pages/Personal'));
const CreativePortfolio = lazy(() => import('@/pages/CreativePortfolio'));
const CreativePortfolioFood = lazy(() => import('@/pages/CreativePortfolio/Food'));
const CreativePortfolioLifestyle = lazy(() => import('@/pages/CreativePortfolio/Lifestyle'));
const CreativePortfolioModel = lazy(() => import('@/pages/CreativePortfolio/Model'));
const ProductDark = lazy(() => import('@/pages/ProductDark'));
const ProductDarkStandalone = lazy(() => import('@/pages/ProductDark/Standalone'));
export const appRoutes = [{
  path: '/',
  name: 'home',
  element: <Home />
}, {
  path: '/product-hotspot',
  name: 'product-hotspot',
  element: <ProductHotspot />
}, {
  path: '/food-delivery',
  name: 'food-delivery',
  element: <FoodDelivery />
}, {
  path: '/food-delivery/accounts',
  name: 'food-delivery-accounts',
  element: <FoodDeliveryAccounts />
}, {
  path: '/food-delivery/login',
  name: 'food-delivery-login',
  element: <FoodDeliveryLogin />
}, {
  path: '/food-delivery/registration',
  name: 'food-delivery-registration',
  element: <FoodDeliveryRegistration />
}, {
  path: '/food-delivery/restaurant-detail',
  name: 'food-delivery-restaurant-detail',
  element: <FoodDeliveryRestaurantDetail />
}, {
  path: '/food-delivery/restaurant-listing',
  name: 'food-delivery-restaurant-listing',
  element: <FoodDeliveryRestaurantListing />
}, {
  path: '/creative-startup',
  name: 'creative-startup-home',
  element: <CreativeStartup />
}, {
  path: '/creative-startup/single-blog',
  name: 'creative-startup-single-blog',
  element: <CreativeStartupSingleBlog />
}, {
  path: '/creative-startup/standalone',
  name: 'creative-startup-standalone',
  element: <CreativeStartupStandalone />
}, {
  path: '/creative-startup/standard-blog',
  name: 'creative-startup-standard-blog',
  element: <CreativeStartupStandardBlog />
}, {
  path: '/ad-agency',
  name: 'ad-agency',
  element: <AdAgency />
}, {
  path: '/personal-hotspot',
  name: 'personal-hotspot',
  element: <PersonalHotspot />
}, {
  path: '/dark-agency',
  name: 'dark-agency',
  element: <DarkAgency />
}, {
  path: '/dark-agency/standalone',
  name: 'dark-agency-standalone',
  element: <DarkAgencyStandalone />
}, {
  path: '/creative-piling',
  name: 'creative-piling',
  element: <CreativePiling />
}, {
  path: '/skincare',
  name: 'skincare-index',
  element: <Skincare />
}, {
  path: '/skincare/standalone',
  name: 'skincare-standalone',
  element: <SkincareStandalone />
}, {
  path: '/model-agency',
  name: 'model-agency-index',
  element: <ModelAgency />
}, {
  path: '/model-agency/about',
  name: 'model-agency-about',
  element: <ModelAgencyAbout />
}, {
  path: '/model-agency/contact',
  name: 'model-agency-contact',
  element: <ModelAgencyContact />
}, {
  path: '/model-agency/works',
  name: 'model-agency-works',
  element: <ModelAgencyHowItWorks />
}, {
  path: '/model-agency/models',
  name: 'model-agency-models',
  element: <ModelAgencyModels />
}, {
  path: '/gym',
  name: 'gym-index',
  element: <Gym />
}, {
  path: '/gym/contact',
  name: 'gym-contact',
  element: <GymContact />
}, {
  path: '/gym/gallery',
  name: 'gym-gallery',
  element: <GymGallery />
}, {
  path: '/gym/pricing',
  name: 'gym-pricing',
  element: <GymPricing />
}, {
  path: '/gym/schedule',
  name: 'gym-schedule',
  element: <GymSchedule />
}, {
  path: '/football',
  name: 'football-index',
  element: <Football />
}, {
  path: '/football/standalone',
  name: 'football-standalone',
  element: <FootballStandalone />
}, {
  path: '/coffee',
  name: 'coffee-index',
  element: <Coffee />
}, {
  path: '/coffee/standalone',
  name: 'coffee-standalone',
  element: <CoffeeStandalone />
}, {
  path: '/surfing',
  name: 'surfing-index',
  element: <Surfing />
}, {
  path: '/surfing/standalone',
  name: 'surfing-standalone',
  element: <SurfingStandalone />
}, {
  path: '/innovative-parallax',
  name: 'innovative-parallax',
  element: <InnovativeParallax />
}, {
  path: '/interior-designer',
  name: 'interior-designer-index',
  element: <InteriorDesigner />
}, {
  path: '/interior-designer/standalone',
  name: 'interior-designer-standalone',
  element: <InteriorDesignerStandalone />
}, {
  path: '/event',
  name: 'event-index',
  element: <Event />
}, {
  path: '/event/about',
  name: 'event-about',
  element: <AboutEvent />
}, {
  path: '/wedding',
  name: 'wedding-index',
  element: <Wedding />
}, {
  path: '/wedding/standalone',
  name: 'wedding-standalone',
  element: <WeddingStandalone />
}, {
  path: '/portfolio-column',
  name: 'portfolio-column-index',
  element: <PortfolioColumn />
}, {
  path: '/personal',
  name: 'personal-index',
  element: <Personal />
}, {
  path: '/creative-portfolio',
  name: 'creative-portfolio-index',
  element: <CreativePortfolio />
}, {
  path: '/creative-portfolio/food',
  name: 'creative-portfolio-food',
  element: <CreativePortfolioFood />
}, {
  path: '/creative-portfolio/lifestyle',
  name: 'creative-portfolio-lifestyle',
  element: <CreativePortfolioLifestyle />
}, {
  path: '/creative-portfolio/model',
  name: 'creative-portfolio-model',
  element: <CreativePortfolioModel />
}, {
  path: '/product-dark',
  name: 'product-dark-index',
  element: <ProductDark />
}, {
  path: '/product-dark/standalone',
  name: 'product-dark-standalone',
  element: <ProductDarkStandalone />
}];