export type IBaseResponse<T> = {
    statusCode: number;
    message: string;
    data: T
}