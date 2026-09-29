/**
 * 和暦を取得するための関数
 * @param {number} year - 西暦
 * @return {string} - 和暦
 */
function wareki(year) {
  return convertToWareki(year, "name");
}


/**
 * アルファベット1文字の和暦を取得するための関数
 * @param {number} year - 西暦
 * @return {string} - アルファベット1文字の和暦
 */
function initialWareki(year) {
  return convertToWareki(year, "symbol");
}


/**
 * 和暦(年度)を取得するための関数
 * @param {number} year - 西暦
 * @param {number} month - 月
 * @return {string} - 和暦(年度) 
 */
function nendo(year, month) {
  // 1月~3月の場合は、計算対象の西暦を1年分「戻す」
  let fiscalYear;
  if (month <= 3) {
    fiscalYear = year - 1;

  } else {
    fiscalYear = year;
  }

  return convertToWareki(fiscalYear, "name");
}


/**
 * アルファベット1文字の和暦(年度)を取得するための関数
 * @param {number} year - 西暦
 * @param {number} month - 月
 * @return {string} - アルファベット1文字の和暦(年度)
 */
function initialNendo(year, month) {
  // 1月~3月の場合は、計算対象の西暦を1年分「戻す」
  let fiscalYear;
  if (month <= 3) {
    fiscalYear = year - 1;

  } else {
    fiscalYear = year;
  }

  return convertToWareki(fiscalYear, "symbol");
}