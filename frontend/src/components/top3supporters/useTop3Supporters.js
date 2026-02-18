import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const fetchTop3Supporters = async (contestantNumber) => {
  const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/get-top-3-supporters`, {
    params: { contestantNumber },
  });

  console.log(response)

  // Return the paginator object (current_page, data array, per_page, total, last_page)
    // Ensure it always returns a value (empty paginator if no data)
  return response.data?.data 
};

export const useSupporters = (contestantNumber) => {
  return useQuery({
    queryKey: ["top3Supporters", contestantNumber], // include perPage
    queryFn: () => fetchTop3Supporters(contestantNumber),
    enabled: !!contestantNumber,
    staleTime: 60 * 60 * 1000, // 1 hour
    refetchOnWindowFocus: false,
  });
};

