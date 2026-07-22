export type ICheckFlightRequest = {
  flightNumber: string;
  date: string;
};

export type ICheckFlightResponse = {
  exists: boolean;
};

export type IGenerateVoucherRequest = {
    name: string;
    id: string;
    flightNumber: string;
    date: string;
    aircraft: string;
}

export type IGenerateVoucherResponse = {
    success: boolean,
    seats: string[]
}