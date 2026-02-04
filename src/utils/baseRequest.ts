import axios, { AxiosRequestConfig, AxiosResponse } from "axios";

/**
Helper function wraps `axios.request` and automatically applies a base url of `/api` 
 */

export default async function baseRequest<T = any, R = AxiosResponse<T>, D = any>(
  config: AxiosRequestConfig<D>,
) {
  return axios.request<T, R, D>({ ...config, baseURL: "/api" });
}
