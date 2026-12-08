import { createAsyncThunk } from '@reduxjs/toolkit'
import type { DataProps } from '@/components/sections/contact/types'
import { submitContact } from '@/components/sections/contact/util'
import { normalizeError, type AppError } from '@/lib/http'
import { CONTACT_ERROR_MESSAGES, CONTACT_THUNK_TYPES } from '../constants'

/**
 * Async thunk that submits the contact form and normalizes any failure into `AppError`.
 *
 * On success it resolves `void`; on failure it rejects with a normalized `AppError`
 * using `CONTACT_ERROR_MESSAGES.SUBMIT_FAILED` as the fallback message.
 *
 * @type {AsyncThunk<void, DataProps, { rejectValue: AppError }>}
 */
export const submitContactThunk = createAsyncThunk<
  void,
  DataProps,
  { rejectValue: AppError }
>(CONTACT_THUNK_TYPES.SUBMIT, async (payload, { rejectWithValue }) => {
  try {
    await submitContact(payload)
  } catch (error) {
    return rejectWithValue(
      normalizeError(error, CONTACT_ERROR_MESSAGES.SUBMIT_FAILED),
    )
  }
})