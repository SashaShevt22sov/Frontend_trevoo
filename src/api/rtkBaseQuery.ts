import { BaseQueryFn } from "@reduxjs/toolkit/query";
import axios, { AxiosError, AxiosRequestConfig } from "axios";
import type { RootState } from "../app/store/store";

import { api } from "./api";

export const axiosBaseQuery: BaseQueryFn<
  AxiosRequestConfig | string,
  unknown,
  unknown,
  Partial<AxiosRequestConfig>
> = async (args, { getState, signal }) => {
  try {
    const config: AxiosRequestConfig =
      typeof args === "string" ? { url: args } : { ...args };

    const token = (getState() as RootState).auth.accessToken;
    if (token) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${token}`,
      };
    }

    const data = (config as any).body;

    if (data) {
      config.data = data;
    }

    console.log("AXIOS CONFIG:", {
      url: config.url,
      method: config.method,
      params: config.params,
      data: config.data,
      headers: config.headers,
    });
    const result = await api.request({
      ...config,
      signal,
    });

    return { data: result.data };
  } catch (axiosError) {
    const err = axiosError as AxiosError;
    return {
      error: {
        status: err.response?.status,
        data: err.response?.data || err.message,
      },
    };
  }
};
