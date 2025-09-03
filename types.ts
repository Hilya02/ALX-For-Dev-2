
export interface Option {
  id: string;
  label: string;
}

export interface Vote {
  userId: string;
  optionId: string;
}

export interface Poll {
  id: string;
  question: string;
  options: Option[];
}

export interface Result extends Option {
  count: number;
}
