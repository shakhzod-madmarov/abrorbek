import { useId } from "react";
import { A11Y_LABELS } from "../constants/a11yLabels";
import { useLanguage } from "../context/LanguageContext";
import { useModalA11y } from "../hooks/useModalA11y";
import { CloseIcon } from "./MedicalIcons";

export const PosterLightboxModal = ({ isOpen, onClose, title, src, alt }) => {
  const { t } = useLanguage();
  const headingId = useId();
  const dialogRef = useModalA11y(isOpen, onClose);

  if (!isOpen || !src) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={headingId}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-brand-deep/85 p-4 backdrop-blur-sm"
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-4 shadow-2xl sm:p-6"
      >
        <div className="mb-3 flex items-center justify-between gap-4">
          <h2 id={headingId} className="font-display text-base font-bold text-brand-deep sm:text-lg">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t(A11Y_LABELS.close)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brand-steel/25 bg-surface-mist text-brand-deep transition-colors hover:bg-brand-teal/20"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>
        <img
          src={src}
          alt={alt || title}
          className="mx-auto max-h-[78vh] w-auto rounded-xl border border-brand-steel/20 object-contain"
        />
      </div>
    </div>
  );
};
