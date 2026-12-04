import Image from "next/image";
import { InquiryButton } from "@/components/inquiry";
import { mailto } from "@/content/site";

/**
 * "Let's start a conversation.": where every "Start a Conversation" link on the
 * site lands (#contact). The button opens the inquiry panel on its topic picker
 * (an email without scripts).
 */
export function Closing() {
  return (
    <section className="closing" id="contact">
      <div className="dj-wrap closing-grid reveal">
        <div className="closing-copy">
          <span className="dj-label dj-label--on-dark">NEXT STEPS</span>
          <h2>{"Let's start a conversation."}</h2>
          <p>Speaking, education, industry strategy, and clinical consulting all start with a good question.</p>
          <InquiryButton variant="on-dark" href={mailto("Start a Conversation")}>
            GET IN TOUCH <span aria-hidden="true">↗</span>
          </InquiryButton>
        </div>
        <div className="closing-portrait">
          <Image
            alt="Dr. Joy seated and smiling"
            src="/media/home/dr-joy-seated.png"
            width={1122}
            height={1402}
            quality={90}
            sizes="(max-width: 720px) 250px, 300px"
          />
        </div>
      </div>
    </section>
  );
}
