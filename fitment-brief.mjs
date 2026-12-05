export function buildFitmentBrief({motorcycle,year,part,notes=''}) {
  return {
    filename:'lamina-fitment-brief.txt',
    text:`LAMINA — fitment brief\n\nMotorcycle: ${motorcycle}\nModel year: ${year}\nPart: ${part}\nNotes: ${notes}\n\nPrepared locally — not submitted.\nFitment is not confirmed. No order has been placed.\n`
  };
}
