import AboutMe from '@/components/desk/AboutMe';
import { travel } from '@/info/desk';
import SectionTitle from '../SectionTitle';
import Travel from './Travel';

export default function AboutSection() {
  return (
    <section id="about" className="pt-[72px]">
      <AboutMe
        className="gap-4 lg:grid-cols-[1fr_2fr] lg:gap-10 [@media(min-width:640px)_and_(max-height:500px)]:grid-cols-[1fr_2fr] [@media(min-width:640px)_and_(max-height:500px)]:gap-8"
        photoClassName="aspect-square sm:aspect-[4/3] lg:aspect-auto lg:flex-1 [@media(min-width:640px)_and_(max-height:500px)]:aspect-square"
        heading={<SectionTitle className="mb-3">About me</SectionTitle>}
      />
      {travel.shown && <Travel />}
    </section>
  );
}
