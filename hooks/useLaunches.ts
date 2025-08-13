import { fetchLaunches, Launch } from '@/lib/spacex';
import { useInfiniteQuery } from '@tanstack/react-query';

export function useLaunches(search: string) {
    return useInfiniteQuery<{ docs: Launch[]; hasNextPage: boolean; nextPage: number | null }, Error>({
        queryKey: ['launches', search],
        queryFn: ({ pageParam = 1 }: any) => fetchLaunches(pageParam, 20, search),
        initialPageParam: 1,
        getNextPageParam: (lastPage) => lastPage.hasNextPage ? lastPage.nextPage ?? undefined : undefined,
        staleTime: 60_000
    });
}