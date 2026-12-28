import { apiSlice } from "../apiSlice";

const doctorApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getDoctors: builder.query({
      query: (params) => ({
        url: "/doctors",
        method: "GET",
        params,
      }),
      providesTags: ["doctors"],
    }),
    getDoctorDetail: builder.mutation({
      query: ({ slug, body }) => ({
        url: `/doctors/${slug}`,
        method: "POST",
        body,
      }),
      providesTags: ["doctors"],
    }),
    getFilteredDoctors: builder.query({
      query: () => ({
        url: "/doctors/filters",
        method: "GET",
      }),
      providesTags: ["doctors"],
    }),
  }),
});

export const {
  useGetDoctorsQuery,
  useGetDoctorDetailMutation,
  useGetFilteredDoctorsQuery,
} = doctorApi;
