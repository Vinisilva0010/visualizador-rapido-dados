export interface ColumnStat {
  columnName: string;
  totalRows: number;
  emptyValues: number;
  uniqueValues: number;
  isNumeric: boolean;
  min?: number;
  max?: number;
  mean?: number;
}

export function analyzeData(data: any[]): ColumnStat[] {
  if (!data || data.length === 0) return [];

  const columns = Object.keys(data[0]);
  const stats: ColumnStat[] = [];

  columns.forEach(col => {
    const values = data.map(row => row[col]);
    const nonEmptyValues = values.filter(v => v !== null && v !== undefined && v !== '');

    const uniqueValues = new Set(nonEmptyValues).size;

    let isNumeric = true;
    const numericValues = nonEmptyValues.map(v => {
        // Trata valores como "R$ 1.234,56"
        if(typeof v === 'string') {
            const cleaned = v.replace(/[^\d,.-]/g, '').replace(/\./g, '').replace(',', '.');
            return parseFloat(cleaned);
        }
        return Number(v);
    }).filter(n => {
        if (isNaN(n)) {
            isNumeric = false;
        }
        return !isNaN(n);
    });

    if (numericValues.length < nonEmptyValues.length / 2) {
        isNumeric = false;
    }


    const columnStat: ColumnStat = {
      columnName: col,
      totalRows: data.length,
      emptyValues: data.length - nonEmptyValues.length,
      uniqueValues,
      isNumeric
    };

    if (isNumeric && numericValues.length > 0) {
      columnStat.min = Math.min(...numericValues);
      columnStat.max = Math.max(...numericValues);
      columnStat.mean = numericValues.reduce((a, b) => a + b, 0) / numericValues.length;
    }

    stats.push(columnStat);
  });

  return stats;
}
