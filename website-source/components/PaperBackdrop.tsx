import paperField from '../paper-field.svg';

// Preserve live refraction in Chromium. Other engines need a sampleable image.
const needsSampledBackdrop = !/Chrom(?:e|ium)\//.test(navigator.userAgent);

export function PaperBackdrop() {
  return (
    <img
      className="paper-backdrop"
      src={paperField}
      alt=""
      aria-hidden="true"
      data-glisse-backdrop={needsSampledBackdrop ? '' : undefined}
    />
  );
}
