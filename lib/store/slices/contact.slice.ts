import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Errors, FieldKey } from '@/components/sections/contact/types'
import { normalizeError } from '@/lib/http'
import {
  CONTACT_ERROR_MESSAGES,
  CONTACT_INITIAL_FORM,
  SLICE_NAMES,
} from '../constants'
import { submitContactThunk } from '../thunks'
import type { ContactState, UpdateContactFieldPayload } from '../types'

const initialState: ContactState = {
  form: CONTACT_INITIAL_FORM,
  errors: {},
  submitting: false,
  submitError: null,
  submitted: false,
}

/**
 * Global contact form slice for field values, validation errors, and async submission state.
 */
const contactSlice = createSlice({
  name: SLICE_NAMES.CONTACT,
  initialState,
  reducers: {
    updateContactField(state, action: PayloadAction<UpdateContactFieldPayload>) {
      state.form[action.payload.key] = action.payload.value
      delete state.errors[action.payload.key]
    },
    setContactErrors(state, action: PayloadAction<Errors>) {
      state.errors = action.payload
    },
    clearContactFieldError(state, action: PayloadAction<FieldKey>) {
      delete state.errors[action.payload]
    },
    resetContactForm(state) {
      state.form = CONTACT_INITIAL_FORM
      state.errors = {}
      state.submitError = null
      state.submitted = false
    },
    clearContactSubmitError(state) {
      state.submitError = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitContactThunk.pending, (state) => {
        state.submitting = true
        state.submitError = null
        state.submitted = false
      })
      .addCase(submitContactThunk.fulfilled, (state) => {
        state.submitting = false
        state.submitted = true
      })
      .addCase(submitContactThunk.rejected, (state, action) => {
        state.submitting = false
        state.submitError =
          action.payload ??
          normalizeError(action.error, CONTACT_ERROR_MESSAGES.GENERIC_SUBMIT)
      })
  },
})

export const {
  updateContactField,
  setContactErrors,
  clearContactFieldError,
  resetContactForm,
  clearContactSubmitError,
} = contactSlice.actions

export const contactReducer = contactSlice.reducer
