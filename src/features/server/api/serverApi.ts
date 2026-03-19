import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "../../../api/rtkBaseQuery";
import type {
  CreateServerRequest,
  CreateServerResponse,
} from "./../serverTypes/server.types";

export const serverApi = createApi({
  reducerPath: "serverApi",
  baseQuery: axiosBaseQuery,

  tagTypes: ["Server"],

  endpoints: (builder) => ({
    createServer: builder.mutation<CreateServerResponse, CreateServerRequest>({
      query: (body) => ({
        url: "/servers/create",
        method: "POST",
        body,
      }),

      invalidatesTags: ["Server"],
    }),

    getServer: builder.query<CreateServerResponse, number>({
      query: (id) => `/servers/${id}`,
      providesTags: (result, error, id) => [{ type: "Server", id }],
    }),
  }),
});

export const { useCreateServerMutation, useGetServerQuery } = serverApi;
