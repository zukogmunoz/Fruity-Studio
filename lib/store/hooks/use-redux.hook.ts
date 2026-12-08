'use client'

import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '../store'

/**
 * Typed `useDispatch` hook bound to the app's `AppDispatch` type.
 * @type {() => AppDispatch}
 */
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()

/**
 * Typed `useSelector` hook bound to the app's `RootState` type.
 * @type {<TSelected>(selector: (state: RootState) => TSelected) => TSelected}
 */
export const useAppSelector = useSelector.withTypes<RootState>()