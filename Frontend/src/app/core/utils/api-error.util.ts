import { HttpErrorResponse } from '@angular/common/http';

interface ValidationProblemDetails {
  title?: string;
  detail?: string;
  message?: string;
  errors?: Record<string, string[] | string>;
}

/**
 * Extracts a readable error message from ASP.NET Core responses,
 * supporting plain-text error messages, ProblemDetails, ValidationProblemDetails,
 * and network/connection failures.
 */
export function extractApiErrorMessage(
  error: unknown,
  fallbackMessage = 'An unexpected error occurred while communicating with the API.'
): string {
  if (!(error instanceof HttpErrorResponse)) {
    return error instanceof Error && error.message ? error.message : fallbackMessage;
  }

  if (error.status === 0) {
    return 'Unable to reach the GameHub API at http://localhost:5199. Ensure the ASP.NET Core backend is running and the Angular dev proxy is enabled.';
  }

  const body: unknown = error.error;

  if (typeof body === 'string') {
    const trimmed = body.trim();
    if (trimmed.length > 0) {
      if (trimmed.startsWith('{')) {
        try {
          const parsed = JSON.parse(trimmed) as ValidationProblemDetails;
          const fromJson = extractFromObject(parsed);
          if (fromJson) {
            return fromJson;
          }
        } catch {
          // Fall through to returning the raw text message.
        }
      }
      return trimmed;
    }
  }

  if (body && typeof body === 'object') {
    const fromObject = extractFromObject(body as ValidationProblemDetails);
    if (fromObject) {
      return fromObject;
    }
  }

  switch (error.status) {
    case 400:
      return 'The request failed validation. Please verify your input and try again.';
    case 404:
      return 'The requested resource was not found on the server.';
    case 409:
      return 'A conflict occurred because this record already exists.';
    case 500:
      return 'The server encountered an internal error. Please try again later.';
    default:
      return error.message || fallbackMessage;
  }
}

function extractFromObject(details: ValidationProblemDetails): string | null {
  if (details.errors && typeof details.errors === 'object') {
    const messages: string[] = [];
    for (const value of Object.values(details.errors)) {
      if (Array.isArray(value)) {
        for (const item of value) {
          if (typeof item === 'string' && item.trim().length > 0) {
            messages.push(item.trim());
          }
        }
      } else if (typeof value === 'string' && value.trim().length > 0) {
        messages.push(value.trim());
      }
    }
    if (messages.length > 0) {
      return messages.join(' ');
    }
  }

  if (typeof details.detail === 'string' && details.detail.trim().length > 0) {
    return details.detail.trim();
  }

  if (typeof details.message === 'string' && details.message.trim().length > 0) {
    return details.message.trim();
  }

  if (typeof details.title === 'string' && details.title.trim().length > 0) {
    return details.title.trim();
  }

  return null;
}
