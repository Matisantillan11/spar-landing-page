import Closing from "./_components/closing";
import Faq from "./_components/faq";
import Features from "./_components/features";
import Hero from "./_components/hero";
import StayTuned from "./_components/stay-tuned";
import Problem from "./_components/problem";
import SiteFooter from "./_components/site-footer";
import SiteHeader from "./_components/site-header";
import Steps from "./_components/steps";
import Who from "./_components/who";

export default function LandingPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Problem />
        <Features />
        <Who />
        <Steps />
        <StayTuned />
        <Faq />
        <Closing />
      </main>
      <SiteFooter />
    </>
  );
}
