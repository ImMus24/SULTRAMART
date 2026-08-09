"use client";

import { SearchDialog } from "@/components/shared/search-dialog";
import { HeroSection } from "@/features/home/hero-section";
import { StatsSection } from "@/features/home/stats-section";
import { CategoriesSection } from "@/features/home/categories-section";
import { FeaturedSection } from "@/features/home/featured-section";
import { FlashSaleSection } from "@/features/home/flash-sale-section";
import { PopularSection } from "@/features/home/popular-section";
import { TopStoresSection } from "@/features/home/top-stores-section";
import { RegionsSection } from "@/features/home/regions-section";
import { WhyUsSection } from "@/features/home/why-us-section";
import { TestimonialsSection } from "@/features/home/testimonials-section";
import { ArticlesSection } from "@/features/home/articles-section";
import { NewsletterSection } from "@/features/home/newsletter-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <CategoriesSection />
      <FeaturedSection />
      <FlashSaleSection />
      <PopularSection />
      <TopStoresSection />
      <RegionsSection />
      <WhyUsSection />
      <TestimonialsSection />
      <ArticlesSection />
      <NewsletterSection />
      <SearchDialog />
    </>
  );
}
