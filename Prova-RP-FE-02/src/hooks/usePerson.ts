import { useQuery } from "@tanstack/react-query";
import { peoples } from "../services";

export function usePerson() {
    return useQuery({
        queryKey: ["peopleStarWars"],
        queryFn: peoples,
    });
}