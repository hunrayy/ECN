import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const fetchSupporters = async (contestantNumber, page, perPage) => {
  const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/get-all-supporters`, {
    params: { contestantNumber, page, perPage },
  });

  console.log(response)

  // Return the paginator object (current_page, data array, per_page, total, last_page)
    // Ensure it always returns a value (empty paginator if no data)
  return response.data?.data || {
    current_page: page,
    data: [],
    per_page: perPage,
    total: 0,
    last_page: 1
  };
};

export const useSupporters = (contestantNumber, page, perPage) => {
  return useQuery({
    queryKey: ["supporters", contestantNumber, page, perPage], // include perPage
    queryFn: () => fetchSupporters(contestantNumber, page, perPage),
    enabled: !!contestantNumber,
    staleTime: 60 * 60 * 1000, // 1 hour
    refetchOnWindowFocus: false,
  });
};




































// import { useQuery } from "@tanstack/react-query";
// import axios from "axios";

// const fetchSupporters = async (contestantNumber, page, perPage) => {
//     const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/get-all-supporters`,
//         {
//             params: { contestantNumber, page, perPage }
//         }
//     );
//     console.log(response)

//     // return response.data.data.data;
//     return response.data.data;
// };

// export const useSupporters = (contestantNumber, page, perPage) => {
//   const query = useQuery({
//     queryKey: ["supporters", contestantNumber, page],
//     queryFn: () => fetchSupporters(contestantNumber, page, perPage),
//     enabled: !!contestantNumber, // only run if contestantNumber exists
//     staleTime: 60 * 60 * 1000,   // 1 hour (data stays fresh)
//     gcTime: 60 * 60 * 1000,      // 1 hour (kept in memory)
//     refetchOnWindowFocus: false, // optional but recommended
//   });

//   return {
//     ...query,
//     refetchSupporters: query.refetch,
//   };
// };
