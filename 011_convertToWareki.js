/**
 * 西暦を和暦に変換するための関数
 * @param {number} year - 西暦
 * @param {string} type - "name"(漢字) か"symbol"(英字) を指定
 * @return {string} - 和暦
 */
function convertToWareki(year, type) {
  for (const era of CONFIG.ERAS) {
    if (year >= era.startYear) {
      // 元年の1つ前の年を「基準年」として定義
      // 例：令和なら 2019 - 1 = 2018。 2025 - 2018 = 7年 と計算できる。
      const baseYear = era.startYear - 1;
      const warekiYear = year - baseYear;

      // 1年は「元年」とする
      let yearDisplay;
      if (warekiYear === 1 && type === "name") {
        yearDisplay = "元";

      } else {
        yearDisplay = warekiYear;
      }

      if (type === "name") {
        return `${era.name} ${yearDisplay}`;

      } else {
        return `${era.symbol}${warekiYear}`;
      }
    }
  }
  return "";
}