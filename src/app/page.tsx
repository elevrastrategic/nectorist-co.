import { CareTips } from "@/features/home/CareTips";
import { ComingSoon } from "@/features/home/ComingSoon";
import { EverydayUses } from "@/features/home/EverydayUses";
import { Faq } from "@/features/home/Faq";
import { Hero } from "@/features/home/Hero";
import { Journey } from "@/features/home/Journey";
import { OrderSection } from "@/features/home/OrderSection";
import { RawPromise } from "@/features/home/RawPromise";
import { ShopSection } from "@/features/home/ShopSection";
import { Ticker } from "@/features/home/Ticker";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Ticker />
      <ShopSection />
      <RawPromise />
      <EverydayUses />
      <Journey />
      <CareTips />
      <ComingSoon />
      <Faq />
      <OrderSection />
    </>
  );
}
