import type { ValueChangeDetails } from '@zag-js/number-input'
import * as numberInput from "@zag-js/number-input"
import { useMachine, normalizeProps } from "@zag-js/react"
import { useId } from 'react'

type Props = {
  value: string
  onValueChange: (details: ValueChangeDetails) => void
}

export function NumberInput(props: Props) {
  const service = useMachine(numberInput.machine, { id: useId(), ...props })

  const api = numberInput.connect(service, normalizeProps)

  return (
    <div {...api.getRootProps()}>
      <label {...api.getLabelProps()}>Enter number:</label>
      <div>
        <button {...api.getDecrementTriggerProps()}>DEC</button>
        <input {...api.getInputProps()} />
        <button {...api.getIncrementTriggerProps()}>INC</button>
      </div>
    </div>
  )
}
