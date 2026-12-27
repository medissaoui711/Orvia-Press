export async function openEmbeddedPdf(kind: 'answer-faster' | 'priced-diagnostic'): Promise<void> {
  const mod = await import('../data/samples');
  const b64 = kind === 'answer-faster' ? mod.ANSWER_FASTER_SAMPLE_PDF : mod.PRICED_DIAGNOSTIC_PDF;
  const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
  const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
  window.open(url, '_blank', 'noopener');
}
