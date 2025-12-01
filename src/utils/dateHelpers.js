export const formatDate = (dateString) => {
  const date = new Date(dateString);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  if (date.toDateString() === today.toDateString()) {
    return "Today";
  } else if (date.toDateString() === yesterday.toDateString()) {
    return "Yesterday";
  } else {
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: date.getFullYear() !== today.getFullYear() ? "numeric" : undefined,
    });
  }
};

export const getDateAtMidnight = (date) => {
  return new Date(date).setHours(0, 0, 0, 0);
};

export const isToday = (dateString) => {
  const date = getDateAtMidnight(new Date(dateString));
  const today = getDateAtMidnight(new Date());
  return date === today;
};

export const isYesterday = (dateString) => {
  const date = getDateAtMidnight(new Date(dateString));
  const yesterday = getDateAtMidnight(new Date(Date.now() - 86400000));
  return date === yesterday;
};
