import { Loader2 } from 'lucide-react'
import { Button } from '../button'
import type { SubmitButtonProps } from './types'

/**
 * SubmitButton component renders a submit button that reflects form submission state.
 *
 * When `submitting` is `true`, the button is disabled and displays a spinning loader
 * alongside `sendingLabel`; otherwise it displays `submitLabel`.
 *
 * @component
 * @param {SubmitButtonProps} props - The component props.
 * @returns {JSX.Element} The rendered submit button wrapped in an optional container.
 */
export function SubmitButton({
  submitting,
  disabled = false,
  submitLabel,
  sendingLabel,
  className,
  wrapperClassName,
}: SubmitButtonProps) {
  return (
    <div className={wrapperClassName}>
      <Button
        type="submit"
        disabled={submitting || disabled}
        variant="primary"
        size="lg"
        className={className}
      >
        {submitting ? (
          <>
            <Loader2 className="size-5 animate-spin" aria-hidden />
            {sendingLabel}
          </>
        ) : (
          submitLabel
        )}
      </Button>
    </div>
  )
}