/*
According to ISO 8601, the first calendar week (1) starts with the week containing the first thursday in january. 
Every year consists of 52 calendar weeks (53 in case of a year starting on a Thursday or a leap year starting on a Wednesday).

Your task is to calculate the calendar week (1-53) from a given date. For example, the calendar week for the date 2019-01-01 (string) should be 1 (int).
*/


// Solution

const getCalendarWeek = date =>
  (val => Math.ceil(((val.setDate(val.getDate() + 4 - (val.getDay() || 7)) - new Date(val.toDateString().slice(-4))) / 8.64e7 + 1) / 7))
  (new Date(date))

  // or

  const getCalendarWeeks = date => {
    const today = new Date(date);
    today.setDate(today.getDate() + 4 - (today.getDay() || 7)); 
    const yearStart = new Date(Date.UTC(today.getFullYear(), 0, 1));
    return Math.ceil((((today - yearStart) / 864E5) + 1) / 7);
  }