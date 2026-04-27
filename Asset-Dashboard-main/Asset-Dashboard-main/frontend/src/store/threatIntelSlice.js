const initialState = {
  iocs: [],
  actors: [],
  matches: [],
  loading: false,
  error: null,
}

export const threatIntelInitialState = initialState

export const threatIntelReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'threatIntel/loadStart':
      return { ...state, loading: true, error: null }
    case 'threatIntel/loadSuccess':
      return { ...state, loading: false, ...action.payload }
    case 'threatIntel/loadError':
      return { ...state, loading: false, error: action.payload }
    default:
      return state
  }
}
