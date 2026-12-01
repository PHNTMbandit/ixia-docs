import { MagnifyingGlassIcon, SpinnerGapIcon } from '@phosphor-icons/react'
import { Autocomplete } from 'ixia-ui-react/autocomplete'
import { useEffect, useState } from 'react'

interface Movie {
  id: string
  label: string
  year: number
}

const movies: Movie[] = [
    { id: '1', label: 'The Shawshank Redemption', year: 1994 },
    { id: '2', label: 'The Godfather', year: 1972 },
    { id: '3', label: 'The Dark Knight', year: 2008 },
    { id: '4', label: 'Pulp Fiction', year: 1994 },
    { id: '5', label: 'Fight Club', year: 1999 },
    { id: '6', label: 'Inception', year: 2010 },
    { id: '7', label: 'The Matrix', year: 1999 },
    { id: '8', label: 'Interstellar', year: 2014 },
    { id: '9', label: 'Parasite', year: 2019 },
    { id: '10', label: 'Whiplash', year: 2014 },
  ],
  labels = {
    en: {
      empty: 'No matching movies.',
      error: 'Failed to fetch movies. Please try again.',
      input: 'Search movies',
      placeholder: 'Search by title or year',
      result: '1 result found',
      results: (count: number) => `${count} results found`,
      searching: 'Searching...',
      start: 'Start typing to search movies.',
    },
    ja: {
      empty: '一致する映画が見つかりません。',
      error: '映画の取得に失敗しました。もう一度お試しください。',
      input: '映画を検索',
      placeholder: 'タイトルまたは公開年で検索',
      result: '1 件見つかりました',
      results: (count: number) => `${count} 件見つかりました`,
      searching: '検索中...',
      start: '入力して映画を検索してください。',
    },
  }

async function searchMovies(
  query: string,
  errorMessage: string,
): Promise<{ movies: Movie[]; error?: string }> {
  await new Promise<void>((resolve) => {
    setTimeout(resolve, 400)
  })

  if (query.trim() === 'will_error') {
    return { error: errorMessage, movies: [] }
  }

  const search = query.trim().toLowerCase()
  return {
    movies: movies.filter(
      (movie) => movie.label.toLowerCase().includes(search) || String(movie.year).includes(search),
    ),
  }
}

function AsyncMovieAutocomplete({ locale = 'en' }: { locale?: 'en' | 'ja' }) {
  const text = labels[locale],
    [searchValue, setSearchValue] = useState(''),
    [searchResults, setSearchResults] = useState<Movie[]>([]),
    [error, setError] = useState<string>(),
    [isLoading, setIsLoading] = useState(false),
    hasQuery = searchValue.trim().length > 0

  useEffect(() => {
    if (!hasQuery) {
      return undefined
    }

    let cancelled = false
    void searchMovies(searchValue, text.error).then((result) => {
      if (!cancelled) {
        setSearchResults(result.movies)
        setError(result.error)
        setIsLoading(false)
      }
    })

    return () => {
      cancelled = true
    }
  }, [hasQuery, searchValue, text.error])

  function handleValueChange(value: string) {
    if (value === searchValue) {
      return
    }
    setSearchValue(value)
    setSearchResults([])
    setError(undefined)
    setIsLoading(value.trim().length > 0)
  }

  function getStatus() {
    if (isLoading) {
      return text.searching
    }
    if (error) {
      return error
    }
    if (!hasQuery) {
      return text.start
    }
    if (searchResults.length === 1) {
      return text.result
    }
    if (searchResults.length === 0) {
      return null
    }
    return text.results(searchResults.length)
  }

  return (
    <Autocomplete
      // oxlint-disable-next-line unicorn/no-null -- Base UI disables filtering only with null.
      filter={null}
      itemToStringValue={(movie) => movie.label}
      items={searchResults}
      onValueChange={handleValueChange}
      value={searchValue}
    >
      <div className="flex w-full max-w-[24rem] flex-col gap-xs">
        <label htmlFor="autocomplete-async-movies">{text.input}</label>
        <Autocomplete.InputGroup>
          <Autocomplete.InputGroupInput
            id="autocomplete-async-movies"
            placeholder={text.placeholder}
          />
          <Autocomplete.InputGroupAddon>
            <MagnifyingGlassIcon aria-hidden="true" />
          </Autocomplete.InputGroupAddon>
        </Autocomplete.InputGroup>
      </div>
      <Autocomplete.Content>
        {hasQuery && !isLoading && !error && <Autocomplete.Empty>{text.empty}</Autocomplete.Empty>}
        <Autocomplete.Status>
          {isLoading && <SpinnerGapIcon aria-hidden="true" className="size-sm animate-spin" />}
          {getStatus()}
        </Autocomplete.Status>
        <Autocomplete.List>
          <Autocomplete.Collection>
            {(movie: Movie) => (
              <Autocomplete.Item key={movie.id} value={movie}>
                <span className="flex w-full items-center justify-between gap-sm">
                  <span>{movie.label}</span>
                  <span className="text-on-surface-variant">{movie.year}</span>
                </span>
              </Autocomplete.Item>
            )}
          </Autocomplete.Collection>
        </Autocomplete.List>
      </Autocomplete.Content>
    </Autocomplete>
  )
}

export { AsyncMovieAutocomplete }
