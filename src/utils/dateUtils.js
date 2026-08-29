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

export const getWinterSeasonRange = (currentDateStr = getTodayStr()) => {
  const date = parseDate(currentDateStr);
  const year = date.getFullYear();
  const month = date.getMonth(); // 0-indexed (0 = Jan, 8 = Sep)

  let startYear, endYear;
  if (month >= 8) { // Sep to Dec
    startYear = year;
    endYear = year + 1;
  } else { // Jan to Aug
    startYear = year - 1;
    endYear = year;
  }

  // Handle leap year check dynamically
  const isLeapYear = (endYear % 4 === 0 && endYear % 100 !== 0) || (endYear % 400 === 0);
  const febDays = isLeapYear ? 29 : 28;

  return {
    startDateStr: `${startYear}-09-01`,
    endDateStr: `${endYear}-02-${febDays}`,
    startYear,
    endYear
  };
};

export const isWithinWinterRange = (dateStr) => {
  const range = getWinterSeasonRange(dateStr);
  return dateStr >= range.startDateStr && dateStr <= range.endDateStr;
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