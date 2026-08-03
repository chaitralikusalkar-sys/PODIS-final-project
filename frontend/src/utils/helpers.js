export function formatFileSize(size){

    return (size/1024).toFixed(2)+" KB";

}

export function capitalize(text){

    return text.charAt(0).toUpperCase()+text.slice(1);

}