import { initializePaddle } from '@paddle/paddle-js'
import { publicConfig } from 'src/config'

let paddleInstance = null

export async function usePaddle(callbacks = {
  onSuccess: (eventData) => {
    console.log(eventData)
  }
}) {
  if (paddleInstance) {
    return paddleInstance
  }

  paddleInstance = await initializePaddle({
    environment: publicConfig.paddleEnv,
    token: publicConfig.paddleToken,
    eventCallback: function(eventData) {

      if (eventData.name === 'checkout.completed') {
        callbacks.onSuccess(eventData)
      }
    }
  })

  return paddleInstance
}
