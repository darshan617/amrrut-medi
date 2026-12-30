import { apiSlice } from "../apiSlice";

const contactApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    contactEnquiry: builder.mutation({
      query: (body) => ({
        url: "/contact",
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body,
      }),
      invalidatesTags: ["contact"],
    }),
  }),
});

export const { useContactEnquiryMutation } = contactApi;
