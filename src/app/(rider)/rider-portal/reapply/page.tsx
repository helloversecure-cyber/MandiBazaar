"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ImageUploadField } from "@/components/ui/ImageUploadField";
import { RequiredMark } from "@/components/ui/FieldLabel";
import { FieldError, FormError } from "@/components/ui/FieldError";
import { SelectField, TextField, scrollToFirstError } from "@/components/auth/FormField";
import { LocationPicker } from "@/components/geo/LocationPicker";
import { RIDER_DOC_UI } from "@/components/rider/rider-docs";
import { useToast } from "@/components/ui/feedback";
import { useFieldErrors } from "@/lib/forms/use-field-errors";
import { PK_CITIES, VEHICLE_TYPES } from "@/lib/validators/pk";
import { RIDER_DOC_FIELDS, validateRiderReapply } from "@/lib/validators/signup-forms";

type ReapplyForm = {
  addressLine: string;
  area: string;
  latitude: string;
  longitude: string;
  city: string;
  vehicleType: string;
  cnicNumber: string;
  accountTitle: string;
  accountNumber: string;
  bankName: string;
  jazzCashNumber: string;
  photoUrl: string;
  cnicUrl: string;
  cnicBackUrl: string;
  licenseUrl: string;
  bikeUrl: string;
  bikeCardUrl: string;
};

const EMPTY: ReapplyForm = {
  addressLine: "",
  area: "",
  latitude: "",
  longitude: "",
  city: "Lahore",
  vehicleType: "Bike",
  cnicNumber: "",
  accountTitle: "",
  accountNumber: "",
  bankName: "",
  jazzCashNumber: "",
  photoUrl: "",
  cnicUrl: "",
  cnicBackUrl: "",
  licenseUrl: "",
  bikeUrl: "",
  bikeCardUrl: "",
};

/**
 * A rejected rider fixes their details and documents and sends the application
 * again (POST /api/rider/reapply). Name, phone, email and password stay as they
 * are. Linked from the "Application rejected" card on the rider dashboard.
 */
