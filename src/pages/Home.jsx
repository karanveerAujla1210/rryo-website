import Hero from '../components/home/Hero';
import Overview from '../components/home/Overview';
import ServicesPreview from '../components/home/ServicesPreview';
import WhyChoose from '../components/home/WhyChoose';
import TechStack from '../components/home/TechStack';
import Industries from '../components/home/Industries';
import Process from '../components/home/Process';
import Faq from '../components/Faq';
import CTA from '../components/CTA';

export default function Home() {
  return (
    <>
      <Hero />
      <Overview />
      <ServicesPreview />
      <WhyChoose />
      <TechStack />
      <Industries />
      <Process />
      <Faq />
      <CTA
        eyebrow="Let's build the future of digital lending"
        title="Book a demo and see how your organization can lend faster."
        description="Whether you're launching a new lending business or modernizing an existing operation, RRYO Technologies helps digitize every step of the lending lifecycle."
        primaryLabel="Book a demo"
        primaryTo="/contact"
        secondaryLabel="Talk to our experts"
        secondaryTo="/contact"
      />
    </>
  );
}
