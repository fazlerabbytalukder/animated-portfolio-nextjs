import Button from "./Button";
import { introCallHref, site } from "@/data/site";

/** "Have a project in mind? Let’s talk." block that closes inner pages. */
export default function Cta() {
  return (
    <section className="tb_cta">
      <div className="tb_wrap">
        <div className="tb_contact-in">
          <p className="tb_contact-lead">Have a project in mind?</p>
          <h2 className="tb_cta-title">Let’s talk.</h2>
          <div className="tb_actions">
            <Button href={introCallHref}>Book an intro call</Button>
            <Button href={`mailto:${site.email}`} variant="ghost">
              {site.email}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
