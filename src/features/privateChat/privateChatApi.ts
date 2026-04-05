import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "../../api/rtkBaseQuery";
import type {
  PrivateChatCreateRequest,
  PrivateChatCreateResponse,
} from "./privateChat.types";

export const privateChatApi = createApi({
  reducerPath: "privateApi",
  baseQuery: axiosBaseQuery,

  tagTypes: ["PrivateChat"],

  endpoints: (builder) => ({
    //================================================================== Создание или проверка может чат уже есть
    createOrGetPrivateChat: builder.mutation<
      PrivateChatCreateResponse,
      PrivateChatCreateRequest
    >({
      query: (body) => ({
        url: "/private-chats/create-and-get",
        method: "POST",
        data: body,
      }),
      invalidatesTags: ["PrivateChat"],
    }),
  }),
});
export const { useCreateOrGetPrivateChatMutation } = privateChatApi;
