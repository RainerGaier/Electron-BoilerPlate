export { }

declare global {
    interface Window {
        api: {
            ping: () => string
            calculate: (kwh: number, rate: number) => Promise<string>
        }
    }
}

