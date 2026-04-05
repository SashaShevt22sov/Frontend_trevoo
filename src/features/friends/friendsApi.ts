import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "../../api/rtkBaseQuery";

import type {
  FriendAddRequest,
  FriendAddResponse,
  FriendInfo,
} from "./friends.types";

export const friendApi = createApi({
  reducerPath: "friendApi",
  baseQuery: axiosBaseQuery,

  tagTypes: ["Friends"],

  endpoints: (builder) => ({
    //================================================================== Получить исходящие заявки (PENDING)
    getOutgoingRequests: builder.query<FriendInfo[], void>({
      query: () => ({
        url: "/friend/outgoing",
        method: "GET",
      }),
      providesTags: ["Friends"],
    }),

    //================================================================== Получить друзей (ACCEPT)
    getFriends: builder.query<FriendInfo[], void>({
      query: () => ({
        url: "/friend/friends",
        method: "GET",
      }),
      providesTags: ["Friends"],
    }),

    //================================================================== Отправить заявку
    requestAddFriend: builder.mutation<FriendAddResponse, FriendAddRequest>({
      query: (body) => ({
        url: "/friend/add",
        method: "POST",
        data: body,
      }),
      invalidatesTags: ["Friends"],
    }),
    //================================================================== Принять заявку в друзья
    acceptFriendRequest: builder.mutation<
      { message: string },
      { friendUsername: string }
    >({
      query: ({ friendUsername }) => ({
        url: `/friend/accept/${friendUsername}`,
        method: "PUT",
      }),
      invalidatesTags: ["Friends"],
    }),
    //================================================================== Отмена отправленной заявки
    cancelAddFriend: builder.mutation<
      { message: string },
      { friendUsername: string }
    >({
      query: ({ friendUsername }) => ({
        url: `/friend/cancel/${friendUsername}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Friends"],
    }),
  }),
});

export const {
  useRequestAddFriendMutation,
  useGetOutgoingRequestsQuery,
  useCancelAddFriendMutation,
  useGetFriendsQuery,
  useAcceptFriendRequestMutation,
} = friendApi;
