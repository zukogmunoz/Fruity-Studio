import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { DataProps, Errors, FieldKey } from '@/components/sections/contact/types'
import { normalizeError, type AppError } from '@/lib/http'
import { submitContact } from '@/components/sections/contact/util'

interface ContactState {
  form: Omit<DataProps, 'paquete'>
  errors: Errors
  submitting: boolean
  submitError: AppError | null
  submitted: boolean
}

const initialForm: Omit<DataProps, 'paquete'> = {
  nombre: '',
  email: '',
  whatsapp: '',
  servicio: '',
  mensaje: '',
}

const initialState: ContactState = {
  form: initialForm,
  errors: {},
  submitting: false,
  submitError: null,
  submitted: false,
}

/**
 * Thunk asíncrono para enviar el formulario de contacto usando el cliente/servicio
 * y normalizando cualquier error a `AppError`.
 */
export const submitContactThunk = createAsyncThunk<
  void,
  DataProps,
  { rejectValue: AppError }
>('contact/submit', async (payload, { rejectWithValue }) => {
  try {
    await submitContact(payload)
  } catch (error) {
    return rejectWithValue(normalizeError(error, 'No se pudo enviar el formulario'))
  }
})

/**
 * Slice de estado para el formulario de contacto.
 */
const contactSlice = createSlice({
  name: 'contact',
  initialState,
  reducers: {
    updateContactField(
      state,
      action: PayloadAction<{ key: Exclude<FieldKey, 'paquete'>; value: string }>,
    ) {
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
      state.form = initialForm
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
          action.payload ?? normalizeError(action.error, 'Error al enviar')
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
