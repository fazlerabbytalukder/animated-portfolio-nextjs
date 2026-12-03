import { contactScene } from "@/data/home";
import { introCallHref, site } from "@/data/site";
import Button from "@/components/ui/Button";
import { StickerIcon } from "@/components/icons";

export default function Contact() {
  return (
    <section id="contact" className="tb_contact">
      <div className="tb_wrap">
        <div className="tb_contact-in">
          <p className="tb_contact-lead">{contactScene.lead}</p>
          <h2 className="tb_contact-title">{contactScene.title}</h2>
          <div className="tb_actions">
            <Button href={introCallHref}>{contactScene.button}</Button>
            <Button href={`mailto:${site.email}`} variant="ghost">
              {site.email}
            </Button>
          </div>
          <p className="tb_mono">{contactScene.note}</p>
        </div>
      </div>
      <div aria-hidden="true" className="tb_sticker">
        <StickerIcon />
        <span className="tb_sticker-text">
          <span className="tb_sticker-small">{contactScene.stickerSmall}</span>
          <span className="tb_sticker-big">{contactScene.stickerBig}</span>
        </span>
      </div>
    </section>
  );
}
