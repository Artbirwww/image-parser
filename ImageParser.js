const images = document.querySelectorAll('img');
const links = [];

images.forEach(img => {
    let src = img.src;
    if (src.startsWith('/')) {
        src = 'https://psytests.org' + src;
    }
    if (src && src !== window.location.href) {
        links.push(src);
    }
});

console.log(`Найдено ${links.length} изображений`);

links.forEach((link, index) => {
    setTimeout(() => {
        const a = document.createElement('a');
        a.href = link;
        
        const originalFileName = link.split('/').pop() || '';
        const extensionMatch = originalFileName.match(/\.(jpeg|jpg|png|gif|webp|bmp|svg)(\?.*)?$/i);
        const extension = extensionMatch ? extensionMatch[1].toLowerCase() : 'jpg';
        
        const fileName = `image${index + 1}.${extension}`;
        a.download = fileName;
        
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        
        console.log(`Скачано: ${index + 1}/${links.length} - ${fileName} (из ${link})`);
    }, index * 500);
});

console.log(`Начинаю скачивание ${links.length} изображений...`);