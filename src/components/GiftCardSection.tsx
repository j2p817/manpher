import { useMemo, useState, type FormEvent } from 'react';
import { Check, Copy, Gift, MessageCircle, Smartphone, Sparkles } from 'lucide-react';
import {
  buildWhatsAppUrl,
  formatQuetzales,
  GIFT_CARD_AMOUNTS,
  GIFT_CARD_PRESET_MESSAGES,
  IMAGES,
  WHATSAPP_DISPLAY,
} from '../data/manpherData';
import { ResilientImage } from './ResilientImage';

type GiftFormat = 'digital' | 'fisica';

export function GiftCardSection() {
  const [format, setFormat] = useState<GiftFormat>('digital');
  const [isCustomAmount, setIsCustomAmount] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState<number>(250);
  const [customAmountInput, setCustomAmountInput] = useState<string>('300');
  const [fromName, setFromName] = useState('');
  const [toName, setToName] = useState('');
  const [dedication, setDedication] = useState<string>(GIFT_CARD_PRESET_MESSAGES[0]);
  const [deliveryNote, setDeliveryNote] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [summaryReady, setSummaryReady] = useState(false);
  const [copied, setCopied] = useState(false);

  const effectiveAmount = useMemo(() => {
    if (!isCustomAmount) return selectedAmount;
    const parsed = Number(customAmountInput.replace(/[^\d.]/g, ''));
    return Number.isFinite(parsed) && parsed > 0 ? Math.round(parsed) : 0;
  }, [isCustomAmount, selectedAmount, customAmountInput]);

  const formattedMessage = useMemo(() => {
    const formatLabel =
      format === 'digital'
        ? 'Gift Card Digital (envío inmediato por WhatsApp)'
        : 'Gift Card Física (tarjeta negro y dorado en empaque de regalo)';
    const sender = fromName.trim() || 'Por confirmar';
    const recipient = toName.trim() || 'Por confirmar';
    const note = dedication.trim() || 'ManPher te consiente';

    const lines = [
      'Hola ManPher, quiero pedir una Gift Card:',
      `• Formato: ${formatLabel}`,
      `• Monto: ${formatQuetzales(effectiveAmount)}`,
      `• De parte de: ${sender}`,
      `• Para: ${recipient}`,
      `• Mensaje: "${note}"`,
    ];

    if (deliveryNote.trim()) {
      lines.push(`• Nota de entrega / pago: ${deliveryNote.trim()}`);
    }

    lines.push('¿Me ayudan a coordinar el pago y la entrega?');
    return lines.join('\n');
  }, [format, effectiveAmount, fromName, toName, dedication, deliveryNote]);

  const whatsappUrl = useMemo(() => buildWhatsAppUrl(formattedMessage), [formattedMessage]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCopied(false);

    if (effectiveAmount < 75) {
      setErrorMessage('Ingresa un monto mínimo de Q75 para tu Gift Card.');
      setSummaryReady(false);
      return;
    }

    if (!fromName.trim() || !toName.trim()) {
      setErrorMessage('Por favor completa el nombre de quien regala y el nombre del destinatario.');
      setSummaryReady(false);
      return;
    }

    setErrorMessage(null);
    setSummaryReady(true);
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="gift-cards"
      aria-labelledby="giftcard-heading"
      className="border-b border-white/10 bg-[#141416] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.14em] text-[#D4AF5A] uppercase">
            Gift Cards ManPher
          </p>
          <h2
            id="giftcard-heading"
            className="mt-3 font-editorial text-3xl font-semibold text-[#F8F7F4] sm:text-4xl lg:text-5xl [text-wrap:balance]"
          >
            Regala un momento de cuidado en versión digital o física.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#C7C4BC] sm:text-base">
            Personaliza el formato, monto y dedicatoria en menos de un minuto. Al confirmar,
            generamos tu pedido ordenado y listo para WhatsApp ({WHATSAPP_DISPLAY}).
          </p>
        </div>

        {/* Interactive 2-column configurator */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left column: Live interactive Gift Card visual + packaging preview */}
          <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-5">
            {/* Live embossed luxury card */}
            <div
              aria-label="Vista previa en vivo de tu Gift Card ManPher"
              className="relative overflow-hidden rounded-sm border border-[#D4AF5A]/50 bg-gradient-to-br from-[#19191D] via-[#0E0E10] to-[#080809] p-6 shadow-2xl sm:p-7"
            >
              {/* Subtle geometric inner frame */}
              <div
                className="pointer-events-none absolute inset-3 rounded-sm border border-[#D4AF5A]/25"
                aria-hidden="true"
              />

              <div className="relative flex min-h-[220px] flex-col justify-between gap-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-editorial text-2xl font-semibold tracking-wide text-[#F8F7F4]">
                      ManPher
                    </p>
                    <p className="text-[11px] tracking-[0.16em] text-[#D4AF5A] uppercase">
                      Beauty Salon + Barber
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] text-[#9A968E]">
                      {format === 'digital' ? 'Edición Digital' : 'Edición Física'}
                    </p>
                    <p className="mt-0.5 text-2xl font-semibold text-[#D4AF5A] tabular-nums">
                      {effectiveAmount > 0 ? formatQuetzales(effectiveAmount) : 'Q---'}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 border-y border-white/10 py-4">
                  <p className="font-editorial text-xl italic text-[#F8F7F4] sm:text-2xl">
                    “{dedication.trim() || 'ManPher te consiente'}”
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div className="min-w-0">
                    <span className="block text-[11px] text-[#9A968E]">Para</span>
                    <span className="mt-0.5 block truncate font-medium text-[#F8F7F4]">
                      {toName.trim() || 'Nombre del destinatario'}
                    </span>
                  </div>
                  <div className="min-w-0 text-right">
                    <span className="block text-[11px] text-[#9A968E]">De parte de</span>
                    <span className="mt-0.5 block truncate font-medium text-[#F8F7F4]">
                      {fromName.trim() || 'Tu nombre'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Format details + physical packaging photograph */}
            <div className="overflow-hidden rounded-sm border border-white/10 bg-[#0B0B0C]">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <ResilientImage
                  src={IMAGES.giftCard}
                  alt="Presentación de Gift Card física ManPher en tarjeta negra con detalles dorados y sobre de regalo"
                  fallbackTitle="Empaque Gift Card ManPher"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-medium text-[#D4AF5A]">
                  {format === 'digital'
                    ? 'Entrega inmediata · Sin costo de envío'
                    : 'Empaque de regalo · Recoge en el salón o coordina envío'}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#C7C4BC]">
                  {format === 'digital'
                    ? 'Ideal para sorpresas del mismo día. Recibes la tarjeta personalizada lista para reenviar por WhatsApp al confirmar tu pago.'
                    : 'Incluye tarjeta impresa negro mate con acentos dorados y sobre rígido con lazo satinado. Válida en Beauty Salon y Barbería.'}
                </p>
              </div>
            </div>
          </div>

          {/* Right column: Guided customization form */}
          <div className="rounded-sm border border-white/10 bg-[#0B0B0C] p-6 sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Step 1: Format selector */}
              <fieldset>
                <legend className="text-xs font-semibold tracking-wide text-[#F8F7F4] uppercase">
                  1. Elige el formato
                </legend>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => {
                      setFormat('digital');
                      setSummaryReady(false);
                    }}
                    aria-pressed={format === 'digital'}
                    className={`flex min-h-[76px] cursor-pointer items-start gap-3 rounded-sm border p-4 text-left transition-colors duration-150 ${
                      format === 'digital'
                        ? 'border-[#D4AF5A] bg-[#D4AF5A]/12 text-[#F8F7F4]'
                        : 'border-white/15 bg-[#141416] text-[#C7C4BC] hover:border-white/30'
                    }`}
                  >
                    <Smartphone
                      className={`mt-0.5 h-5 w-5 shrink-0 ${
                        format === 'digital' ? 'text-[#D4AF5A]' : 'text-[#9A968E]'
                      }`}
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block text-sm font-semibold text-[#F8F7F4]">
                        Gift Card Digital
                      </span>
                      <span className="mt-0.5 block text-xs text-[#C7C4BC]">
                        Envío al instante por WhatsApp
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setFormat('fisica');
                      setSummaryReady(false);
                    }}
                    aria-pressed={format === 'fisica'}
                    className={`flex min-h-[76px] cursor-pointer items-start gap-3 rounded-sm border p-4 text-left transition-colors duration-150 ${
                      format === 'fisica'
                        ? 'border-[#D4AF5A] bg-[#D4AF5A]/12 text-[#F8F7F4]'
                        : 'border-white/15 bg-[#141416] text-[#C7C4BC] hover:border-white/30'
                    }`}
                  >
                    <Gift
                      className={`mt-0.5 h-5 w-5 shrink-0 ${
                        format === 'fisica' ? 'text-[#D4AF5A]' : 'text-[#9A968E]'
                      }`}
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block text-sm font-semibold text-[#F8F7F4]">
                        Gift Card Física
                      </span>
                      <span className="mt-0.5 block text-xs text-[#C7C4BC]">
                        Sobre negro mate y lazo de regalo
                      </span>
                    </div>
                  </button>
                </div>
              </fieldset>

              {/* Step 2: Amount selector */}
              <fieldset>
                <legend className="text-xs font-semibold tracking-wide text-[#F8F7F4] uppercase">
                  2. Selecciona el monto
                </legend>
                <div className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-5">
                  {GIFT_CARD_AMOUNTS.map((amount) => {
                    const active = !isCustomAmount && selectedAmount === amount;
                    return (
                      <button
                        key={amount}
                        type="button"
                        onClick={() => {
                          setIsCustomAmount(false);
                          setSelectedAmount(amount);
                          setErrorMessage(null);
                          setSummaryReady(false);
                        }}
                        aria-pressed={active}
                        className={`min-h-11 cursor-pointer rounded-sm border px-3 py-2 text-sm font-semibold tabular-nums transition-colors duration-150 whitespace-nowrap ${
                          active
                            ? 'border-[#D4AF5A] bg-[#D4AF5A] text-[#0B0B0C]'
                            : 'border-white/15 bg-[#141416] text-[#F8F7F4] hover:border-[#D4AF5A]/50'
                        }`}
                      >
                        {formatQuetzales(amount)}
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => {
                      setIsCustomAmount(true);
                      setErrorMessage(null);
                      setSummaryReady(false);
                    }}
                    aria-pressed={isCustomAmount}
                    className={`min-h-11 cursor-pointer rounded-sm border px-3 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap ${
                      isCustomAmount
                        ? 'border-[#D4AF5A] bg-[#D4AF5A] text-[#0B0B0C]'
                        : 'border-white/15 bg-[#141416] text-[#F8F7F4] hover:border-[#D4AF5A]/50'
                    }`}
                  >
                    Otro monto
                  </button>
                </div>

                {isCustomAmount && (
                  <div className="mt-3">
                    <label
                      htmlFor="gift-custom-amount"
                      className="block text-xs font-medium text-[#C7C4BC]"
                    >
                      Monto libre en Quetzales (mínimo Q75)
                    </label>
                    <div className="relative mt-1.5 max-w-xs">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#D4AF5A]"
                      >
                        Q
                      </span>
                      <input
                        id="gift-custom-amount"
                        type="number"
                        min={75}
                        step={25}
                        inputMode="numeric"
                        value={customAmountInput}
                        onChange={(e) => {
                          setCustomAmountInput(e.target.value);
                          setSummaryReady(false);
                        }}
                        className="min-h-11 w-full rounded-sm border border-white/20 bg-[#141416] py-2.5 pl-8 pr-4 text-sm text-[#F8F7F4] tabular-nums placeholder:text-[#9A968E] focus:border-[#D4AF5A]"
                        placeholder="300"
                      />
                    </div>
                  </div>
                )}
              </fieldset>

              {/* Step 3: Personalization */}
              <div className="space-y-4">
                <p className="text-xs font-semibold tracking-wide text-[#F8F7F4] uppercase">
                  3. Personaliza los detalles
                </p>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="gift-from-name"
                      className="block text-xs font-medium text-[#C7C4BC]"
                    >
                      De parte de <span className="text-[#D4AF5A]">*</span>
                    </label>
                    <input
                      id="gift-from-name"
                      type="text"
                      required
                      value={fromName}
                      onChange={(e) => {
                        setFromName(e.target.value);
                        setSummaryReady(false);
                      }}
                      placeholder="Ej. Sofía Castellanos"
                      className="mt-1.5 min-h-11 w-full rounded-sm border border-white/20 bg-[#141416] px-3.5 py-2.5 text-sm text-[#F8F7F4] placeholder:text-[#9A968E] focus:border-[#D4AF5A]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="gift-to-name"
                      className="block text-xs font-medium text-[#C7C4BC]"
                    >
                      Para (destinatario) <span className="text-[#D4AF5A]">*</span>
                    </label>
                    <input
                      id="gift-to-name"
                      type="text"
                      required
                      value={toName}
                      onChange={(e) => {
                        setToName(e.target.value);
                        setSummaryReady(false);
                      }}
                      placeholder="Ej. Claudia Morales"
                      className="mt-1.5 min-h-11 w-full rounded-sm border border-white/20 bg-[#141416] px-3.5 py-2.5 text-sm text-[#F8F7F4] placeholder:text-[#9A968E] focus:border-[#D4AF5A]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="gift-dedication"
                    className="block text-xs font-medium text-[#C7C4BC]"
                  >
                    Mensaje breve en la tarjeta
                  </label>
                  <input
                    id="gift-dedication"
                    type="text"
                    maxLength={90}
                    value={dedication}
                    onChange={(e) => {
                      setDedication(e.target.value);
                      setSummaryReady(false);
                    }}
                    placeholder="ManPher te consiente"
                    className="mt-1.5 min-h-11 w-full rounded-sm border border-white/20 bg-[#141416] px-3.5 py-2.5 text-sm text-[#F8F7F4] placeholder:text-[#9A968E] focus:border-[#D4AF5A]"
                  />

                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {GIFT_CARD_PRESET_MESSAGES.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => {
                          setDedication(preset);
                          setSummaryReady(false);
                        }}
                        className={`min-h-8 cursor-pointer rounded-sm border px-2.5 py-1 text-xs transition-colors duration-150 ${
                          dedication === preset
                            ? 'border-[#D4AF5A]/80 text-[#D4AF5A]'
                            : 'border-white/10 text-[#9A968E] hover:border-white/25 hover:text-[#F8F7F4]'
                        }`}
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="gift-delivery-note"
                    className="block text-xs font-medium text-[#C7C4BC]"
                  >
                    Nota de entrega o fecha deseada (opcional)
                  </label>
                  <input
                    id="gift-delivery-note"
                    type="text"
                    value={deliveryNote}
                    onChange={(e) => {
                      setDeliveryNote(e.target.value);
                      setSummaryReady(false);
                    }}
                    placeholder={
                      format === 'digital'
                        ? 'Ej. Para enviar hoy antes de las 5:00 p. m.'
                        : 'Ej. Paso a recogerla mañana por la tarde'
                    }
                    className="mt-1.5 min-h-11 w-full rounded-sm border border-white/20 bg-[#141416] px-3.5 py-2.5 text-sm text-[#F8F7F4] placeholder:text-[#9A968E] focus:border-[#D4AF5A]"
                  />
                </div>
              </div>

              {/* Validation Error */}
              {errorMessage && (
                <div
                  role="alert"
                  className="rounded-sm border border-amber-400/50 bg-amber-500/10 px-4 py-3 text-xs font-medium text-amber-200"
                >
                  Atención: {errorMessage}
                </div>
              )}

              {/* Submit CTA */}
              {!summaryReady ? (
                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#D4AF5A] px-6 py-3 text-sm font-semibold text-[#0B0B0C] transition-colors duration-150 hover:bg-[#E1BE6E]"
                  >
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    <span>Generar pedido de Gift Card</span>
                  </button>
                  <p className="mt-2.5 text-center text-xs text-[#9A968E]">
                    Podrás revisar el resumen exacto antes de enviarlo al WhatsApp {WHATSAPP_DISPLAY}.
                  </p>
                </div>
              ) : (
                /* Ready-to-send confirmation receipt */
                <div
                  aria-live="polite"
                  className="rounded-sm border border-[#D4AF5A]/50 bg-[#141416] p-5"
                >
                  <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#D4AF5A]">
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Pedido listo para enviar por WhatsApp</span>
                    </div>
                    <span className="text-xs font-semibold text-[#F8F7F4] tabular-nums">
                      {formatQuetzales(effectiveAmount)}
                    </span>
                  </div>

                  <pre className="mt-3 whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#C7C4BC]">
                    {formattedMessage}
                  </pre>

                  <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-sm bg-[#D4AF5A] px-5 py-3 text-sm font-semibold text-[#0B0B0C] transition-colors duration-150 hover:bg-[#E1BE6E] whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Enviar pedido a WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-sm border border-white/20 px-4 py-3 text-xs font-semibold text-[#F8F7F4] transition-colors duration-150 hover:border-[#D4AF5A] hover:text-[#D4AF5A] whitespace-nowrap"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#D4AF5A]" aria-hidden="true" />
                          <span>Resumen copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copiar resumen</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
