export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

export interface SpamGuardInput {
  honeypot: string;
  elapsedMs: number;
  msSinceLastSend: number | null;
}

export interface DeliveryConfig {
  web3formsAccessKey?: string;
  formEndpoint?: string;
}

export type DeliveryResult =
  | { status: 'delivered'; detail: string }
  | { status: 'not_configured'; detail: string }
  | { status: 'error'; detail: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (subject.length < 3) {
    errors.subject = 'Please add a short subject (at least 3 characters).';
  }

  if (message.length < 10) {
    errors.message = 'Please write at least 10 characters so I have enough context.';
  } else if (message.length > 4000) {
    errors.message = 'Message is too long (maximum 4,000 characters).';
  }

  return errors;
}

export function checkSpamGuards(input: SpamGuardInput): string | null {
  if (input.honeypot.trim().length > 0) {
    return 'Submission blocked by spam protection.';
  }

  if (input.elapsedMs < 1500) {
    return 'Please take a moment to review your message before sending.';
  }

  if (input.msSinceLastSend !== null && input.msSinceLastSend < 30_000) {
    const remainingSec = Math.ceil((30_000 - input.msSinceLastSend) / 1000);
    return `Please wait ${remainingSec}s before sending another message.`;
  }

  return null;
}

export async function deliverContactMessage(
  values: ContactFormValues,
  config: DeliveryConfig,
  fetchImpl: typeof fetch = fetch
): Promise<DeliveryResult> {
  const endpoint = config.formEndpoint?.trim() ?? '';
  const accessKey = config.web3formsAccessKey?.trim() ?? '';

    if (!endpoint && !accessKey) {
    return {
      status: 'not_configured',
      detail:
        'Contact delivery endpoint is not configured. Add WISEWAP_API_KEY in Vercel or email engineerbesong@gmail.com directly below.',
    };
  }

  const controller = new AbortController();
  const timeoutId = globalThis.setTimeout(() => controller.abort(), 16_000);

  try {
    const useEndpoint = Boolean(endpoint);
    const targetUrl = useEndpoint ? endpoint : 'https://api.web3forms.com/submit';
    const payload = useEndpoint
      ? {
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          website: '',
        }
      : {
          access_key: accessKey,
          name: values.name.trim(),
          email: values.email.trim(),
          subject: `[Portfolio] ${values.subject.trim()}`,
          message: values.message.trim(),
          botcheck: '',
        };

    const response = await fetchImpl(targetUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      signal: controller.signal,
      body: JSON.stringify(payload),
    });

    const data = (await response.json().catch(() => null)) as
      | {
          ok?: boolean;
          delivered?: boolean;
          success?: boolean | string;
          code?: string;
          message?: string;
          error?: string;
        }
      | null;

    if (data?.code === 'NOT_CONFIGURED') {
      return {
        status: 'not_configured',
        detail:
          data.error ||
          'WiseWap server credentials are not configured yet on the backend. Please email engineerbesong@gmail.com directly below.',
      };
    }

    const rawMessage =
      typeof data?.error === 'string'
        ? data.error
        : typeof data?.message === 'string'
          ? data.message
          : '';

    const isConfirmed =
      response.ok &&
      Boolean(
        data &&
          (data.delivered === true ||
            data.ok === true ||
            data.success === true ||
            data.success === 'true')
      );

    if (!isConfirmed) {
      return {
        status: 'error',
        detail:
          rawMessage ||
          `Delivery unavailable right now (HTTP ${response.status}). Your message is preserved—please email engineerbesong@gmail.com below.`,
      };
    }

    return {
      status: 'delivered',
      detail: rawMessage || 'Message delivered to Besong via WiseWap.',
    };
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      return {
        status: 'error',
        detail: 'Request timed out. Your message is preserved—please email engineerbesong@gmail.com below.',
      };
    }
    return {
      status: 'error',
      detail: 'Network error while reaching the contact backend. Please email engineerbesong@gmail.com below.',
    };
  } finally {
    globalThis.clearTimeout(timeoutId);
  }
}
