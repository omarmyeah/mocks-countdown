export const dateObjectToMs = (dateObject: Date): number => (
    dateObject.getTime()
)

export const dateStringToMs = (dateString: string | undefined): number => {
    if (!dateString) return Date.now();
    return new Date(dateString).getTime();
}
