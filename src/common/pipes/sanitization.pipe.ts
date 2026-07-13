import { ArgumentMetadata, Injectable, PipeTransform } from '@nestjs/common';

function sanitize(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map((item) => sanitize(item));
  }

  if (value instanceof Date) {
    return value;
  }

  if (value && typeof value === 'object') {
    return Object.entries(value as Record<string, unknown>).reduce<Record<string, unknown>>(
      (acc, [key, nestedValue]) => {
        acc[key] = sanitize(nestedValue);
        return acc;
      },
      {},
    );
  }

  if (typeof value === 'string') {
    return value.trim().replace(/[\u0000-\u001F\u007F]/g, '');
  }

  return value;
}

@Injectable()
export class SanitizationPipe implements PipeTransform {
  transform(value: unknown, _: ArgumentMetadata): unknown {
    return sanitize(value);
  }
}
