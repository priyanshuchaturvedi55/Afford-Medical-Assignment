import React, { createContext, useContext, useReducer } from 'react'

const LoggingContext = createContext()

// Simple reducer to hold last action (could be extended)
function reducer(state, action) {
  switch (action.type) {
    default:
      return { ...state, lastAction: action }
  }
}

// Logging middleware function
function loggerMiddleware(dispatch) {
  return (action) => {
    const ts = new Date().toISOString()
    console.groupCollapsed(`LOG ${ts} - ${action.type}`)
    console.log('payload:', action.payload)
    console.groupEnd()
    // forward to reducer
    dispatch(action)
  }
}

export function LoggingProvider({ children }) {
  const [state, baseDispatch] = useReducer(reducer, { lastAction: null })

  const dispatch = loggerMiddleware(baseDispatch)

  return (
    <LoggingContext.Provider value={{ state, dispatch }}>
      {children}
    </LoggingContext.Provider>
  )
}

export function useLogger() {
  return useContext(LoggingContext)
}
