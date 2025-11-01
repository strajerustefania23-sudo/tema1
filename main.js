const textProcessor = (algo, operation, input, options) => {
   
    if (!(typeof input === 'string' || input instanceof String)) throw new Error('InvalidType');
    
    if (typeof operation !== 'boolean') throw new Error('InvalidType');

    
    if (input instanceof String) input = input.valueOf();
    if (input === '') return '';

    
    const caesar = (encrypt, text, opts) => {
        if (!opts || typeof opts.shift !== 'number') throw new Error('InvalidInput');

      
        if (!/^[A-Za-z ]+$/.test(text)) throw new Error('InvalidInput');

        const shift = ((opts.shift % 26) + 26) % 26;

        const shiftChar = (ch, s, base) => String.fromCharCode(((ch.charCodeAt(0) - base + s + 26) % 26) + base);

        let result = '';
        for (const ch of text) {
            if (ch === ' ') {
                result += ch;
                continue;
            }
            if (ch >= 'A' && ch <= 'Z') {
                result += shiftChar(ch, encrypt ? shift : -shift, 'A'.charCodeAt(0));
            } else if (ch >= 'a' && ch <= 'z') {
                result += shiftChar(ch, encrypt ? shift : -shift, 'a'.charCodeAt(0));
            } else {
            
                throw new Error('InvalidInput');
            }
        }
        return result;
    };

   
    const rleCompress = (text) => {
        if (!/^[A-Z]+$/.test(text)) throw new Error('InvalidInput');

        let result = '';
        let i = 0;
        while (i < text.length) {
            const ch = text[i];
            let count = 1;
            i++;
            while (i < text.length && text[i] === ch) {
                count++;
                i++;
            }
            result += `${count}${ch}`;
        }
        return result;
    };

    const rleDecompress = (text) => {
        if (!/\d/.test(text)) {
       
            if (!/^[A-Z]+$/.test(text)) throw new Error('InvalidInput');
            return text;
        }

        if (!/^(?:\d+[A-Z])+$/.test(text)) throw new Error('InvalidInput');

        let result = '';
        const re = /(\d+)([A-Z])/g;
        let m;
        while ((m = re.exec(text)) !== null) {
            const count = parseInt(m[1], 10);
            const ch = m[2];
            result += ch.repeat(count);
        }
        return result;
    };


    if (algo === 'caesar') {
        return caesar(operation, input, options);
    } else if (algo === 'rle') {
      
        return operation ? rleCompress(input) : rleDecompress(input);
    } else {
        throw new Error('InvalidInput');
    }
}

module.exports = {
    textProcessor
}