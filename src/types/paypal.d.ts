/**
 * Type augmentation per PayPal SDK
 * Estende l'interfaccia Window per includere l'API PayPal
 */

interface PayPalHostedButtons {
  (options: { hostedButtonId: string }): {
    render: (selector: string) => void;
  };
}

interface PayPalSDK {
  HostedButtons: PayPalHostedButtons;
}

declare global {
  interface Window {
    paypal: PayPalSDK | undefined;
  }
}

export {};