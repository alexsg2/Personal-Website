import { ArrowRight } from 'lucide-react';
import AboutMe, { QUIET_LINK } from '@/components/desk/AboutMe';
import Popup from '../Popup';

interface CardPopupProps {
  /** Left out while Travel is hidden. */
  onOpenTravel?: () => void;
  onClose: () => void;
}

/** The card from the box on the desk, with everything about me on it. */
export default function CardPopup({ onOpenTravel, onClose }: CardPopupProps) {
  return (
    <Popup
      name="card"
      label="About me and contact"
      face={[0, 0, 1240, 690]}
      faceClass="rounded-[15px] border-4 border-ink bg-[#fffaf0] py-10 pl-[76px] pr-12 text-[#33211c] shadow-[0_10px_24px_rgba(30,12,6,.4)] [--accent:#8a3527] [--muted:#75604f] [--outline:#26181a] [background-image:linear-gradient(90deg,#2f6a53_28px,#26181a_28px_32px,transparent_32px)]"
      onClose={onClose}
    >
      <AboutMe
        className="h-full grid-cols-[1fr_2fr] gap-12 text-[22px]/[1.5]"
        photoClassName="flex-1"
        heading={<h3 className="mb-3.5 font-heading text-[46px]/[1.1] font-bold">About me</h3>}
        links={
          onOpenTravel && (
            <button type="button" className={QUIET_LINK} onClick={onOpenTravel}>
              My travels
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          )
        }
      />
    </Popup>
  );
}
