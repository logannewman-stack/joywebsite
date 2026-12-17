import type { Scope } from "@/lib/behaviour";
import { mailto, site } from "@/content/site";
import { setText } from "./text";

/**
 * Opens `dialog` as a modal: the browser moves focus inside, keeps it there,
 * closes on Escape and returns focus to the opener. This adds the close
 * buttons and a click on the dimmed surround.
 */
function wire(scope: Scope, dialog: HTMLDialogElement) {
  let opener: HTMLElement | null = null;
  let pressedOutside = false;

  dialog.querySelectorAll("[data-close-dialog]").forEach((button) => scope.on(button, "click", () => dialog.close()));
  // Only a press that starts and ends on the surround closes: dragging a text selection out of a field does not.
  scope.on(dialog, "pointerdown", (event: PointerEvent) => {
    pressedOutside = event.target === dialog;
  });
  scope.on(dialog, "click", (event: MouseEvent) => {
    if (pressedOutside && event.target === dialog) dialog.close();
    pressedOutside = false;
  });
  scope.on(dialog, "close", () => {
    opener?.focus();
    opener = null;
  });
  scope.add(() => {
    if (dialog.open) dialog.close();
  });

  return () => {
    opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (!dialog.open) dialog.showModal();
    dialog.querySelector<HTMLElement>("[data-close-dialog]")?.focus();
  };
}

/**
 * The two dialogs.
 *
 * "Check Availability" opens from every [data-open-inquiry] button with that
 * button's program chosen (or, when the program is not in the list, written
 * into the notes). Submitting posts it to /api/inquiry as a speaking inquiry,
 * which forwards it to GoHighLevel. When no webhook is set yet (503), or the
 * send fails, it says plainly that nothing was sent and opens an email draft
 * to Dr. Joy's address with the details instead.
 *
 * "Get the speaker packet" opens from every [data-open-packet] button. It
 * posts to /api/inquiry as a `speaker_packet` entry; once GoHighLevel has
 * accepted it, the form gives way to the packet's download link. Otherwise it
 * says nothing was sent and offers an email to Dr. Joy.
 *
 * The reel dialog opens from the play button, which is only on the page once
 * `speakerReel` is set in content.ts.
 */
export function initDialogs(root: HTMLElement, scope: Scope) {
  const availability = root.querySelector<HTMLDialogElement>("#sp-availability");
  const form = availability?.querySelector("form");
  if (availability && form) {
    const interest = form.elements.namedItem("interest") as HTMLSelectElement;
    const notes = form.elements.namedItem("notes") as HTMLTextAreaElement;
    const message = form.querySelector<HTMLElement>(".form-msg");
    const open = wire(scope, availability);

    scope.on(root, "click", (event: MouseEvent) => {
      const button = (event.target as Element).closest<HTMLElement>("[data-open-inquiry]");
      if (!button) return;
      const program = button.dataset.openInquiry || "Speaking inquiry";
      const listed = [...interest.options].some((option) => option.value === program);
      interest.value = listed ? program : "Speaking inquiry";
      notes.value = listed ? "" : program;
      setText(message, "");
      open();
    });

    const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    let sending = false;
    scope.on(form, "submit", async (event: SubmitEvent) => {
      event.preventDefault();
      if (sending) return;
      const data = new FormData(form);
      const field = (name: string) => String(data.get(name) ?? "").trim();
      const lines = [
        ["Name", `${field("first")} ${field("last")}`.trim()],
        ["Email", field("email")],
        ["Organization", field("organization")],
        ["Date", field("eventdate")],
        ["Interest", field("interest")],
        ["Event details", field("notes")],
      ];
      const emailDraft = () => {
        const subject = `Speaking inquiry: ${field("interest") || "Event"}`;
        const body = lines.map(([name, value]) => `${name}: ${value || "Not specified"}`).join("\r\n");
        window.location.href = mailto(subject) + "&body=" + encodeURIComponent(body);
      };
      const details = [`Program of interest: ${field("interest") || "Not specified"}`, field("notes")].filter(Boolean).join("\n\n");

      sending = true;
      submit?.setAttribute("aria-disabled", "true");
      setText(message, "Sending…");
      let status = 0;
      try {
        const res = await fetch("/api/inquiry", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "speaking",
            page: window.location.pathname,
            fields: {
              first_name: field("first"),
              last_name: field("last"),
              email: field("email"),
              organization: field("organization"),
              event_dates: field("eventdate"),
              message: details,
              company_website: field("company_website"),
            },
          }),
        });
        status = res.status;
      } catch {
        status = 0;
      }
      sending = false;
      submit?.removeAttribute("aria-disabled");

      if (status === 200) {
        form.reset();
        setText(message, "Thank you. Your inquiry was sent, and Dr. Joy’s team will be in touch.");
      } else if (status === 422) {
        setText(message, "Please check your email address and try again.");
      } else {
        setText(message, "Your inquiry couldn’t be sent from this page, so nothing was sent. Your email application will open with the details to send instead.");
        emailDraft();
      }
    });
    scope.add(() => setText(message, ""));
  }

  initPacket(root, scope);

  // The reel: the player starts as the dialog opens (the visitor pressed play) and stops when it closes.
  const reel = root.querySelector<HTMLDialogElement>("#sp-reel");
  if (reel) {
    const open = wire(scope, reel);
    const video = reel.querySelector("video");
    scope.on(root.querySelector("[data-open-reel]"), "click", () => {
      open();
      video?.play().catch(() => {
        // Refused (or no file yet): the player's own controls are there to start it.
      });
    });
    if (video) {
      scope.on(reel, "close", () => video.pause());
      scope.add(() => video.pause());
    }
  }
}

