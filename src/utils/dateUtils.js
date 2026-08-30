export const formatDate = (date) => {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const getTodayStr = () => {
  return formatDate(new Date());
};

export const parseDate = (dateStr) => {
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day);
};

export const getWinterSeasonRange = () => {
  const startYear = 2026;
  const endYear = 2027;

  return {
    startDateStr: `${startYear}-09-01`,
    endDateStr: `${endYear}-02-28`,
    startYear,
    endYear
  };
};

export const isWithinWinterRange = (dateStr) => {
  const range = getWinterSeasonRange();

  return (
    dateStr >= range.startDateStr &&
    dateStr <= range.endDateStr
  );
};

export const getAllDatesInRange = (startDateStr, endDateStr) => {
  const dates = [];
  let curr = parseDate(startDateStr);
  const end = parseDate(endDateStr);

  while (curr <= end) {
    dates.push(formatDate(curr));
    curr.setDate(curr.getDate() + 1);
  }

  return dates;
};