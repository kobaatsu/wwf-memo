const X_URL_PATTERN = /^https?:\/\/(?:www\.)?(?:x|twitter)\.com\/@?([A-Za-z0-9_]+)/i;

/**
 * Xのプロフィール URL（x.com / twitter.com）や "@" 付き入力からアカウント名だけを取り出す。
 * URL・@付き・素のユーザー名のいずれでも同じ結果になるよう正規化する。
 */
export function parseXAccount(rawValue: string): string {
  const trimmed = rawValue.trim();
  const urlMatch = X_URL_PATTERN.exec(trimmed);
  if (urlMatch) return urlMatch[1];

  return trimmed.replace(/^@/, '');
}
