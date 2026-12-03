"use client";

import { useState } from "react";

/**
 * Newsletter block. The original posts to Webflow Forms; wire `onSubmit`
 * to your provider (e.g. Buttondown, ConvertKit) when going live.
 */
export default function Subscribe() {
  const [state, setState] = useState<"idle" | "done">("idle");
  return (
    <section className="tb_subscribe-sec">
      <div className="tb_wrap">
        <div className="tb_subscribe">
          <div className="tb_subscribe-txt">
            <h2 className="tb_subscribe-title">New notes, by email.</h2>
            <p className="tb_body">One email when a new note goes up. No tracking pixels, unsubscribe in one click.</p>
          </div>
          <div className="tb_sub-wrap w-form">
            <form
              name="newsletter"
              style={state === "done" ? { display: "none" } : undefined}
              onSubmit={(e) => {
                e.preventDefault();
                setState("done");
              }}
            >
              <label htmlFor="newsletter-email" className="tb_sub-label">
                Email address
              </label>
              <input className="tb_sub-input w-input" maxLength={256} name="Email" placeholder="you@company.com" type="email" id="newsletter-email" required />
              <input type="submit" className="tb_sub-btn w-button" value="Subscribe" />
            </form>
            <div className="w-form-done" style={state === "done" ? { display: "block" } : undefined}>
              <div>Thank you! Your submission has been received!</div>
            </div>
            <div className="w-form-fail">
              <div>Oops! Something went wrong while submitting the form.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
