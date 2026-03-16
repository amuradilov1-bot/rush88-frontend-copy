import dayjs from 'dayjs';

export type ParsedDate = {
  day: string;
  month: string;
  year: string;
};

export const parseDate = (date: string): ParsedDate => {
  if (!date) {
    return { day: '', month: '', year: '' };
  }

  const parsedDate = dayjs(date);

  if (!parsedDate.isValid()) {
    return { day: '', month: '', year: '' };
  }

  return {
    // Day select uses unpadded values ("1"..."31")
    day: parsedDate.format('D'),
    // Month select uses padded values ("01"..."12")
    month: parsedDate.format('MM'),
    year: parsedDate.format('YYYY'),
  };
};
