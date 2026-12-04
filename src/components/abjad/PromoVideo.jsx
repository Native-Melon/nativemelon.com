import * as React from "react";
import { PROMO_VIDEO_ID } from "../../config/abjad";
import { T } from "../../lib/abjad/ui";

/** "Watch the video" button and its dialog. The YouTube player is only loaded once a visitor asks for it. */
export default function PromoVideo({ lang }) {
  const tt = T[lang];
  const dialogRef = React.useRef(null);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    if (open) dialogRef.current.showModal();
  }, [open]);

  return (
    <>
      <button type="button" className="abx-promo-btn" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        <span aria-hidden="true">▶</span> {tt.promo}
      </button>
      {open && (
        // a click whose target is the dialog itself landed on the backdrop (or its padding)
        <dialog
          ref={dialogRef}
          className="abx-promo"
          aria-label={tt.promoTitle}
          onClose={() => setOpen(false)}
          onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
        >
          <button type="button" className="abx-close-x" onClick={() => dialogRef.current.close()}>{tt.close} ✕</button>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${PROMO_VIDEO_ID}?autoplay=1&playsinline=1&rel=0`}
            title={tt.promoTitle}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        </dialog>
      )}
    </>
  );
}
