export interface TimeSlot {
  id: number;
  time: string;
  value: string;
}

export interface AgendaData {
  slots: TimeSlot[];
}