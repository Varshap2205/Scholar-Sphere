export function formatDate(date: string | Date) {
    return new Date(date).toLocaleDateString("en-IN");
  }
  
  export function truncate(text: string, length: number) {
    return text.length > length ? `${text.slice(0, length)}...` : text;
  }
  