/** The speaker packet form (PacketDialog). */
function initPacket(root: HTMLElement, scope: Scope) {
  const dialog = root.querySelector<HTMLDialogElement>("#sp-packet");
  const form = dialog?.querySelector("form");
  const done = dialog?.querySelector<HTMLElement>(".packet-done");
  if (!dialog || !form || !done) return;
  const message = form.querySelector<HTMLElement>(".form-msg");
  const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const open = wire(scope, dialog);
  // After a send the dialog keeps offering the packet for the rest of the visit.
  let sent = false;

  scope.on(root, "click", (event: MouseEvent) => {
    if (!(event.target as Element).closest("[data-open-packet]")) return;
    if (!sent) message?.replaceChildren();
    open();
  });

  let sending = false;
  scope.on(form, "submit", async (event: SubmitEvent) => {
    event.preventDefault();
    if (sending) return;
    const data = new FormData(form);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    sending = true;
    submit?.setAttribute("aria-disabled", "true");
    setText(message, "Sending…");
    let status = 0;
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "speaker_packet",
          page: window.location.pathname,
          fields: {
            first_name: field("first"),
            last_name: field("last"),
            email: field("email"),
            organization: field("organization"),
            company_website: field("company_website"),
          },
        }),
      });
      status = res.status;
    } catch {
      status = 0;
    }
    sending = false;
    submit?.removeAttribute("aria-disabled");

    if (status === 200) {
      sent = true;
      form.reset();
      message?.replaceChildren();
      form.hidden = true;
      done.hidden = false;
      done.focus();
      return;
    }
    if (status === 422) {
      setText(message, "Please check your email address and try again.");
      return;
    }
    // Not connected yet (503) or the send failed: say so, and offer an email to Dr. Joy with the details.
    const body = [
      "Please send me the speaker packet.",
      "",
      `Name: ${`${field("first")} ${field("last")}`.trim()}`,
      `Email: ${field("email")}`,
      `Organization: ${field("organization") || "Not specified"}`,
    ].join("\r\n");
    const link = document.createElement("a");
    link.href = mailto("Speaker packet request") + "&body=" + encodeURIComponent(body);
    link.textContent = site.email;
    // 503: no webhook set, so trying again will not help; point straight to the email.
    const lead =
      status === 503
        ? site.review
          ? "This form isn’t connected yet, so nothing was sent. Please email "
          : "This form can’t send right now, so nothing was sent. Please email "
        : "Your request couldn’t be sent, so nothing was sent. Please try again, or email ";
    message?.replaceChildren(lead, link, ".");
  });

  scope.add(() => {
    form.hidden = false;
    done.hidden = true;
    message?.replaceChildren();
  });
}
