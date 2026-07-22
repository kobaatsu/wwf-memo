import { HALL_OPTIONS } from '../constants/booth';

export interface ParsedBoothCode {
  hall: number;
  space: string;
  boothNumber: string;
}

const FULLWIDTH_DIGITS_PATTERN = /[０-９]/g;

function toHalfWidthDigits(value: string): string {
  return value.replace(FULLWIDTH_DIGITS_PATTERN, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0xfee0),
  );
}

/**
 * 入力途中の値を「ホール-スペース-ブース番号」の表示形式に整形する。
 * 数字以外は除去し、全角数字は半角に変換したうえで 1-2-2 桁で区切る。
 */
export function formatBoothCodeInput(rawValue: string): string {
  const halfWidth = toHalfWidthDigits(rawValue);
  const digits = halfWidth.replace(/[^0-9]/g, '').slice(0, 5);

  const hallPart = digits.slice(0, 1);
  const spacePart = digits.slice(1, 3);
  const boothPart = digits.slice(3, 5);

  return [hallPart, spacePart, boothPart].filter((part) => part !== '').join('-');
}

/**
 * 整形済みのブースコード文字列（例: "3-05-11"）をホール・スペース・ブース番号に分解する。
 * 桁数不足やホール範囲外の場合は null を返す。
 */
export function parseBoothCode(formattedValue: string): ParsedBoothCode | null {
  const digits = toHalfWidthDigits(formattedValue).replace(/[^0-9]/g, '');
  if (digits.length !== 5) return null;

  const hall = Number(digits.slice(0, 1));
  const space = digits.slice(1, 3);
  const boothNumber = digits.slice(3, 5);

  if (!HALL_OPTIONS.includes(hall as (typeof HALL_OPTIONS)[number])) return null;

  return { hall, space, boothNumber };
}

export function buildBoothCodeDisplay(
  hall: number | '',
  space: string,
  boothNumber: string,
): string {
  if (hall === '') return '';
  const hallPart = String(hall);
  const spacePart = space.padStart(2, '0').slice(0, 2);
  const boothPart = boothNumber.padStart(2, '0').slice(0, 2);
  return [hallPart, spacePart, boothPart].filter((part) => part !== '').join('-');
}
