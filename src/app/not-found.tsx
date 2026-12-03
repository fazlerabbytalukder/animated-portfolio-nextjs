import PageShell from "@/components/layout/PageShell";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <PageShell current="none" variant="is-notes" navFade={false}>
      <section className="tb_page-hero">
        <div className="tb_narrow">
          <div className="tb_hero-in">
            <p className="tb_label">Error 404</p>
            <h1 className="tb_doc-title">Wrong turn.</h1>
            <p className="tb_lede">This page doesn’t exist or has moved. The work is still here, though.</p>
            <div className="tb_actions">
              <Button href="/">Back to home</Button>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
