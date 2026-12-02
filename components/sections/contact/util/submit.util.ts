import { DataProps } from "../types"
import emailjs from '@emailjs/browser'

/**
 * Simulates submitting contact form data asynchronously.
 * Waits for a fixed delay to mimic a network request, then logs the submitted data.
 * @param {DataProps} data - The contact form data to submit.
 * @returns {Promise<void>} A promise that resolves once the simulated submission completes.
 */
export async function submitContact(data: DataProps) {
  console.log('Submitting contact form data:', data)
  await emailjs.send(
    process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
    process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
    {
      nombre: data.nombre,
      email: data.email,
      whatsapp: data.whatsapp,
      servicio: data.servicio,
      mensaje: data.mensaje,
      paquete: data.paquete || 'No especificado',
    },
    process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
  )
}