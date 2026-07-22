import api from "../api/api";
import type { IBaseResponse } from "../interfaces/baseResponse";
import type { ICheckFlightRequest, ICheckFlightResponse, IGenerateVoucherRequest, IGenerateVoucherResponse } from "../interfaces/voucher";

export const checkFlight = async (
  payload: ICheckFlightRequest
): Promise<IBaseResponse<ICheckFlightResponse>> => {
  const res = await api.post("/check", payload);

  return res.data;
};

export const generateVoucher = async (
  payload: IGenerateVoucherRequest
): Promise<IBaseResponse<IGenerateVoucherResponse>> => {
  const res = await api.post("/generate", payload);

  return res.data;
};