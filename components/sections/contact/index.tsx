"use client";

import Image from "next/image";
import { useLocale } from "@/lib/i18n";
import { FadeUp } from "@/components/shared/fade-up";
import { Heading, Toast } from "@/components/ui";
import {
  CONTACT_LAYOUT_CLASSES,
  CONTACT_SECTION_CLASSES,
  CONTACT_SECTION_ID,
  CONTACT_TITLE_CLASSES,
} from "./constants";
import { useForm } from "./hooks";
import { useContactSubmit } from "./hooks";
import { Form, InfoPanel, ContactSubmitError } from "./components";
import { buildPackageOptions } from "./util";

/**
 * Renders the contact section, including the title, info panel, and contact form.
 * Pulls localized copy from the current locale, wires the form hook for state,
 * validation, and submission, and shows a toast notification when the form is
 * submitted successfully.
 * @returns {JSX.Element} The contact section element.
 */
export function Contact() {
  const { t } = useLocale();
  const c = t.contact;

  const {
    form,
    errors,
    submitting,
    submitError,
    selectedPackage,
    consent,
    setConsent,
    canSubmit,
    update,
    onSubmit,
    toast,
  } = useContactSubmit(c.errors);

  const packages = buildPackageOptions({
    packages: t.packages.items,
    webPackages: t["web-development-packages"].items,
  });

  return (
    <section id={CONTACT_SECTION_ID} className={CONTACT_SECTION_CLASSES}>
      <FadeUp className="flex items-center gap-4 mb-8 justify-between">
        <Heading as="h2" className={CONTACT_TITLE_CLASSES}>
          {c.title}
        </Heading>
        <Image
          src="/logo.png"
          alt=""
          width={254}
          height={254}
          priority
          className="w-20 h-20 object-contain invert"
        />
      </FadeUp>

      <div className={CONTACT_LAYOUT_CLASSES}>
        <FadeUp>
          <InfoPanel copy={c} />
        </FadeUp>

        <FadeUp delay={0.1}>
          <Form
            copy={c}
            services={t.services.items}
            packages={packages}
            form={form}
            errors={errors}
            selectedPackage={selectedPackage}
            submitting={submitting}
            consent={consent}
            canSubmit={canSubmit}
            onConsentChange={setConsent}
            onUpdate={update}
            onSubmit={onSubmit}
          />
        </FadeUp>
      </div>

      <Toast visible={toast} message={c.success} />
      {submitError && (
        <ContactSubmitError error={new Error(submitError.message)} />
      )}
    </section>
  );
}
