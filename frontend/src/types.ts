export type Machine = {
  id: number;
  name: string;
  createdAt: string;
  isActive: boolean;
};

export type Order = {
  id: number;
  number: string;
  name: string;
  status: 'pending' | 'completed';
};

export type Downtime = {
  id: number;
  machineId: number;
  reason: string;
  type: 'MAINTENANCE' | 'BREAKDOWN' | 'OTHER';
  startTime: string;
  endTime: string;
  createdAt: string;
};

export type Operation = {
  id: number;
  orderId: number;
  machineId: number;
  startTime: string;
  endTime: string;
  createdAt: string;
  updatedAt: string;
  order?: Order;
};

export type ScheduleMachine = {
  id: number;
  name: string;
};

export type ScheduleResponse = {
  date: string;
  machines: ScheduleMachine[];
  operations: Operation[];
  downtimes: Downtime[];
};