export default function RiderReapplyPage() {
  const router = useRouter();
  const toast = useToast();
  const [form, setForm] = useState<ReapplyForm>(EMPTY);
  const fe = useFieldErrors();
  const [loading, setLoading] = useState(false);

  function set<K extends keyof ReapplyForm>(key: K, value: ReapplyForm[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    fe.clear(key);
    if (key === "jazzCashNumber") fe.clear("accountNumber");
  }

  function showErrors(errors: Record<string, string>) {
    fe.setErrors(errors);
    const missingDocs = RIDER_DOC_FIELDS.filter(([k]) => errors[k]).length;
    fe.setFormError(
      missingDocs
        ? `Please fix the highlighted fields and upload ${missingDocs} required photo${missingDocs === 1 ? "" : "s"}`
        : "Please fix the highlighted fields"
    );
    scrollToFirstError(errors);
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const v = validateRiderReapply(form);
    if (!v.success) {
      showErrors(v.errors);
      return;
    }
    fe.clear();
    setLoading(true);
    try {
      const res = await fetch("/api/rider/reapply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!data.success) {
        if (data.fieldErrors) showErrors(data.fieldErrors);
        else fe.setFormError(data.error || "Could not send your application. Please try again.");
        return;
      }
      toast.success("Application sent again. MandiBazaar will review it.");
      router.push("/rider-portal");
      router.refresh();
    } catch {
      fe.setFormError("You seem to be offline. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Link
        href="/rider-portal"
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink-subtle hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </Link>
      <h1 className="text-2xl font-extrabold text-ink">Fix and re-apply</h1>
      <p className="mt-1 text-sm text-ink-muted">
        Correct your details and upload your documents again. Your name, phone and email stay the same.
        MandiBazaar will review the new application.
      </p>

      <form onSubmit={onSubmit} className="mt-6 space-y-6" noValidate>
        <section className="space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wide text-ink-subtle">Home address</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <TextField
              name="addressLine"
              label="House / street"
              required
              placeholder="e.g. House 12, Street 4"
              autoComplete="street-address"
              maxLength={120}
              value={form.addressLine}
              onChange={(e) => set("addressLine", e.target.value)}
              error={fe.get("addressLine")}
            />
            <TextField
              name="area"
              label="Area"
              required
              placeholder="e.g. Model Town"
              maxLength={120}
              value={form.area}
              onChange={(e) => set("area", e.target.value)}
              error={fe.get("area")}
            />
          </div>
          <LocationPicker
            label="Home location (optional)"
            help="Helps us match deliveries near you."
            latitude={form.latitude}
            longitude={form.longitude}
            latitudeError={fe.get("latitude")}
            longitudeError={fe.get("longitude")}
            onChange={(next) => {
              setForm((f) => ({ ...f, ...next }));
              fe.clear("latitude");
              fe.clear("longitude");
            }}
          />
        </section>

        <section className="space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wide text-ink-subtle">Rider details</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <SelectField
              name="city"
              label="City"
              required
              options={PK_CITIES}
              placeholder="Choose your city"
              value={form.city}
              onChange={(e) => set("city", e.target.value)}
              error={fe.get("city")}
            />
            <SelectField
              name="vehicleType"
              label="Vehicle"
              required
              options={VEHICLE_TYPES}
              placeholder="Choose your vehicle"
              value={form.vehicleType}
              onChange={(e) => set("vehicleType", e.target.value)}
              error={fe.get("vehicleType")}
            />
            <TextField
              name="cnicNumber"
              label="CNIC number"
              required
              inputMode="numeric"
              placeholder="35202-1234567-1"
              maxLength={15}
              hint="13 digits, e.g. 35202-1234567-1"
              value={form.cnicNumber}
              onChange={(e) => set("cnicNumber", e.target.value)}
              error={fe.get("cnicNumber")}
            />
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wide text-ink-subtle">Photos for approval</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {RIDER_DOC_FIELDS.map(([key]) => {
              const ui = RIDER_DOC_UI[key];
              return (
                <div key={key} data-field={key}>
                  <ImageUploadField
                    label={ui.label}
                    value={form[key]}
                    onChange={(url) => set(key, url)}
                    folder="riders"
                    kind={ui.kind}
                    capture={ui.capture}
                    hint={ui.hint}
                    required
                  />
                  <FieldError message={fe.get(key)} />
                </div>
              );
            })}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wide text-ink-subtle">Payout account</h2>
          <p className="text-xs text-amber-700 dark:text-amber-300">
            At least one is required
            <RequiredMark />: bank account / IBAN or JazzCash.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <TextField
              name="accountTitle"
              label="Account title"
              placeholder="Name on the account"
              maxLength={80}
              value={form.accountTitle}
              onChange={(e) => set("accountTitle", e.target.value)}
              error={fe.get("accountTitle")}
            />
            <TextField
              name="accountNumber"
              label="Bank account number or IBAN"
              placeholder="0012345678901 or PK36SCBL…"
              maxLength={34}
              hint="10–20 digits, or a 24-character IBAN starting with PK"
              value={form.accountNumber}
              onChange={(e) => set("accountNumber", e.target.value)}
              error={fe.get("accountNumber")}
            />
            <TextField
              name="bankName"
              label="Bank name (optional)"
              placeholder="e.g. Meezan Bank"
              maxLength={80}
              value={form.bankName}
              onChange={(e) => set("bankName", e.target.value)}
              error={fe.get("bankName")}
            />
            <TextField
              name="jazzCashNumber"
              label="JazzCash number"
              type="tel"
              inputMode="tel"
              placeholder="03001234567"
              maxLength={16}
              value={form.jazzCashNumber}
              onChange={(e) => set("jazzCashNumber", e.target.value)}
              error={fe.get("jazzCashNumber")}
            />
          </div>
        </section>

        <FormError message={fe.formError} />
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? "Sending…" : "Send application again"}
        </Button>
      </form>
    </div>
  );
}
