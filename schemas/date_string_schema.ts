import { z } from 'zod';

/**
 * 日付（YYYY-MM-DD）
 *
 * Date にすると時差で日付がずれるので、文字列のまま扱う。2025/1/1 の形も受け取ってそろえる
 */
export const dateStringSchema = z
  .string()
  .transform((value) => {
    return value
      .split(/[-/]/)
      .map((part) => part.padStart(2, '0'))
      .join('-');
  })
  .pipe(z.string().date());
