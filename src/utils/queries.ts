import { queryOptions } from '@tanstack/react-query'

async function getRepoStars(): Promise<number | undefined> {
  const res = await fetch('https://api.github.com/repos/PHNTMbandit/ixia-ui-react')
  if (!res.ok) {
    return undefined
  }

  const data: { stargazers_count?: number } = await res.json()
  return data.stargazers_count ?? undefined
}

export const repoStarsQueryOptions = queryOptions({
  queryFn: getRepoStars,
  queryKey: ['repoStars'],
})
