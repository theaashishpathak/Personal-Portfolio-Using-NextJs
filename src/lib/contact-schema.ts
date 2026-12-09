export type ContactRequest = {
  name: string;
  email: string;
  subject?: string;
  message: string;
  website?: string;
};

export type ContactValidationResult =
  | {
      valid: true;
      data: {
        name: string;
        email: string;
        subject: string;
        message: string;
      };
    }
  | {
      valid: false;
      fieldErrors: Partial<Record<"name" | "email" | "subject" | "message", string>>;
      error: string;
    };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactPayload(raw: unknown): ContactValidationResult {
  if (!raw || typeof raw !== "object") {
    return {
      valid: false,
      fieldErrors: {},
      error: "Invalid request payload.",
    };
  }

  const body = raw as Record<string, unknown>;
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const rawSubject =
    typeof body.subject === "string"
      ? body.subject
      : typeof body.service === "string"
        ? body.service
        : "";
  const subject = rawSubject.trim();
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const website = typeof body.website === "string" ? body.website.trim() : "";

  if (website.length > 0) {
    return {
      valid: false,
      fieldErrors: {},
      error: "Submission rejected.",
    };
  }

  const fieldErrors: Partial<
    Record<"name" | "email" | "subject" | "message", string>
  > = {};

  if (name.length < 2 || name.length > 100) {
    fieldErrors.name = "Please enter your name (2–100 characters).";
  }

  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  if (subject.length > 160) {
    fieldErrors.subject = "Subject must be 160 characters or fewer.";
  }

  if (message.length < 10 || message.length > 3000) {
    fieldErrors.message = "Please enter a message (10–3000 characters).";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      valid: false,
      fieldErrors,
      error: "Please check the highlighted fields and try again.",
    };
  }

  return {
    valid: true,
    data: {
      name,
      email,
      subject,
      message,
    },
  };
}
